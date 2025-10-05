# Project/backend/sdk/inference.py

import random
from typing import Optional, Dict

# --- MOCK CLASSIFIER DATA ---
SEVERITY_MAP = {
    "Less Offensive": (0.15, "POPUP"), # Changed to float
    "Harmful": (0.65, "FLAG"),        # Changed to float
    "Extremely Offensive": (0.95, "BLOCK") # Changed to float
}
MOCK_LABELS = list(SEVERITY_MAP.keys())

def get_prediction_from_sdk(text: Optional[str], image_bytes: Optional[bytes]) -> Dict:
    """
    MOCK function to simulate model prediction. 
    This is what the ML team will replace later.
    """
    
    # 1. Determine Input Mode for Mock Logic
    if text and image_bytes:
        mode = "Meme (Fusion)"
        # Bias the mock towards being more offensive for a demo
        mock_choice = random.choices(MOCK_LABELS, weights=[0.2, 0.4, 0.4], k=1)[0]
    elif image_bytes:
        mode = "Image Only"
        mock_choice = random.choices(MOCK_LABELS, weights=[0.3, 0.4, 0.3], k=1)[0]
    elif text:
        mode = "Text Only"
        mock_choice = random.choices(MOCK_LABELS, weights=[0.5, 0.3, 0.2], k=1)[0]
    else:
        raise ValueError("Must provide text or image for analysis.")

    # 2. Map Prediction to Action
    label = mock_choice
    score, action = SEVERITY_MAP[label]
    
    # 3. Return structured dictionary
    return {
        "prediction": label,
        "severity_score": score,
        "suggested_action": action,
        "debug_scores": {
            "mode": mode, 
            "text_len": len(text) if text else 0,
            "mock_note": "Probabilities biased for demo purposes"
        }
    }
def predict_text(text: str) -> dict:
    """
    This is the specific function main.py imports for the text endpoint.
    It calls your main prediction logic with only the text argument.
    """
    if not text or not text.strip():
        return {"error": True, "message": "Input text cannot be empty."}
        
    # We call your existing function, passing None for the image part
    return get_prediction_from_sdk(text=text, image_bytes=None)