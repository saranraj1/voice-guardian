import { Button } from "@/components/ui/button";
import { Mic, MicOff, Activity } from "lucide-react";

// The component now receives its state and functions as props from the parent
export const VoiceInterface = ({ isListening, startListening, stopListening }) => {
  // All internal logic (useState, useRef, start/stop functions) has been removed.
  
  return (
    <section id="voice-interface" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Voice Emotion Detection
          </h2>
          <p className="text-muted-foreground text-lg">
            Speak naturally and let AI understand your emotional state
          </p>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-xl">
          <div className="relative h-64 mb-8 bg-background rounded-xl overflow-hidden border border-border/50">
            <div className="absolute inset-0 flex items-center justify-center">
              {isListening ? (
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary animate-pulse">Listening...</p>
                  <p className="text-muted-foreground mt-2">Speak into your microphone</p>
                </div>
              ) : (
                <div className="text-center">
                  <Activity className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">Click 'Start Listening' to begin the analysis</p>
                </div>
              )}
            </div>
          </div>

          <div className="text-center">
            {/* The onClick handler now calls the functions passed in via props */}
            <Button
              variant={isListening ? "destructive" : "hero"}
              size="lg"
              className="text-lg px-12 py-6 rounded-full group"
              onClick={isListening ? stopListening : startListening}
            >
              {isListening ? (
                <>
                  <MicOff className="w-6 h-6" />
                  Stop Listening
                </>
              ) : (
                <>
                  <Mic className="w-6 h-6 group-hover:animate-pulse" />
                  Start Listening
                </>
              )}
            </Button>
          </div>

          {isListening && (
            <div className="mt-8 p-4 bg-background rounded-lg border border-primary/20">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <span className="text-sm font-semibold text-primary flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  Actively sending audio to the AI model
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};