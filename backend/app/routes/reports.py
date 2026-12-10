
from fastapi import APIRouter, Header, HTTPException
from bson import ObjectId

from app.database.connection import db

router = APIRouter()


def get_client_id(x_client_id: str = Header(..., alias="X-Client-ID")):
    if not x_client_id or len(x_client_id) > 100:
        raise HTTPException(status_code=400, detail="Invalid client ID.")
    return x_client_id


@router.get("/reports")
def get_reports(
    x_client_id: str = Header(..., alias="X-Client-ID")
):
    reports = list(
        db.reports.find(
            {"client_id": x_client_id},
            {
                "extracted_text": 0,
                "client_id": 0
            }
        ).sort("uploaded_at", -1)
    )

    for report in reports:
        report["id"] = str(report.pop("_id"))
        report["uploadedAt"] = report.pop("uploaded_at").isoformat()

    return {"reports": reports}


@router.get("/reports/{report_id}")
def get_report(
    report_id: str,
    x_client_id: str = Header(..., alias="X-Client-ID")
):
    if not ObjectId.is_valid(report_id):
        raise HTTPException(status_code=400, detail="Invalid report ID.")

    report = db.reports.find_one({
        "_id": ObjectId(report_id),
        "client_id": x_client_id
    })

    if not report:
        raise HTTPException(status_code=404, detail="Report not found.")

    report["id"] = str(report.pop("_id"))
    report["uploadedAt"] = report.pop("uploaded_at").isoformat()
    report.pop("client_id", None)

    return report
