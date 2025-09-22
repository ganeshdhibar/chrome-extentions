import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Brain, 
  Settings, 
  Mic, 
  MicOff, 
  Copy, 
  History, 
  CheckCircle, 
  Loader2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ExtensionSettings {
  autoDetection: boolean;
  soundNotifications: boolean;
  quickCopy: boolean;
  answerStyle: 'concise' | 'detailed' | 'bullet-points';
}

export default function ChromeExtensionPopup() {
  const [question, setQuestion] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [settings, setSettings] = useState<ExtensionSettings>({
    autoDetection: true,
    soundNotifications: true,
    quickCopy: false,
    answerStyle: 'detailed'
  });
  const [recentQuestions] = useState([
    "Tell me about a time you faced a difficult challenge",
    "What are your greatest strengths?",
    "Why do you want to work here?"
  ]);
  const { toast } = useToast();

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // TODO: remove mock functionality - implement actual voice recognition
      toast({
        title: "Voice Recognition",
        description: isListening ? "Stopped listening" : "Started listening for questions",
      });
      console.log('Voice recognition toggled:', !isListening);
    }
  };

  const handleQuickGenerate = async (quickQuestion?: string) => {
    const questionToAnalyze = quickQuestion || question;
    if (!questionToAnalyze.trim()) return;

    setIsGenerating(true);
    
    try {
      // TODO: remove mock functionality - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockAnswer = "Focus on demonstrating problem-solving skills with specific examples. Structure your response using the STAR method (Situation, Task, Action, Result) to provide concrete evidence of your capabilities.";
      
      if (settings.quickCopy) {
        navigator.clipboard.writeText(mockAnswer);
        toast({
          title: "Answer Generated & Copied",
          description: "AI response copied to clipboard automatically",
        });
      } else {
        toast({
          title: "Answer Generated",
          description: "AI response ready for review",
        });
      }
      
      console.log('Quick answer generated for:', questionToAnalyze);
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const updateSetting = (key: keyof ExtensionSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    console.log('Setting updated:', key, value);
  };

  return (
    <div className="w-96 h-[600px] bg-background border border-border">
      <Tabs defaultValue="assistant" className="h-full flex flex-col">
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold">AI Interview Assistant</h1>
          </div>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="assistant" data-testid="tab-assistant">Assistant</TabsTrigger>
            <TabsTrigger value="history" data-testid="tab-history">History</TabsTrigger>
            <TabsTrigger value="settings" data-testid="tab-settings">Settings</TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-y-auto">
          <TabsContent value="assistant" className="p-4 space-y-4 mt-0">
            {/* Voice Recognition Status */}
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                {isListening ? <Mic className="h-4 w-4 text-green-600" /> : <MicOff className="h-4 w-4 text-muted-foreground" />}
                <span className="text-sm">
                  {isListening ? "Listening for questions..." : "Voice detection off"}
                </span>
              </div>
              <Button
                data-testid="button-voice-toggle"
                variant={isListening ? "default" : "outline"}
                size="sm"
                onClick={handleVoiceToggle}
              >
                {isListening ? "Stop" : "Listen"}
              </Button>
            </div>

            {/* Manual Input */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Manual Input</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Textarea
                  data-testid="input-question-popup"
                  placeholder="Type or paste interview question..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="min-h-20 text-sm resize-none"
                />
                <Button
                  data-testid="button-generate-popup"
                  onClick={() => handleQuickGenerate()}
                  disabled={!question.trim() || isGenerating}
                  size="sm"
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Brain className="h-3 w-3 mr-2" />
                      Generate Answer
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Quick Practice</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {recentQuestions.map((q, index) => (
                  <Button
                    key={index}
                    data-testid={`button-quick-question-${index}`}
                    variant="ghost"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-2 text-xs"
                    onClick={() => handleQuickGenerate(q)}
                    disabled={isGenerating}
                  >
                    <div className="truncate">{q}</div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="p-4 space-y-4 mt-0">
            <div className="text-center text-muted-foreground py-8">
              <History className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No questions analyzed yet</p>
              <p className="text-xs">Start using the assistant to see your history</p>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="p-4 space-y-4 mt-0">
            <div className="space-y-6">
              {/* Auto Detection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Auto-Detection</Label>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm">Automatic question detection</p>
                    <p className="text-xs text-muted-foreground">
                      Automatically detect questions during meetings
                    </p>
                  </div>
                  <Switch
                    data-testid="switch-auto-detection"
                    checked={settings.autoDetection}
                    onCheckedChange={(checked) => updateSetting('autoDetection', checked)}
                  />
                </div>
              </div>

              {/* Sound Notifications */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Notifications</Label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {settings.soundNotifications ? 
                      <Volume2 className="h-4 w-4" /> : 
                      <VolumeX className="h-4 w-4" />
                    }
                    <div className="space-y-1">
                      <p className="text-sm">Sound notifications</p>
                      <p className="text-xs text-muted-foreground">
                        Play sound when answer is ready
                      </p>
                    </div>
                  </div>
                  <Switch
                    data-testid="switch-sound-notifications"
                    checked={settings.soundNotifications}
                    onCheckedChange={(checked) => updateSetting('soundNotifications', checked)}
                  />
                </div>
              </div>

              {/* Quick Copy */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Quick Actions</Label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Copy className="h-4 w-4" />
                    <div className="space-y-1">
                      <p className="text-sm">Auto-copy answers</p>
                      <p className="text-xs text-muted-foreground">
                        Automatically copy answers to clipboard
                      </p>
                    </div>
                  </div>
                  <Switch
                    data-testid="switch-quick-copy"
                    checked={settings.quickCopy}
                    onCheckedChange={(checked) => updateSetting('quickCopy', checked)}
                  />
                </div>
              </div>

              {/* Answer Style */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Answer Style</Label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { value: 'concise', label: 'Concise', desc: 'Brief, direct responses' },
                    { value: 'detailed', label: 'Detailed', desc: 'Comprehensive explanations' },
                    { value: 'bullet-points', label: 'Bullet Points', desc: 'Key points in list format' }
                  ].map((style) => (
                    <Button
                      key={style.value}
                      data-testid={`button-style-${style.value}`}
                      variant={settings.answerStyle === style.value ? "default" : "outline"}
                      size="sm"
                      className="justify-start h-auto p-3"
                      onClick={() => updateSetting('answerStyle', style.value)}
                    >
                      <div className="text-left">
                        <p className="text-sm font-medium">{style.label}</p>
                        <p className="text-xs text-muted-foreground">{style.desc}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 p-3 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>AI Interview Assistant v1.0</span>
            <Badge variant="outline" className="text-xs">
              <CheckCircle className="h-3 w-3 mr-1" />
              Active
            </Badge>
          </div>
        </div>
      </Tabs>
    </div>
  );
}