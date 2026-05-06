"""
NeuroScan AI — Backend Server
FastAPI-based REST API for Brain Tumor Detection System v2.0
"""

from fastapi import FastAPI, UploadFile, File, HTTPException, Depends, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, timedelta
import uuid
import random
import os
import json

# ── App Setup ─────────────────────────────────────────────────
app = FastAPI(
    title="NeuroScan AI API",
    description="Brain Tumor Detection System — REST API",
    version="2.0.0",
)

# CORS — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-Memory Data Store (replace with PostgreSQL in production) ──
patients_db = {}
scans_db = {}
users_db = {
    "admin": {
        "username": "admin",
        "password": "admin123",  # In production, use hashed passwords
        "role": "Admin",
        "name": "Dr. Ananya Patel",
    }
}
notifications_db = []

# ── Models ────────────────────────────────────────────────────
class Patient(BaseModel):
    name: str
    age: int
    gender: str
    doctor: Optional[str] = "Dr. Smith"
    contact: Optional[str] = None
    medical_history: Optional[str] = None

class PatientResponse(BaseModel):
    id: str
    name: str
    age: int
    gender: str
    doctor: str
    status: str
    last_scan: Optional[str]
    diagnosis: Optional[str]
    severity: Optional[str]
    created_at: str

class ScanResult(BaseModel):
    scan_id: str
    patient_id: str
    patient_name: str
    scan_type: str
    status: str
    result: Optional[str]
    confidence: Optional[float]
    severity: Optional[str]
    class_probabilities: Optional[dict]
    date: str
    reviewed: bool

class LoginRequest(BaseModel):
    username: str
    password: str

class ReviewRequest(BaseModel):
    scan_id: str
    approved: bool
    notes: Optional[str] = ""

# ── Simulated AI Detection ────────────────────────────────────
def simulate_ai_detection(filename: str) -> dict:
    """
    Simulates CNN-based tumor detection.
    In production, this would load a ResNet50/EfficientNet model
    and run inference on the uploaded MRI scan.
    """
    tumor_types = ["Glioma", "Meningioma", "Pituitary", "No Tumor"]
    weights = [0.30, 0.25, 0.20, 0.25]  # Weighted probabilities
    
    result = random.choices(tumor_types, weights=weights, k=1)[0]
    
    # Generate class probabilities
    if result == "No Tumor":
        probs = {
            "No Tumor": round(random.uniform(88, 98), 2),
            "Glioma": round(random.uniform(0.5, 4), 2),
            "Meningioma": round(random.uniform(0.5, 4), 2),
            "Pituitary": round(random.uniform(0.5, 3), 2),
        }
    else:
        main_conf = round(random.uniform(82, 97), 2)
        remaining = 100 - main_conf
        others = {t: round(random.uniform(0.5, remaining / 3), 2) for t in tumor_types if t != result}
        probs = {result: main_conf, **others}
    
    confidence = probs[result]
    severity_map = {
        "Glioma": "Critical",
        "Meningioma": "Moderate",
        "Pituitary": "Low",
        "No Tumor": "None",
    }
    
    return {
        "result": result,
        "confidence": confidence,
        "severity": severity_map[result],
        "class_probabilities": probs,
        "model_version": "NeuroNet v3.2",
        "processing_time_ms": round(random.uniform(80, 120), 1),
        "xai_explanation": generate_xai_explanation(result, confidence),
    }

def generate_xai_explanation(result: str, confidence: float) -> str:
    """Generate plain-English XAI explanation"""
    if result == "No Tumor":
        return (
            "No significant abnormalities detected. Brain parenchyma shows normal "
            "signal intensity patterns. Ventricles are normal in size and configuration. "
            "No evidence of mass lesion, hemorrhage, or midline shift."
        )
    
    region_map = {
        "Glioma": "frontal-temporal",
        "Meningioma": "parietal convexity dural",
        "Pituitary": "sellar/suprasellar",
    }
    
    return (
        f"AI detected a {result} with {confidence:.1f}% confidence in the "
        f"{region_map.get(result, 'cerebral')} region. Key visual patterns: "
        f"irregular mass with heterogeneous signal intensity, surrounding edema "
        f"visible in T2-FLAIR, enhancement pattern consistent with {result.lower()} "
        f"morphology. Grad-CAM activation maps confirm the detection focus area. "
        f"Recommendation: Immediate radiologist review required."
    )

