import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Mic, 
  MessageSquare, 
  Zap, 
  Shield, 
  Clock,
  Chrome,
  ArrowRight
} from 'lucide-react';
import { Link } from 'wouter';

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Answers",
      description: "Get intelligent, contextual responses to interview questions using advanced AI"
    },
    {
      icon: Mic,
      title: "Voice Recognition",
      description: "Automatically detect questions through voice recognition technology"
    },
    {
      icon: MessageSquare,
      title: "Question Analysis", 
      description: "Classify question types and difficulty levels for better preparation"
    },
    {
      icon: Zap,
      title: "Real-time Response",
      description: "Generate answers instantly without interrupting your interview flow"
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data stays private - extension works invisibly during interviews"
    },
    {
      icon: Clock,
      title: "Practice Mode",
      description: "Prepare with common interview questions and improve your responses"
    }
  ];

  const questionTypes = [
    { type: "Behavioral", example: "Tell me about a time you overcame a challenge", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" },
    { type: "Technical", example: "Explain your approach to debugging complex issues", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
    { type: "Situational", example: "How would you handle conflicting priorities?", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent dark:from-black/40" />
        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Chrome className="h-12 w-12 text-primary" />
              <div className="flex items-center gap-2">
                <Brain className="h-12 w-12 text-primary" />
                <Badge variant="outline" className="px-3 py-1">
                  Chrome Extension
                </Badge>
              </div>
            </div>
            
            <h1 className="text-5xl font-bold text-foreground leading-tight">
              AI Interview Assistant
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Get real-time AI-powered assistance during interviews with intelligent question detection, 
              contextual answer generation, and seamless browser integration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/assistant">
                <Button size="lg" className="text-lg px-8 py-3" data-testid="button-try-demo">
                  <Brain className="h-5 w-5 mr-2" />
                  Try Demo
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link href="/extension">
                <Button variant="outline" size="lg" className="text-lg px-8 py-3" data-testid="button-extension-view">
                  <Chrome className="h-5 w-5 mr-2" />
                  Extension View
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Powerful Features for Interview Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to excel in interviews with AI-powered assistance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Question Types Section */}
      <div className="bg-muted/50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Handles All Question Types
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              AI automatically detects and provides appropriate responses for different interview scenarios
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {questionTypes.map((item, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-question-type-${index}`}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <Badge className={item.color}>
                      {item.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">Sample Question</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">
                    "{item.example}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <Card className="p-12">
          <CardContent className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">
              Ready to Ace Your Next Interview?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start practicing with our AI assistant or preview the Chrome extension interface
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assistant">
                <Button size="lg" data-testid="button-start-practicing">
                  Start Practicing
                </Button>
              </Link>
              <Link href="/extension">
                <Button variant="outline" size="lg" data-testid="button-view-extension">
                  View Extension Demo
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}