import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

// Import all your page sections/components
import { Hero } from "@/components/Hero";
import { VoiceInterface } from "@/components/VoiceInterface";
import { EmotionDashboard } from "@/components/EmotionDashboard";
import { MoodCoach } from "@/components/MoodCoach";
import { HowItWorks } from "@/components/HowItworks";

// --- Types for TypeScript ---
interface Probabilities {
    [key: string]: number;
}

// --- Backend Connection ---
const socket = io("http://localhost:5000");

const Index = () => {
    // --- State Management for live data ---
    const [isListening, setIsListening] = useState(false);
    const [dominantEmotion, setDominantEmotion] = useState("neutral");
    const [probabilities, setProbabilities] = useState<Probabilities>({
        neutral: 100, calm: 0, happy: 0, sad: 0,
        angry: 0, fearful: 0, disgust: 0, surprised: 0
    });

    // Ref to manage the microphone stream
    const mediaRecorderRef = useRef<{ stream: MediaStream; recorder: MediaRecorder } | null>(null);

    // --- WebSocket Listener & Voice Coach Logic ---
    useEffect(() => {
        socket.on("emotion_prediction", (data: {
            emotion: string;
            probabilities: { [key: string]: string };
            advice?: string; // Capturing the AI coaching text
        }) => {
            console.log("Prediction received:", data.emotion);
            setDominantEmotion(data.emotion);

            // 1. Process and update emotion probabilities
            const numericProbs = Object.entries(data.probabilities).reduce((acc, [key, value]) => {
                acc[key.toLowerCase()] = parseFloat(value);
                return acc;
            }, {} as Probabilities);
            setProbabilities(numericProbs);

            // 2. Trigger the Vocal Feedback (Web Speech API)
            if (data.advice) {
                const utterance = new SpeechSynthesisUtterance(data.advice);

                // Customizing the AI voice for better empathy
                utterance.rate = 0.95; // Slightly slower for a more natural feel
                utterance.pitch = 1.0;
                utterance.volume = 1.0;

                // Speak the advice provided by Groq LLM
                window.speechSynthesis.speak(utterance);
            }
        });

        return () => {
            socket.off("emotion_prediction");
            // Stop any ongoing speech if the component unmounts
            window.speechSynthesis.cancel();
        };
    }, []);

    // --- Microphone Handling ---
    const handleStartListening = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setIsListening(true);

            const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
            mediaRecorderRef.current = { stream, recorder: mediaRecorder };

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    const reader = new FileReader();
                    reader.onload = () => {
                        const base64Audio = reader.result as string;
                        // Send audio chunk to Flask backend
                        socket.emit('audio_stream', base64Audio);
                    };
                    reader.readAsDataURL(event.data);
                }
            };

            // Send data every 3 seconds for real-time processing
            mediaRecorder.start(3000);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Microphone access was denied. Please allow microphone access in your browser settings.");
        }
    };

    const handleStopListening = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.recorder.stop();
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            setIsListening(false);
            // Cancel speech synthesis if user stops the session
            window.speechSynthesis.cancel();
        }
    };

    return (
        <div className="min-h-screen">
            <Hero />

            <VoiceInterface
                isListening={isListening}
                startListening={handleStartListening}
                stopListening={handleStopListening}
            />

            {/* Visualizes the real-time probabilities from the backend */}
            <EmotionDashboard emotionsData={probabilities} dominantEmotion={dominantEmotion} />

            {/* Displays the current state for the Mood Coach section */}
            <MoodCoach dominantEmotion={dominantEmotion} />

            <HowItWorks />

            <footer className="py-8 px-6 border-t border-border/50">
                <div className="container mx-auto text-center">
                    <p className="text-sm text-muted-foreground">
                        Voice Guardian - Where AI listens, feels, and heals
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Index;
