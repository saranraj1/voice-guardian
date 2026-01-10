import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import { Hero } from "@/components/Hero";
import { VoiceInterface } from "@/components/VoiceInterface";
import { EmotionDashboard } from "@/components/EmotionDashboard";
import { MoodCoach } from "@/components/MoodCoach";
import { HowItWorks } from "@/components/HowItWorks";

interface Probabilities {
  [key: string]: number;
}

const socket = io("http://localhost:3000");

const Index = () => {
  const [isListening, setIsListening] = useState(false);
  const [dominantEmotion, setDominantEmotion] = useState("neutral");
  // NEW: State to store the dynamic advice from Groq
  const [currentAdvice, setCurrentAdvice] = useState(""); 
  const [probabilities, setProbabilities] = useState<Probabilities>({
    neutral: 100, calm: 0, happy: 0, sad: 0,
    angry: 0, fearful: 0, disgust: 0, surprised: 0
  });

  const mediaRecorderRef = useRef<{ stream: MediaStream; recorder: MediaRecorder } | null>(null);

  useEffect(() => {
    socket.on("emotion_prediction", (data: {
      emotion: string;
      probabilities: { [key: string]: string };
      advice?: string; 
    }) => {
      console.log("Prediction received:", data.emotion);
      setDominantEmotion(data.emotion);
      
      // NEW: Update the advice state when received from backend
      if (data.advice) {
        setCurrentAdvice(data.advice);
      }

      const numericProbs = Object.entries(data.probabilities).reduce((acc, [key, value]) => {
        acc[key.toLowerCase()] = parseFloat(value);
        return acc;
      }, {} as Probabilities);
      setProbabilities(numericProbs);

      // Trigger the Vocal Feedback
      if (data.advice) {
        window.speechSynthesis.cancel(); // Clear previous speech
        const utterance = new SpeechSynthesisUtterance(data.advice);
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
      }
    });

    return () => {
      socket.off("emotion_prediction");
      window.speechSynthesis.cancel();
    };
  }, []);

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
            socket.emit('audio_stream', base64Audio);
          };
          reader.readAsDataURL(event.data);
        }
      };
      mediaRecorder.start(3000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const handleStopListening = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.recorder.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsListening(false);
      window.speechSynthesis.cancel();
    }
  };

  return (
    <div className="min-h-screen">
      <Hero />
      <VoiceInterface isListening={isListening} startListening={handleStartListening} stopListening={handleStopListening} />
      <EmotionDashboard emotionsData={probabilities} dominantEmotion={dominantEmotion} />
      
      {/* UPDATED: Pass the currentAdvice as a prop */}
      <MoodCoach dominantEmotion={dominantEmotion} advice={currentAdvice} />
      
      <HowItWorks />
      <footer className="py-8 px-6 border-t border-border/50">
        <div className="container mx-auto text-center">
          <p className="text-sm text-muted-foreground">Voice Guardian - Where AI listens, feels, and heals</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;