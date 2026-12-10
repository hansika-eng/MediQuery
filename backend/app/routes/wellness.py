
import os
import json

from fastapi import APIRouter, Header, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from google import genai
from google.genai import types

from app.database.connection import db


router = APIRouter()


# Request model
class WellnessRequest(BaseModel):
    report_id: str
    language: str = "English"


# Supported languages
SUPPORTED_LANGUAGES = ["English", "తెలుగు", "हिन्दी"]


@router.post("/wellness")
async def generate_wellness(
    request: WellnessRequest,
    x_client_id: str = Header(None)
):
    # Validate client ID
    if not x_client_id:
        raise HTTPException(
            status_code=401,
            detail="Client ID is missing."
        )

    # Validate report ID
    if not ObjectId.is_valid(request.report_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid report ID."
        )

    # Validate language
    if request.language not in SUPPORTED_LANGUAGES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language."
        )

    # Get the selected report belonging to this client
    report = db.reports.find_one(
        {
            "_id": ObjectId(request.report_id),
            "client_id": x_client_id
        },
        {
            "filename": 1,
            "medical_parameters": 1,
            "interpretations": 1,
            "header_information": 1
        }
    )

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found."
        )

    medical_parameters = report.get("medical_parameters", [])
    interpretations = report.get("interpretations", [])

    if not medical_parameters:
        raise HTTPException(
            status_code=400,
            detail="No medical parameters found in this report."
        )

    # Prepare report information for Gemini
    report_context = {
        "filename": report.get("filename", ""),
        "medical_parameters": medical_parameters,
        "interpretations": interpretations,
        "header_information": report.get("header_information", {})
    }

    # Gemini API configuration
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Gemini API key is not configured."
        )

    client = genai.Client(api_key=api_key)

    prompt = f"""
You are a careful health and wellness education assistant
for a medical report intelligence application called MediQuery.

Generate personalized wellness suggestions using ONLY the
medical information provided in the selected report.

REPORT INFORMATION:
{json.dumps(report_context, ensure_ascii=False, default=str)}

LANGUAGE:
Write the complete response in the language specified below:

- English: Write in English.
- తెలుగు: Write in Telugu script.
- हिन्दी: Write in Hindi script.

Selected language: {request.language}

Return ONLY valid JSON in the following structure:

{{
    "nutrition": {{
        "title": "Nutrition",
        "summary": "Short personalized explanation",
        "recommendations": [
            "Food recommendation 1",
            "Food recommendation 2",
            "Food recommendation 3"
        ]
    }},
    "hydration": {{
        "title": "Hydration",
        "summary": "Short personalized explanation",
        "recommendations": [
            "Hydration recommendation 1",
            "Hydration recommendation 2"
        ]
    }},
    "movement": {{
        "title": "Body Movement",
        "summary": "Short personalized explanation",
        "recommendations": [
            "Movement recommendation 1",
            "Movement recommendation 2"
        ]
    }},
    "sleep": {{
        "title": "Sleep Routine",
        "summary": "Short personalized explanation",
        "recommendations": [
            "Sleep recommendation 1",
            "Sleep recommendation 2"
        ]
    }},
    "medical_note": "A short safety disclaimer"
}}

IMPORTANT SAFETY RULES:

1. Do not diagnose any disease or medical condition.
2. Do not prescribe medicines or treatments.
3. Use actual values and observations from this report.
4. Do not assume that every abnormal value requires a
   particular food, exercise, or lifestyle change.
5. Give general, practical food suggestions such as fruits,
   vegetables, balanced meals and suitable protein sources
   only when relevant.
6. Do not invent a fixed daily water requirement. Explain
   that individual fluid needs vary and that people with
   fluid restrictions or relevant medical conditions should
   follow their healthcare professional's advice.
7. Suggest gentle physical activity only when appropriate.
   Do not recommend exercise that could be unsafe based on
   the available report information.
8. Include sleep hygiene suggestions where appropriate.
9. If the report contains an abnormal result, recommend
   discussing it with a qualified healthcare professional
   where appropriate.
10. If the report does not contain enough information to
    personalize a category, clearly say that instead of
    inventing personalized advice.
11. Keep suggestions simple, practical and easy to understand.
12. Return valid JSON only. Do not include Markdown fences.
"""

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.3
            )
        )

        if not response.text:
            raise ValueError("Gemini returned an empty response.")

        recommendations = json.loads(response.text)

        required_sections = [
            "nutrition",
            "hydration",
            "movement",
            "sleep",
            "medical_note"
        ]

        if not all(section in recommendations for section in required_sections):
            raise ValueError("Gemini returned an incomplete response.")

        return {
            "success": True,
            "report_id": request.report_id,
            "language": request.language,
            "recommendations": recommendations
        }

    except Exception as error:
        print("Wellness generation error:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to generate wellness recommendations. Please try again."
        )
