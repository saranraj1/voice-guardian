import os
import base64
import tempfile
from flask import Flask
from flask_socketio import SocketIO, emit
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
# Initialize Flask and SocketIO
load_dotenv()
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})
socketio = SocketIO(app, cors_allowed_origins="*")

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

@socketio.on('audio_stream')
def handle_audio_stream(base64_audio):
    try:
        # Clean Base64 string from React
        if "," in base64_audio:
            base64_audio = base64_audio.split(",")[1]

        audio_data = base64.b64decode(base64_audio)

        # 1. Transcribe Audio (Speech-to-Text)
        with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as temp_audio:
            temp_audio.write(audio_data)
            temp_path = temp_audio.name

        with open(temp_path, "rb") as file:
            transcription = client.audio.transcriptions.create(
                file=(temp_path, file.read()),
                model="whisper-large-v3",
                response_format="verbose_json",
                language="en"
            )
        
        os.remove(temp_path)
        text_content = transcription.text
        print(f"User said: {text_content}")

        if not text_content.strip():
            return

        # 2. Advanced Prompt for Emotion + Coaching Advice
        # We ask for a structured response (Emotion|Advice)
        prompt = (
            f"Analyze the following text: '{text_content}'\n"
            "1. Identify the emotion (happy, sad, angry, fearful, neutral).\n"
            "2. Provide a short, empathetic coaching sentence (max 15 words).\n"
            "Format: Emotion | Advice"
        )
        
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
        )
        
        response_text = completion.choices[0].message.content.strip()
        
        # Parse the response (e.g., "Sad | I'm here for you. Remember that every cloud has a silver lining.")
        if "|" in response_text:
            emotion, advice = response_text.split("|")
            predicted_emotion = emotion.strip().lower()
            coach_advice = advice.strip()
        else:
            predicted_emotion = "neutral"
            coach_advice = "I'm listening. Tell me more."

        # Prepare probabilities for your EmotionDashboard component [cite: 20, 21]
        emotions_list = ["neutral", "happy", "sad", "angry", "fearful", "disgust", "surprised"]
        probs = {emo: "0" for emo in emotions_list}
        if predicted_emotion in probs:
            probs[predicted_emotion] = "100"
        else:
            probs["neutral"] = "100"

        # 3. Emit everything back to React
        emit('emotion_prediction', {
            'emotion': predicted_emotion,
            'probabilities': probs,
            'advice': coach_advice # New field for the MoodCoach
        })

    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    socketio.run(app, debug=True, host='127.0.0.1', port=3000)
