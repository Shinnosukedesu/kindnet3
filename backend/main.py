# backend/main.py

# --- 1. IMPORTS: GATHERING THE TOOLS ---
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# This is the crucial link to your ML logic (the "Chef")
from sdk.inference import predict_text

# --- 2. APP INITIALIZATION & CORS SETUP ---
# Create the main FastAPI application
app = FastAPI(
    title="Kindnet Content Analysis API",
    description="API for detecting offensive content in Hinglish text and memes.",
    version="1.0.0"
)

# Configure CORS to allow your React frontend to communicate with this API
# This is a security requirement for browsers.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], # Your React app's address
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (GET, POST, etc.)
    allow_headers=["*"], # Allows all headers
)

# --- 3. DATA MODELS: DEFINING THE "ORDER PAD" ---
# This Pydantic model validates the data for text predictions.
# It ensures that any request to /predict-text has a JSON body like: {"text": "some string"}
class TextRequest(BaseModel):
    text: str

# --- 4. API ENDPOINTS: THE "MENU" ---

@app.get("/")
def read_root():
    """A simple root endpoint to check if the API is running."""
    return {"status": "online", "message": "Welcome to the Kindnet API"}

@app.post("/predict-text")
def post_predict_text(request: TextRequest):
    """
    Handles text-only predictions.
    It receives text, calls the ML logic from inference.py, and returns the result.
    """
    # Use the imported function from our ML SDK
    prediction_result = predict_text(request.text)

    # Error handling in case the ML logic returns an error
    if prediction_result.get("error"):
        raise HTTPException(status_code=400, detail=prediction_result.get("message"))

    return prediction_result

@app.post("/predict-image")
async def post_predict_image(file: UploadFile = File(...)):
    """
    Handles image-only predictions.
    *NOTE:* This is a placeholder and returns a simulated result.
    The real logic for image processing will be added later.
    """
    # In the future, you would pass file.file object to an image prediction function.
    return {
        "prediction": "Harmful",
        "severity_score": 0.82,
        "suggested_action": "FLAG",
        "detail": f"Simulated result for image: {file.filename}"
    }

@app.post("/predict-meme")
async def post_predict_meme(text: str = Form(""), file: UploadFile = File(...)):
    """
    Handles meme (image + text) predictions.
    *NOTE:* This is a placeholder and returns a simulated result.
    The real logic for meme analysis will be added later.
    """
    # In the future, you would pass both text and file to a meme prediction function.
    return {
        "prediction": "Extremely Offensive",
        "severity_score": 0.95,
        "suggested_action": "BLOCK",
        "detail": f"Simulated result for meme '{file.filename}' with text: '{text}'"
    }

# To run: uvicorn main:app --reload --port 8000
