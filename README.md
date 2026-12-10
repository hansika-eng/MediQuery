# MediQuery – AI-Powered Medical Report Intelligence

**Understand your medical reports. Make health information easier to understand.**

MediQuery is an AI-powered medical report intelligence application that helps users understand their medical laboratory reports through simple explanations, multilingual support, and AI-powered question answering.

It extracts information from PDF medical reports, analyses laboratory parameters, explains results in easy-to-understand language, and helps users keep track of their uploaded reports.

## 🌐 Project Links

- **Live Demo:** https://mediquery-website.vercel.app
- **Backend API:** https://mediquery-cljy.onrender.com
- **GitHub Repository:** https://github.com/hansika-eng/MediQuery

*Note: This deployment is intended as a project demonstration, not a public medical-record service.*

## ✨ Key Features

### 1. Medical Report Analysis
- Upload text-based medical reports in PDF format.
- Extract medical parameters, values, units, and reference ranges.
- Identify parameters within range, outside range, and requiring review.
- Present extracted information in a structured format.

### 2. AI-Powered Explanations
- Understand medical terminology in simple language.
- Get explanations of laboratory parameters and their values.
- Receive responses grounded in the uploaded report.

### 3. Multilingual Support
- English
- Telugu
- Hindi

Users can interact with the application in their preferred language.

### 4. Ask MediQuery
- Ask questions about uploaded medical reports.
- Receive AI-generated explanations based on report content.
- Understand report findings through conversational interaction.

### 5. Wellness Recommendations
- Provides general food and lifestyle suggestions based on supported blood-test reports.
- Offers educational wellness information.
- Does not provide medical diagnoses or replace professional medical advice.

### 6. Report History
- Store uploaded reports in MongoDB Atlas.
- View previously uploaded reports.
- Revisit report analysis through the History section.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS, Vite |
| Backend | Python, FastAPI |
| Database | MongoDB Atlas |
| AI Integration | Google Gemini API |
| PDF Processing | PyMuPDF |
| API Communication | Axios, REST API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
                  USER
                   |
                   v
            REACT FRONTEND
                   |
          Upload PDF / Ask Questions
                   |
                   v
             FASTAPI BACKEND
                   |
          +--------+---------+
          |                  |
          v                  v
     PyMuPDF             Gemini API
   PDF Extraction       AI Analysis
          |                  |
          +--------+---------+
                   |
                   v
             REPORT DATA
                   |
                   v
              MONGODB
                   |
                   v
          RESULTS TO FRONTEND
                   |
                   v
          USER-FRIENDLY OUTPUT
```

## ⚙️ How It Works

1. The user uploads a medical report in PDF format.
2. The React frontend sends the PDF to the FastAPI backend.
3. PyMuPDF extracts the text from the uploaded document.
4. The extracted information is processed to identify relevant medical parameters.
5. Google Gemini API is used to generate explanations and answer report-related questions.
6. The report information is stored in MongoDB Atlas.
7. The frontend displays the analysis, explanations, and report history.

## 🚀 Getting Started

Follow these steps to run MediQuery locally.

### Prerequisites

- Node.js and npm
- Python 3.11 or compatible version
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/hansika-eng/MediQuery.git
cd MediQuery
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## 📂 Project Structure

```text
MediQuery/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   │   └── connection.py
│   │   ├── routes/
│   │   │   ├── upload.py
│   │   │   ├── chat.py
│   │   │   ├── reports.py
│   │   │   └── wellness.py
│   │   ├── services/
│   │   │   ├── document_analysis.py
│   │   │   ├── medical_extractor.py
│   │   │   └── medical_explanations.py
│   │   └── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── UploadReport.jsx
│       │   ├── AskMediQuery.jsx
│       │   ├── History.jsx
│       │   └── Wellness.jsx
│       ├── services/
│       │   ├── api.js
│       │   └── supabase.js
│       ├── App.jsx
│       └── main.jsx
│
├── .gitignore
└── README.md
```

## 🔒 Security and Limitations

- Supports text-based PDF reports; scanned-image OCR is not currently supported.
- Maximum supported PDF upload size: 10 MB.
- AI-generated explanations are informational and should not be considered medical diagnoses.
- The application is a demonstration project and is not currently designed for public handling of sensitive medical records.
- User authentication and individual report-access isolation are not yet implemented.

**Important:** Use synthetic or anonymised medical reports when demonstrating the application.

## 🎯 Project Objective

The main objective of MediQuery is to make medical laboratory reports easier to understand by combining document processing, artificial intelligence, and multilingual interaction in a single application.

## 👩‍💻 Author

**Developed as a Full-Stack AI Project**

GitHub: https://github.com/hansika-eng

---

⭐ If you find this project interesting, feel free to explore the repository!
