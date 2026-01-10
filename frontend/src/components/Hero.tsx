import { Button } from "@/components/ui/button";
import { Mic, Brain, Heart } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-glow opacity-50 animate-pulse-slow" />
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="flex justify-center items-center gap-4 mb-8">
          <div className="p-4 bg-card rounded-2xl shadow-glow animate-glow">
            <Brain className="w-12 h-12 text-primary" />
          </div>
          <div className="p-4 bg-card rounded-2xl shadow-accent animate-glow" style={{ animationDelay: "0.5s" }}>
            <Heart className="w-12 h-12 text-accent" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Voice Guardian
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
          Deep Learning-Powered AI Companion
        </p>
        
        <p className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Understanding emotions hidden within the human voice and responding with empathy in real time.
          Where artificial intelligence meets emotional intelligence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            variant="hero" 
            size="lg"
            className="text-lg px-8 py-6 group"
            onClick={() => document.getElementById('voice-interface')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Mic className="w-5 h-5 group-hover:animate-pulse" />
            Start Voice Session
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="text-lg px-8 py-6"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How It Works
          </Button>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-card rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300">
            <div className="text-primary mb-3">
              <Brain className="w-8 h-8 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Deep Neural Networks</h3>
            <p className="text-sm text-muted-foreground">
              CNN & LSTM architectures trained on diverse emotional voice datasets
            </p>
          </div>
          
          <div className="p-6 bg-card rounded-xl border border-border/50 hover:border-accent/50 transition-all duration-300">
            <div className="text-accent mb-3">
              <Heart className="w-8 h-8 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Real-Time Empathy</h3>
            <p className="text-sm text-muted-foreground">
              Voice Mood Coach with context-aware, supportive TTS responses
            </p>
          </div>
          
          <div className="p-6 bg-card rounded-xl border border-border/50 hover:border-secondary/50 transition-all duration-300">
            <div className="text-secondary mb-3">
              <Mic className="w-8 h-8 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Live Visualization</h3>
            <p className="text-sm text-muted-foreground">
              Interactive dashboard showing emotion graphs and mood transitions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
