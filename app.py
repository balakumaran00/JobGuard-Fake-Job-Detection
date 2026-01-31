import streamlit as st
import joblib
import numpy as np

# -----------------------------
# Page Config
# -----------------------------
st.set_page_config(
    page_title="JobGuard | Fraud Detection",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# -----------------------------
# Load models
# -----------------------------
vectorizer = joblib.load("models/tfidf_vectorizer.pkl")
model = joblib.load("models/log_reg_model.pkl")

# -----------------------------
# Professional CSS (Enterprise UI)
# -----------------------------
st.markdown("""
<style>
/* Global */
.main { background-color: #0B1220; }
.block-container {
    padding-top: 1.25rem;
    padding-bottom: 2rem;
    max-width: 1200px !important;
    margin: auto !important;
}


/* App header */
.app-header {
    width: 100%;
    box-sizing: border-box;
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding: 1.5rem 1.2rem;
    margin-bottom: 1.4rem;
    border-radius: 18px;
    overflow: hidden;
}

.brand {
    font-size: 1.3rem;
    font-weight: 800;
    letter-spacing: 0.3px;
}
.brand span { opacity: 0.8; font-weight:600; font-size:0.98rem; }
.header-pill {
    padding: 0.3rem 0.7rem;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 700;
    background: rgba(46, 204, 113, 0.12);
    border: 1px solid rgba(46, 204, 113, 0.22);
    color:#2ecc71;
}

/* Cards */

/* Titles */
.h-title { font-size: 1.25rem; font-weight: 800; margin: 0 0 0.7rem 0; }
.h-sub { opacity: 0.8; margin-top: -0.3rem; font-size: 0.95rem; }

/* Risk badge */
.badge {
    display:inline-block;
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    font-weight: 800;
    font-size: 0.85rem;
    border: 1px solid rgba(255,255,255,0.15);
}

/* Tip box */
.tip {
    padding:0.9rem 1rem;
    border-radius: 16px;
    background: rgba(255,255,255,0.03);
    border: 1px dashed rgba(255,255,255,0.12);
    opacity: 0.95;
}
.small { font-size: 0.9rem; opacity:0.85; }
hr { border: none; height: 1px; background: rgba(255,255,255,0.10); margin: 1rem 0; }
</style>
""", unsafe_allow_html=True)

# -----------------------------
# Header (Brand)
# -----------------------------
st.markdown("""
<div class="app-header">
  <div class="brand">🛡️ JobGuard <span>• Fraud Detection Dashboard</span></div>
  <div class="header-pill">Production-ready Demo</div>
</div>
""", unsafe_allow_html=True)

# -----------------------------
# Sidebar
# -----------------------------
with st.sidebar:
    st.header("⚙️ Controls")
    threshold = st.slider("Fraud threshold", 0.30, 0.90, 0.70, 0.05)
    st.caption("Higher threshold → fewer false alarms")

    st.divider()
    st.subheader("📌 Example Templates")

    example = st.selectbox(
        "Choose an example to auto-fill",
        ["None", "Remote Data Entry Scam", "Legit Software Engineer", "Borderline Admin Remote"]
    )

# Example texts
EXAMPLES = {
    "Remote Data Entry Scam": {
        "title": "Data Entry Clerk - Work From Home (Immediate Start)",
        "desc": """URGENT HIRING!!! Work from home and earn money fast.
No experience needed. Limited slots available.
Earn $500-$1000 per week. Simple typing job.
Send your name, email and phone number to apply today."""
    },
    "Legit Software Engineer": {
        "title": "Backend Software Engineer (Python)",
        "desc": """We are looking for a Backend Engineer to join our platform team.
Responsibilities:
- Build and maintain APIs using Python and FastAPI.
- Work with PostgreSQL and cloud deployment.
Requirements:
- 2+ years of experience
- Strong Python and SQL knowledge
Benefits:
- Insurance, bonus, flexible hours."""
    },
    "Borderline Admin Remote": {
        "title": "Administrative Assistant (Remote)",
        "desc": """We are seeking a remote administrative assistant.
Responsibilities: scheduling, email handling, documentation.
Requirements: strong English, basic computer skills.
Weekly payment available. Contact us with details to begin."""
    }
}

# Session state for autofill
if "job_title" not in st.session_state:
    st.session_state["job_title"] = ""
if "job_desc" not in st.session_state:
    st.session_state["job_desc"] = ""

if example != "None":
    st.session_state["job_title"] = EXAMPLES[example]["title"]
    st.session_state["job_desc"] = EXAMPLES[example]["desc"]

# -----------------------------
# Layout
# -----------------------------
left, right = st.columns([1.15, 1], gap="large")

with left:
    st.markdown('<div class="card">', unsafe_allow_html=True)
    st.markdown('<div class="h-title">📝 Job Posting</div>', unsafe_allow_html=True)
    st.markdown('<div class="h-sub">Paste a job post to assess fraud risk. This tool is designed for both companies and individual users.</div>', unsafe_allow_html=True)

    st.write("")
    job_title = st.text_input("Job title", key="job_title", placeholder="e.g., Customer Support Specialist (Remote)")
    job_desc = st.text_area("Job description", key="job_desc", height=260, placeholder="Paste full job description here...")

    st.write("")
    analyze_btn = st.button("Analyze Risk", use_container_width=True)
    st.markdown('</div>', unsafe_allow_html=True)

    st.write("")
    st.markdown('<div class="tip small">✅ Tip: Include requirements + benefits + salary info for best accuracy.</div>', unsafe_allow_html=True)

with right:
    st.markdown('<div class="card">', unsafe_allow_html=True)
    st.markdown('<div class="h-title">📊 Risk Assessment</div>', unsafe_allow_html=True)
    st.markdown('<div class="h-sub">Prediction, probability score, and recommendation.</div>', unsafe_allow_html=True)
    st.write("")

    placeholder = st.empty()
    st.markdown('</div>', unsafe_allow_html=True)

# -----------------------------
# Explainability helper
# -----------------------------
def get_top_keywords(text, vectorizer, model, top_n=8):
    # For logistic regression, coefficients show importance
    X = vectorizer.transform([text])
    feature_names = vectorizer.get_feature_names_out()
    coefs = model.coef_[0]

    # contribution per feature = value * coef
    contrib = X.toarray()[0] * coefs
    top_idx = np.argsort(contrib)[-top_n:]
    keywords = [feature_names[i] for i in reversed(top_idx) if contrib[i] > 0]
    return keywords[:top_n]

# -----------------------------
# Prediction
# -----------------------------
if analyze_btn:
    text = (job_title + " " + job_desc).strip()

    if len(text) < 40:
        st.warning("Please enter a longer job description (minimum ~40 characters).")
    else:
        X = vectorizer.transform([text])
        proba = model.predict_proba(X)[0][1]
        pred = 1 if proba >= threshold else 0

        # Risk Levels
        if proba < 0.40:
            risk_label = "LOW"
            badge_style = "background: rgba(46,204,113,0.14); color:#2ecc71;"
            rec = "Looks safe. Still verify company email domain + interview process."
        elif proba < 0.70:
            risk_label = "MEDIUM"
            badge_style = "background: rgba(241,196,15,0.14); color:#f1c40f;"
            rec = "Be careful. Verify recruiter identity and avoid sharing personal documents early."
        else:
            risk_label = "HIGH"
            badge_style = "background: rgba(231,76,60,0.14); color:#e74c3c;"
            rec = "High fraud risk. Avoid sharing private data or paying any fee."

        # Explainability
        suspicious_keywords = get_top_keywords(text, vectorizer, model, top_n=10)

        with right:
            st.markdown('<div class="card">', unsafe_allow_html=True)
            st.markdown(f"""
                <div class="h-title">📊 Risk Assessment</div>
                <span class="badge" style="{badge_style}">RISK: {risk_label}</span>
                <hr/>
                <div style="font-size:1.05rem;">
                    <b>Prediction:</b> {"❌ Potentially Fake / Scam" if pred==1 else "✅ Likely Legit"}
                </div>
                <div class="small" style="margin-top:0.4rem;">
                    Fraud probability score: <b>{proba:.2f}</b> &nbsp; • &nbsp; Threshold: <b>{threshold:.2f}</b>
                </div>
            """, unsafe_allow_html=True)

            st.progress(float(proba))

            st.write("")
            st.markdown(f"**Recommendation:** {rec}")

            st.write("")
            st.markdown("**Why it was flagged (Top indicators):**")
            if suspicious_keywords:
                st.write("• " + "\n• ".join(suspicious_keywords))
            else:
                st.caption("No strong suspicious keywords detected.")

            st.write("")
            st.caption("⚠️ This app is an ML-based decision support tool. Always perform manual verification.")
            st.markdown('</div>', unsafe_allow_html=True)

# Footer
st.write("")
st.caption("© 2026 JobGuard • Built with Streamlit • TF-IDF + Logistic Regression • For educational + portfolio use")
