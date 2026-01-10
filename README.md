# Voice Guardian

**Voice Guardian** is an AI-powered voice emotion recognition and coaching application. It listens to your voice, detects your emotional state in real-time using advanced AI models (Groq/Llama-3), and provides empathetic coaching advice to help manage your mood.

## Features

*   **Real-time Emotion Detection**: Analyzes voice input to detect emotions like Happy, Sad, Angry, Fearful, and Neutral.
*   **AI Mood Coach**: Provides personalized, empathetic advice based on the detected emotion.
*   **Visual Dashboard**: Displays real-time emotion probabilities and dominant emotion.
*   **Voice Interface**: Interactive voice-based user experience.

## Tech Stack

*   **Frontend**: React, TypeScript, Vite, Tailwind CSS
*   **Backend**: Python, Flask, Flask-SocketIO
*   **AI/ML**: Groq API (Llama-3), Whisper (Speech-to-Text)

## Getting Started

### Prerequisites

*   Node.js (v16+)
*   Python (v3.8+)
*   Groq API Key (Set in `backend/.env`)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/saranraj1/voice-guardian.git
    cd voice-guardian
    ```

2.  **Backend Setup**:
    ```bash
    cd backend
    python -m venv .venv
    # Windows
    .venv\Scripts\activate
    # Mac/Linux
    # source .venv/bin/activate
    
    pip install -r requirements.txt
    ```
    *   Create a `.env` file in `backend/` and add your `GROQ_API_KEY`.

3.  **Frontend Setup**:
    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

1.  **Start the Backend**:
    ```bash
    cd backend
    python app.py
    ```
    Server will run on `http://127.0.0.1:3000`.

2.  **Start the Frontend**:
    ```bash
    cd frontend
    npm run dev
    ```
    Open `http://localhost:5173` (or the port shown in terminal) to view the app.

## Project Structure

*   `backend/`: Flask application and AI logic.
*   `frontend/`: React application and UI components.
