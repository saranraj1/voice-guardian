// frontend/src/DebugApp.jsx
import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const socket = io("http://localhost:5000");

function DebugApp() {
    const [status, setStatus] = useState('Not connected');
    const [serverResponse, setServerResponse] = useState('');

    useEffect(() => {
        socket.on('connect', () => setStatus('Connected to debug server!'));
        socket.on('disconnect', () => setStatus('Disconnected'));
        socket.on('debug_response', (data) => setServerResponse(data.status));

        return () => {
            socket.off('connect');
            socket.off('disconnect');
            socket.off('debug_response');
        };
    }, []);

    const handleRecordAndSend = async () => {
        try {
            setServerResponse('Recording for 3 seconds...');
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            const audioChunks = [];

            mediaRecorder.ondataavailable = event => {
                audioChunks.push(event.data);
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks);
                const reader = new FileReader();
                reader.onload = () => {
                    setServerResponse('Sending audio to server...');
                    socket.emit('audio_stream', reader.result);
                };
                reader.readAsDataURL(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setTimeout(() => {
                mediaRecorder.stop();
            }, 3000); // Record for 3 seconds

        } catch (err) {
            alert("Microphone access failed.");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Debug Test</h1>
            <p><strong>Status:</strong> {status}</p>
            <button onClick={handleRecordAndSend}>Record & Send 3s of Audio</button>
            <p style={{ marginTop: '20px' }}><strong>Server Response:</strong> {serverResponse}</p>
        </div>
    );
}

export default DebugApp;
