import { Card } from "@/components/ui/card";
import { Mic, Brain, LineChart, MessageCircle } from "lucide-react";

const steps = [
  {
    icon: Mic,
    title: "Audio Capture",
    description: "Continuously captures audio through your microphone with real-time streaming at 24kHz sample rate.",
    tech: "Web Audio API, PyAudio",
  },
  {
    icon: Brain,
    title: "Feature Extraction",
    description: "Extracts complex acoustic features including MFCCs, Chroma, Spectral Contrast, Tonnetz, and Mel-Spectrograms using Librosa.",
    tech: "Librosa, TensorFlow",
  },
  {
    icon: LineChart,
    title: "Emotion Classification",
    description: "Deep neural networks (CNN & LSTM) trained on diverse emotional datasets classify moods with high accuracy.",
    tech: "TensorFlow, PyTorch",
  },
  {
    icon: MessageCircle,
    title: "Empathetic Response",
    description: "Voice Mood Coach generates context-aware, supportive responses delivered through natural TTS synthesis.",
    tech: "NLP, TTS Engine",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How Voice Guardian Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A fusion of deep learning intelligence and emotional sensitivity powered by state-of-the-art AI architecture
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="p-8 bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-primary rounded-xl shadow-glow flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-primary">STEP {index + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {step.tech.split(', ').map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground border border-border/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="p-8 bg-gradient-glow border-primary/30">
            <h3 className="text-2xl font-bold mb-4 text-center">
              Architecture Highlights
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2 text-primary">Deep Learning Models</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• CNN for spectral pattern recognition</li>
                  <li>• LSTM for temporal emotion dynamics</li>
                  <li>• Trained on diverse emotional datasets</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-accent">Technology Stack</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Python backend (TensorFlow)</li>
                  <li>• Real-time audio processing</li>
                  <li>• emotion composition</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
