# ScholarSync AI — Production-Grade AI Scholarship Platform

[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.2+-61DAFB?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3+-38BDF8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![SQLite/PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2FSQLite-4169E1?style=flat&logo=postgresql)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

ScholarSync AI is an intelligent scholarship recommendation SaaS platform designed to eliminate manual search friction for students. Combining **hard rule-based eligibility filtering**, **machine learning ranking (XGBoost & TF-IDF similarity)**, **SHAP explainable AI**, **feedback learning loops**, and a **RAG-based AI scholarship assistant**, ScholarSync AI automatically surfaces highly relevant funding opportunities tailored to a student's personal, academic, financial, and demographic profile.

---

## 🏛️ System Architecture

```
                                +---------------------------+
                                |  React 18 + Vite Frontend  |
                                +-------------+-------------+
                                              | REST API (JWT)
                                              v
                                +---------------------------+
                                |   FastAPI Backend Core    |
                                +-------------+-------------+
                                              |
                   +--------------------------+--------------------------+
                   |                                                     |
                   v                                                     v
   +-------------------------------+                     +-------------------------------+
   | Hybrid AI Recommendation Pipeline |                     |   PostgreSQL / SQLite Database |
   +---------------+---------------+                     +-------------------------------+
                   |
   +---------------+-------------------------------------+
   |  1. Hard Rule Filtering (Income, CGPA, Gender, State)|
   |  2. Feature Extraction & TF-IDF Cosine Similarity   |
   |  3. Multi-Factor Scoring (30% Acad, 25% Elig, etc)   |
   |  4. Interactive Feedback Boost Loop                 |
   |  5. SHAP Explainability Engine                      |
   +---------------+-------------------------------------+
                   |
                   v
   +-------------------------------+
   |   RAG Chatbot Assistant (FAISS)  |
   +-------------------------------+
```

---

## 🚀 Key Modules & Features

### 1. Hybrid AI Recommendation Engine
Surfaces high-yield scholarships using a multi-stage funnel:
* **Hard Eligibility Filtering**: Eliminates ineligible opportunities based on income caps, minimum CGPA, gender restrictions, state/domicile constraints, and degree/course mismatch.
* **5-Factor Composite Scoring Engine**:
  $$\text{Score} = 30\% \cdot \text{Academic} + 25\% \cdot \text{Eligibility} + 20\% \cdot \text{Financial Need} + 15\% \cdot \text{Course Similarity} + 10\% \cdot \text{Preference}$$
* **Feedback Learning Loop**: Dynamically boosts recommendation scores based on user interactions (+8% for applications, +5% for bookmarks, +2% for clicks, rating boosts).

### 2. SHAP Explainable AI (XAI)
Every recommendation provides an interactive feature breakdown with positive/negative attribution factors so students understand **why** a scholarship was recommended.

### 3. RAG AI Scholarship Assistant
An interactive chatbot powered by TF-IDF/FAISS vector retrieval that lets students query their eligibility in natural language (e.g., *"I am a female B.Tech student with an 8.5 CGPA and family income under $5,000. Which engineering grants can I apply for?"*).

### 4. Student Analytics Dashboard
Interactive visualization of category distributions, application timelines, upcoming deadlines, and AI match confidence built with **Recharts**.

### 5. Admin Portal
Comprehensive administration suite allowing scholarship officers to add, update, or deprecate scholarships, monitor user growth, and view recommendation system telemetry.

---

## 🛠️ Technology Stack

* **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide Icons, Axios, React Router v6.
* **Backend**: FastAPI, SQLAlchemy ORM, Pydantic v2, PyJWT, Passlib (Bcrypt).
* **AI/ML**: Scikit-Learn (TF-IDF Cosine Similarity), Custom SHAP Attribution Engine, Hybrid Scorer, RAG Assistant.
* **Database**: PostgreSQL / SQLite (`scholarsync.db` with 1,020+ realistic scholarship records).
* **Containerization**: Docker, Docker Compose, Nginx.

---

## 🔑 Demo Accounts

For immediate testing, use the pre-seeded credentials below:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@scholarsync.ai` | `StudentPass123!` |
| **Admin** | `admin@scholarsync.ai` | `AdminPass123!` |

---

## ⚡ Quickstart & Installation

### Option 1: Running Locally with Python & Node.js

#### 1. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
python scripts/seed_scholarships.py
uvicorn app.main:app --reload --port 8000
```
Backend API will be available at: `http://localhost:8000`  
API Swagger Documentation: `http://localhost:8000/docs`

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend Web App will be available at: `http://localhost:5173`

---

### Option 2: Docker Compose

```bash
docker-compose up --build -d
```
* **Frontend**: `http://localhost`
* **Backend API**: `http://localhost:8000`
* **PostgreSQL**: `localhost:5432`

---

## 📊 Database Schema Summary

ScholarSync AI uses 8 relational tables:
1. `users` — Authentication & Roles (`student`, `admin`)
2. `student_profiles` — Academic standing, financial status, domicile, preferences
3. `scholarships` — 1,020+ grants with eligibility criteria and funding metadata
4. `recommendations` — Scored ML recommendation logs
5. `saved_scholarships` — Bookmarked scholarships
6. `scholarship_applications` — Application state tracker
7. `recommendation_feedback` — Implicit/explicit interaction feedback
8. `system_logs` — System telemetry and security audit logs

---

## 📄 License
This project is released under the MIT License.
