from fastapi import FastAPI
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "AI Service is running!"}

@app.get("/ai-predict")
def ai_predict():
    # Placeholder for AI prediction logic
    return {"prediction": "This is a placeholder for AI prediction."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
