# AI-Powered Document & Multimedia Q&A Web Application

## Overview

This project is a full-stack AI-powered application that allows users to:

- Upload PDF documents
- Upload audio/video files
- Ask AI questions based on uploaded content
- Generate summaries
- Extract timestamps from multimedia files
- Play uploaded media files

---

# Tech Stack

## Frontend
- React
- Tailwind CSS
- Axios
- React Player

## Backend
- FastAPI
- Groq LLM API
- Whisper AI
- Python

---

# Features

- PDF upload and text extraction
- Audio/video transcription
- AI-powered chatbot
- AI-generated summaries
- Timestamp extraction
- Multimedia playback
- Docker support

---

# Project Structure

```bash
ai-document-qa-app
│
├── backend
│   ├── uploads
│   ├── main.py
│   ├── Dockerfile
│   ├── requirements.txt
│
├── frontend
│   ├── src
│   ├── package.json
│
├── docker-compose.yml
├── README.md
```

---

# Backend Setup

## Create Virtual Environment

```bash
python -m venv venv
```

## Activate Environment

### Windows

```bash
.\venv\Scripts\Activate.ps1
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

## Run Backend

```bash
uvicorn main:app --reload
```

---

# Frontend Setup

## Install Dependencies

```bash
npm install
```

## Run Frontend

```bash
npm run dev
```

---

# API Endpoints

## Upload File

```http
POST /upload
```

## Ask AI

```http
POST /chat
```

## Generate Summary

```http
GET /summary
```

## Find Timestamp

```http
GET /timestamp
```

---

# Docker Setup

## Run With Docker Compose

```bash
docker-compose up --build
```

---

# Future Improvements

- Vector database integration
- JWT authentication
- Real-time streaming responses
- Cloud deployment
- FAISS semantic search

---

# Author

Anas Mohd