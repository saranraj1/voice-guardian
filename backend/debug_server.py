# backend/debug_server.py
from flask import Flask
from flask_socketio import SocketIO, emit
import base64

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

@socketio.on('connect')
def handle_connect():
    print('✅ React client connected for debugging.')

@socketio.on('audio_stream')
def handle_audio_stream(data):
    try:
        # Decode the base64 audio data
        header, encoded = data.split(",", 1)
        audio_bytes = base64.b64decode(encoded)
        
        # Just confirm that we received the data and print its size
        print(f"🎤 Received audio chunk of size: {len(audio_bytes)} bytes")
        
        # Send a simple confirmation message back
        emit('debug_response', {'status': 'Audio received successfully!'})
        
    except Exception as e:
        print(f"❌ Error decoding audio stream: {e}")
        emit('debug_response', {'status': f'Error: {e}'})

if __name__ == '__main__':
    print("Starting DEBUG server on http://localhost:5000")
    socketio.run(app, host='0.0.0.0', port=5000)
