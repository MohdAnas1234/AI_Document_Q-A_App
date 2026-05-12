from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, UploadFile, File
from fastapi.staticfiles import StaticFiles
import shutil
import os
from pypdf import PdfReader
from groq import Groq
from dotenv import load_dotenv
import whisper

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

documents = {}

transcripts = {}

whisper_model = whisper.load_model("base")

@app.get("/")
def home():
    return {"message": "Backend running"}

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):

    file_path = f"{UPLOAD_FOLDER}/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    extracted_text = ""

    if file.filename.endswith(".pdf"):

        reader = PdfReader(file_path)

        for page in reader.pages:
            extracted_text += page.extract_text()

    if file.filename.endswith((".mp3", ".wav", ".mp4")):

        result = whisper_model.transcribe(file_path)

        extracted_text = result["text"]

        transcripts[file.filename] = result["segments"]

    documents[file.filename] = extracted_text

    return {
        "filename": file.filename,
        "file_url": f"http://127.0.0.1:8000/uploads/{file.filename}",
        "message": "File uploaded successfully"
    }

@app.post("/chat")
async def chat(file_name: str, question: str):

    context = documents.get(file_name, "")

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": f"Answer from this document: {context}"
            },
            {
                "role": "user",
                "content": question
            }
        ]
    )

    answer = response.choices[0].message.content

    return {
        "answer": answer
    }

@app.get("/summary")
async def get_summary(file_name: str):

    context = documents.get(file_name, "")

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "Summarize this document in short bullet points"
            },
            {
                "role": "user",
                "content": context
            }
        ]
    )

    summary = response.choices[0].message.content

    return {
        "summary": summary
    }

@app.get("/timestamp")
async def get_timestamp(file_name: str, keyword: str):

    segments = transcripts.get(file_name, [])

    for segment in segments:

        text = segment["text"].lower()

        if keyword.lower() in text:

            return {
                "keyword": keyword,
                "timestamp": segment["start"],
                "text": segment["text"]
            }

    return {
        "message": "Keyword not found"
    }