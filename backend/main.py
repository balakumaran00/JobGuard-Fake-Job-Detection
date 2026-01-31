from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib

app = FastAPI(title="JobGuard API", version="1.0")

# ✅ Allow frontend to access API (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load vectorizer + model
vectorizer = joblib.load("models/tfidf_vectorizer.pkl")
model = joblib.load("models/log_reg_model.pkl")

class JobPost(BaseModel):
    title: str
    description: str
    threshold: float = 0.70

def risk_label(p: float):
    if p < 0.4:
        return "LOW"
    elif p < 0.7:
        return "MEDIUM"
    return "HIGH"

@app.get("/")
def home():
    return {"message": "JobGuard API is running"}

@app.post("/predict")
def predict(job: JobPost):
    text = (job.title + " " + job.description).strip()

    X = vectorizer.transform([text])
    proba = float(model.predict_proba(X)[0][1])

    pred = "FAKE" if proba >= job.threshold else "REAL"

    return {
        "prediction": pred,
        "fraud_probability": round(proba, 4),
        "risk_level": risk_label(proba),
        "threshold": job.threshold,
    }
