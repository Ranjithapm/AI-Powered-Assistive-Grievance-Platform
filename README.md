<<<<<<< HEAD
# AI-Powered Grievance Portal

## Overview
The **AI Grievance Portal** is an intelligent, full-stack web application designed to streamline the process of submitting, categorizing, and managing grievances (complaints). By leveraging Artificial Intelligence, Machine Learning, and Computer Vision, the platform automatically routes grievances to the appropriate departments, extracts text from uploaded document images (OCR), and analyzes visual evidence.

This project features a modern React frontend and a robust Node.js backend, complemented by a Python machine learning layer for advanced data processing.

## Key Features
- **AI-Driven Categorization:** Automatically classifies user grievances into specific departments and subtypes using a custom-trained NLP model (TF-IDF & Classifier).
- **Optical Character Recognition (OCR):** Extracts readable text from uploaded grievance documents or images using Tesseract.
- **Computer Vision Analysis:** Utilizes YOLOv8 for analyzing uploaded visual evidence.
- **Smart Dashboard & Analytics:** Visualizes grievance data, status distributions, and departmental performance using Chart.js.
- **Secure Authentication:** Features JWT-based authentication, role-based access control (Admin/Authority/User), and OTP verification flows.
- **Generative AI Integration:** Powered by Google's Gemini AI to assist with advanced natural language understanding and summaries.

---

## Tech Stack

### Frontend
- **React (v19):** Modern component-based UI library.
- **Vite:** Next-generation frontend tooling for fast development and building.
- **React Router DOM:** Declarative routing for React applications.
- **Axios:** Promise-based HTTP client for API requests.
- **Chart.js & React-Chartjs-2:** For rendering interactive data visualizations and analytics.
- **Lucide React:** Beautiful and consistent iconography.
- **Vanilla CSS:** Custom styling and responsive design.

### Backend
- **Node.js & Express.js:** Scalable runtime environment and web framework for the RESTful API.
- **MongoDB & Mongoose:** NoSQL database and Object Data Modeling (ODM) library for flexible data storage.
- **JWT (JSON Web Tokens) & Bcrypt:** Secure authentication and password hashing.
- **Multer:** Middleware for handling `multipart/form-data` (file uploads).
- **Google Generative AI SDK:** Integration with Gemini models for advanced text processing.
- **Tesseract.js:** JavaScript port of the popular OCR engine for text extraction.

### Machine Learning & AI Layer (Python)
- **Python 3:** Core language for the machine learning micro-layer.
- **Scikit-Learn & Joblib:** Used for the TF-IDF vectorizer and the classification model (`grievance_model.pkl`) that predicts department routing.
- **YOLOv8 (`yolov8n.pt`):** State-of-the-art real-time object detection system for visual evidence analysis.
- **Spacy / NLTK:** For Named Entity Recognition (NER) and natural language tasks.

---

## Project Structure
```text
AI_GrievancePortal/
├── frontend/             # React & Vite frontend application
│   ├── src/              # React components, pages, and assets
│   ├── public/           # Static files
│   └── package.json      # Frontend dependencies
│
└── backend/              # Node.js Express API & ML layer
    ├── src/              # Controllers, routes, models, and middleware
    ├── ml/               # Python scripts for prediction, OCR, NER, and Vision
    ├── uploads/          # Directory for storing user-uploaded evidence
    └── package.json      # Backend dependencies
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.8+)
- MongoDB (Local or Atlas cluster)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd AI_GrievancePortal
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   # Install python requirements
   cd ml
   pip install -r requirements.txt
   ```
   *Create a `.env` file in the `backend` directory based on `.env.example`.*

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Run the Application:**
   - **Backend:** `npm run dev` (from the `/backend` directory)
   - **Frontend:** `npm run dev` (from the `/frontend` directory)
=======
# AI-Powered-Assistive-Grievance-Platform
>>>>>>> 1d722227fa745cfad7e53b4765412c4c6777118f