# ── Auth Endpoints ────────────────────────────────────────────
@app.post("/api/auth/login")
async def login(req: LoginRequest):
    user = users_db.get(req.username)
    if not user or user["password"] != req.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    return {
        "token": f"jwt_token_{uuid.uuid4().hex[:16]}",
        "user": {
            "username": user["username"],
            "name": user["name"],
            "role": user["role"],
        }
    }

@app.post("/api/auth/register")
async def register(req: LoginRequest):
    if req.username in users_db:
        raise HTTPException(status_code=400, detail="User already exists")
    
    users_db[req.username] = {
        "username": req.username,
        "password": req.password,
        "role": "Doctor",
        "name": req.username.title(),
    }
    return {"message": "User registered successfully"}

# ── Patient Endpoints ─────────────────────────────────────────
@app.get("/api/patients")
async def list_patients():
    return list(patients_db.values())

@app.post("/api/patients")
async def create_patient(patient: Patient):
    patient_id = f"PT-{len(patients_db) + 1:03d}"
    record = {
        "id": patient_id,
        "name": patient.name,
        "age": patient.age,
        "gender": patient.gender,
        "doctor": patient.doctor,
        "contact": patient.contact,
        "medical_history": patient.medical_history,
        "status": "Active",
        "last_scan": None,
        "diagnosis": "Pending",
        "severity": "None",
        "created_at": datetime.now().isoformat(),
    }
    patients_db[patient_id] = record
    return record

@app.get("/api/patients/{patient_id}")
async def get_patient(patient_id: str):
    if patient_id not in patients_db:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patients_db[patient_id]

@app.put("/api/patients/{patient_id}")
async def update_patient(patient_id: str, patient: Patient):
    if patient_id not in patients_db:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    patients_db[patient_id].update({
        "name": patient.name,
        "age": patient.age,
        "gender": patient.gender,
        "doctor": patient.doctor,
    })
    return patients_db[patient_id]

@app.delete("/api/patients/{patient_id}")
async def delete_patient(patient_id: str):
    if patient_id not in patients_db:
        raise HTTPException(status_code=404, detail="Patient not found")
    del patients_db[patient_id]
    return {"message": "Patient deleted"}

# ── Scan Endpoints ────────────────────────────────────────────
@app.post("/api/scans/upload")
async def upload_scan(
    file: UploadFile = File(...),
    patient_id: str = Form(...),
    scan_type: str = Form(default="MRI T1"),
    notes: str = Form(default=""),
):
    """Upload MRI scan and run AI detection"""
    
    # Validate file type
    allowed_types = ["image/jpeg", "image/png", "application/dicom"]
    if file.content_type not in allowed_types and not file.filename.endswith(('.dcm', '.jpg', '.jpeg', '.png')):
        raise HTTPException(status_code=400, detail="Unsupported file format. Use JPEG, PNG, or DICOM.")
    
    # Save file (in production, upload to S3)
    upload_dir = os.path.join(os.path.dirname(__file__), "uploads")
    os.makedirs(upload_dir, exist_ok=True)
    
    file_id = uuid.uuid4().hex[:12]
    file_path = os.path.join(upload_dir, f"{file_id}_{file.filename}")
    
    content = await file.read()
    with open(file_path, "wb") as f:
        f.write(content)
    
    # Run AI detection (simulated)
    ai_result = simulate_ai_detection(file.filename)
    
    # Get patient name
    patient = patients_db.get(patient_id, {})
    patient_name = patient.get("name", "Unknown Patient")
    
    # Create scan record
    scan_id = f"SCN-{len(scans_db) + 1:03d}"
    scan_record = {
        "scan_id": scan_id,
        "patient_id": patient_id,
        "patient_name": patient_name,
        "scan_type": scan_type,
        "file_path": file_path,
        "file_name": file.filename,
        "status": "Analyzed",
        "result": ai_result["result"],
        "confidence": ai_result["confidence"],
        "severity": ai_result["severity"],
        "class_probabilities": ai_result["class_probabilities"],
        "xai_explanation": ai_result["xai_explanation"],
        "model_version": ai_result["model_version"],
        "processing_time_ms": ai_result["processing_time_ms"],
        "notes": notes,
        "date": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "reviewed": False,
        "doctor_notes": None,
    }
    scans_db[scan_id] = scan_record
    
    # Update patient record
    if patient_id in patients_db:
        patients_db[patient_id]["last_scan"] = scan_record["date"]
        patients_db[patient_id]["diagnosis"] = ai_result["result"]
        patients_db[patient_id]["severity"] = ai_result["severity"]
        if ai_result["severity"] == "Critical":
            patients_db[patient_id]["status"] = "Critical"
    
    # Create notification for critical cases
    if ai_result["severity"] == "Critical":
        notifications_db.insert(0, {
            "id": str(uuid.uuid4()),
            "type": "critical",
            "title": "Critical Detection",
            "message": f"{ai_result['result']} detected for {patient_name} ({patient_id}) with {ai_result['confidence']:.1f}% confidence",
            "time": datetime.now().isoformat(),
            "read": False,
        })
    
    return {
        "scan_id": scan_id,
        "ai_result": ai_result,
        "scan_record": scan_record,
    }

