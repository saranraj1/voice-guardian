import { Card } from "@/components/ui/card";
// Import all the necessary icons for your 8 emotions
import { Smile, Frown, Angry, Heart, Meh, ShieldAlert, Annoyed, Zap } from "lucide-react";

// The component receives props with the live data from the parent component
export const EmotionDashboard = ({ emotionsData, dominantEmotion }: { emotionsData: any, dominantEmotion: string }) => {

  // This 'emotions' array is now created dynamically from the live data
  const emotions = [
    { name: "Happy", value: emotionsData.happy, icon: Smile, color: "text-green-400", bgColor: "bg-green-400/10" },
    { name: "Sad", value: emotionsData.sad, icon: Frown, color: "text-blue-400", bgColor: "bg-blue-400/10" },
    { name: "Angry", value: emotionsData.angry, icon: Angry, color: "text-red-400", bgColor: "bg-red-400/10" },
    { name: "Calm", value: emotionsData.calm, icon: Heart, color: "text-teal-400", bgColor: "bg-teal-400/10" },
    { name: "Neutral", value: emotionsData.neutral, icon: Meh, color: "text-gray-400", bgColor: "bg-gray-400/10" },
    { name: "Fearful", value: emotionsData.fearful, icon: ShieldAlert, color: "text-purple-400", bgColor: "bg-purple-400/10" },
    { name: "Disgust", value: emotionsData.disgust, icon: Annoyed, color: "text-orange-400", bgColor: "bg-orange-400/10" },
    { name: "Surprised", value: emotionsData.surprised, icon: Zap, color: "text-yellow-400", bgColor: "bg-yellow-400/10" },
  ];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-accent bg-clip-text text-transparent">
            Real-Time Emotion Analysis
          </h2>
          <p className="text-muted-foreground text-lg">
            Live visualization of detected emotional states
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-6">
          {emotions.map((emotion) => {
            const Icon = emotion.icon;
            const value = emotion.value || 0; // Default to 0 if value is undefined
            return (
              <Card key={emotion.name} className="p-6 bg-card border-border/50">
                <div className={`${emotion.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-8 h-8 ${emotion.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-center mb-2">{emotion.name}</h3>
                <div className="w-full bg-background rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full ${emotion.color.replace('text-', 'bg-')}`}
                    style={{ width: `${value}%` }}
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground">{value.toFixed(2)}%</p>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <Card className="p-8 bg-card border-primary/30 shadow-glow">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Current Dominant Emotion</p>
              <h3 className="text-3xl font-bold text-primary mb-4 capitalize">{dominantEmotion}</h3>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};