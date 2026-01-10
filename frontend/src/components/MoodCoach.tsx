import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Volume2, VolumeX } from "lucide-react";

// Fallback fixed responses
const moodResponses = [
  { emotion: "happy", response: "Your positive energy is wonderful!", color: "border-green-500/50" },
  { emotion: "sad", response: "I hear the sadness. Brighter days are ahead.", color: "border-blue-500/50" },
  { emotion: "angry", response: "It sounds like you're feeling angry. Take a breath.", color: "border-red-500/50" },
  { emotion: "calm", response: "Your calm tone is very pleasant.", color: "border-teal-500/50" },
  { emotion: "neutral", response: "You sound neutral and composed.", color: "border-gray-500/50" },
  { emotion: "fearful", response: "I sense some fear. You are in a safe space.", color: "border-purple-500/50" },
  { emotion: "disgust", response: "It seems like you're feeling disgust.", color: "border-orange-500/50" },
  { emotion: "surprised", response: "You sound surprised!", color: "border-yellow-500/50" },
];

interface MoodCoachProps {
  dominantEmotion: string;
  advice?: string; // Prop from Index.tsx
}

export const MoodCoach = ({ dominantEmotion, advice }: MoodCoachProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 1. Find the styling based on emotion
  const styleData = moodResponses.find(r => r.emotion.toLowerCase() === dominantEmotion.toLowerCase())
    || { color: "border-muted/50" };

  // 2. IMPORTANT: Prioritize the Groq advice over the fixed array
  const displayResponse = advice && advice !== "" ? advice : (moodResponses.find(r => r.emotion.toLowerCase() === dominantEmotion.toLowerCase())?.response || "Listening to your voice...");

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    if ('speechSynthesis' in window && text && text !== "Listening to your voice...") {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsSpeaking(false);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <section className="py-20 px-6 bg-secondary/10">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold mb-8">Voice Mood Coach</h2>

        <Card className={`p-8 bg-card border-2 ${styleData.color} shadow-lg transition-all duration-500`}>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
              <span className="text-sm font-semibold text-muted-foreground uppercase">Detected Emotion:</span>
              <span className="text-xl font-bold text-primary capitalize">{dominantEmotion}</span>
            </div>

            <div className="p-6 bg-background/50 rounded-xl border border-border/30 min-h-[6rem] flex items-center justify-center">
              {/* This now displays the text from Groq API */}
              <p className="text-xl leading-relaxed italic text-foreground">
                "{displayResponse}"
              </p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              onClick={() => speak(displayResponse)}
              disabled={isSpeaking || !advice}
              className="gap-2"
            >
              <Volume2 className="w-5 h-5" />
              {isSpeaking ? "Speaking..." : "Replay AI Advice"}
            </Button>

            {isSpeaking && (
              <Button variant="outline" size="lg" onClick={stopSpeaking} className="gap-2 text-destructive">
                <VolumeX className="w-5 h-5" />
                Stop
              </Button>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};