
from datetime import datetime, timezone

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException,
    Header,
    Form,
)

import pymupdf

from app.services.medical_extractor import (
    extract_parameters_from_pdf,
    extract_header_information,
)

from app.services.medical_explanations import (
    get_or_generate_explanations,
)

from app.services.document_analysis import (
    analyse_medical_document,
)

from app.database.connection import db


router = APIRouter()

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

ALLOWED_REPORT_TYPES = {
    "blood_test",
    "cardiology",
    "emergency_medicine",
    "neurosurgery",
    "orthopedic",
    "orthopedic_surgery",
    "pediatric",
    "plastic_surgery",
    "urgent_care",
    "discharge_summary",
    "biopsy_pathology",
    "radiology",
    "other",
}


@router.post("/upload")
async def upload_report(
    file: UploadFile = File(...),
    report_type: str = Form("blood_test"),
    x_client_id: str = Header(..., alias="X-Client-ID"),
):

    # -----------------------------------------------------
    # 1. VALIDATE CLIENT ID
    # -----------------------------------------------------

    if not x_client_id or len(x_client_id) > 100:
        raise HTTPException(
            status_code=400,
            detail="Invalid client ID."
        )

    # -----------------------------------------------------
    # 2. VALIDATE REPORT TYPE
    # -----------------------------------------------------

    if report_type not in ALLOWED_REPORT_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Invalid medical report type."
        )

    # -----------------------------------------------------
    # 3. VALIDATE PDF FILE
    # -----------------------------------------------------

    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )

    file_bytes = await file.read()

    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File size must be less than 10 MB."
        )

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty."
        )

    try:

        # -------------------------------------------------
        # 4. OPEN PDF AND EXTRACT TEXT
        # -------------------------------------------------

        pdf = pymupdf.open(
            stream=file_bytes,
            filetype="pdf"
        )

        try:

            extracted_text = "\n".join(
                page.get_text("text", sort=True)
                for page in pdf
            )

            page_count = len(pdf)

            if not extracted_text.strip():
                raise HTTPException(
                    status_code=400,
                    detail=(
                        "No readable text found. "
                        "Please upload a text-based PDF."
                    )
                )

            # ---------------------------------------------
            # 5. INITIALIZE REPORT DATA
            # ---------------------------------------------

            parameters = []
            interpretations = []
            document_analysis = None

            # ---------------------------------------------
            # 6. SELECT THE PROCESSING PIPELINE
            # ---------------------------------------------

            if report_type == "blood_test":

                # Existing blood-test extraction.
                extraction_result = extract_parameters_from_pdf(
                    pdf,
                    extracted_text
                )

                parameters = extraction_result["parameters"]

                interpretations = extraction_result["interpretations"]

            else:

                # New document-analysis pipeline.
                document_analysis = analyse_medical_document(
                    extracted_text,
                    report_type
                )

        finally:
            pdf.close()

        # -------------------------------------------------
        # 7. EXTRACT HEADER INFORMATION
        # -------------------------------------------------

        header_information = extract_header_information(
            extracted_text
        )

        # -------------------------------------------------
        # 8. GENERATE BLOOD TEST EXPLANATIONS
        # -------------------------------------------------

        if report_type == "blood_test":

            explanation_cache = {}

            for parameter in parameters:

                test_name = parameter.get("test_name")

                if not test_name:

                    parameter["explanation"] = (
                        "Test name could not be identified."
                    )

                    parameter["explanations"] = {
                        "English": (
                            "Test name could not be identified. "
                            "Please verify the laboratory report."
                        ),
                        "తెలుగు": (
                            "పరీక్ష పేరును గుర్తించలేకపోయాము. "
                            "దయచేసి ల్యాబ్ నివేదికను ధృవీకరించండి."
                        ),
                        "हिन्दी": (
                            "जाँच का नाम पहचाना नहीं जा सका। "
                            "कृपया प्रयोगशाला रिपोर्ट की पुष्टि करें।"
                        ),
                    }

                    continue

                if test_name not in explanation_cache:

                    explanations = get_or_generate_explanations(
                        test_name
                    )

                    explanation_cache[test_name] = explanations

                else:

                    explanations = explanation_cache[test_name]

                parameter["explanation"] = explanations["English"]

                parameter["explanations"] = explanations

        # -------------------------------------------------
        # 9. PREPARE REPORT DOCUMENT
        # -------------------------------------------------

        uploaded_at = datetime.now(timezone.utc)

        report_document = {
            "client_id": x_client_id,

            "filename": file.filename,

            "report_type": report_type,

            "document_type": report_type,

            "page_count": page_count,

            "header_information": header_information,

            "total_parameters_found": len(parameters),

            "medical_parameters": parameters,

            "interpretations": interpretations,

            "document_analysis": document_analysis,

            # Retain the complete extracted text for chatbot use.
            "extracted_text": extracted_text,

            "uploaded_at": uploaded_at,
        }

        # -------------------------------------------------
        # 10. SAVE REPORT TO MONGODB
        # -------------------------------------------------

        result = db.reports.insert_one(
            report_document
        )

        # -------------------------------------------------
        # 11. RETURN RESPONSE
        # -------------------------------------------------

        return {
            "message": (
                "PDF uploaded, analysed and saved successfully!"
            ),

            "report_id": str(result.inserted_id),

            "filename": file.filename,

            "report_type": report_type,

            "document_type": report_type,

            "page_count": page_count,

            "header_information": header_information,

            "total_parameters_found": len(parameters),

            "medical_parameters": parameters,

            "interpretations": interpretations,

            "document_analysis": document_analysis,

            "uploadedAt": uploaded_at.isoformat(),
        }

    except HTTPException:
        raise

    except Exception as error:

        print(
            "PDF processing or storage error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to process or save this report."
        )