@app.get("/api/scans")
async def list_scans():
    return list(scans_db.values())

@app.get("/api/scans/{scan_id}")
async def get_scan(scan_id: str):
    if scan_id not in scans_db:
        raise HTTPException(status_code=404, detail="Scan not found")
    return scans_db[scan_id]

@app.post("/api/scans/review")
async def review_scan(req: ReviewRequest):
    if req.scan_id not in scans_db:
        raise HTTPException(status_code=404, detail="Scan not found")
    
    scans_db[req.scan_id]["reviewed"] = True
    scans_db[req.scan_id]["status"] = "Approved" if req.approved else "Overridden"
    scans_db[req.scan_id]["doctor_notes"] = req.notes
    
    return {"message": "Scan reviewed", "scan": scans_db[req.scan_id]}

# ── Notifications ─────────────────────────────────────────────
@app.get("/api/notifications")
async def list_notifications():
    return notifications_db

# ── Stats / Dashboard ─────────────────────────────────────────
@app.get("/api/stats")
async def get_stats():
    total = len(scans_db)
    detected = sum(1 for s in scans_db.values() if s["result"] not in [None, "No Tumor"])
    critical = sum(1 for s in scans_db.values() if s["severity"] == "Critical")
    pending = sum(1 for s in scans_db.values() if not s["reviewed"])
    confidences = [s["confidence"] for s in scans_db.values() if s["confidence"]]
    
    return {
        "total_scans": total,
        "detected_cases": detected,
        "critical_cases": critical,
        "pending_reviews": pending,
        "total_patients": len(patients_db),
        "avg_confidence": round(sum(confidences) / len(confidences), 2) if confidences else 0,
    }

# ── Health Check ──────────────────────────────────────────────
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "version": "2.0.0",
        "model": "NeuroNet v3.2",
        "uptime": "running",
    }

# ── Seed Data (populate on startup) ──────────────────────────
@app.on_event("startup")
async def seed_data():
    """Populate with sample data on startup"""
    sample_patients = [
        Patient(name="Sarah Johnson", age=45, gender="Female", doctor="Dr. Smith"),
        Patient(name="Michael Chen", age=62, gender="Male", doctor="Dr. Patel"),
        Patient(name="Emily Williams", age=38, gender="Female", doctor="Dr. Lee"),
        Patient(name="James Rodriguez", age=55, gender="Male", doctor="Dr. Smith"),
        Patient(name="Priya Sharma", age=50, gender="Female", doctor="Dr. Patel"),
    ]
    for p in sample_patients:
        await create_patient(p)
    
    print("✅ NeuroScan AI Backend started with seed data")
    print(f"   📊 {len(patients_db)} patients loaded")
    print(f"   🧠 AI Model: NeuroNet v3.2 (Simulated)")
    print(f"   🌐 API docs: http://localhost:8000/docs")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
