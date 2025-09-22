import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader2, Copy, Brain, MessageSquare, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QuestionAnalysis {
  type: 'behavioral' | 'technical' | 'situational' | 'general';
  difficulty: 'easy' | 'medium' | 'hard';
  keywords: string[];
}

interface AIResponse {
  answer: string;
  keyPoints: string[];
  analysis: QuestionAnalysis;
}

export default function InterviewAssistant() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateAnswer = async () => {
    if (!question.trim()) {
      toast({
        title: "Question Required",
        description: "Please enter an interview question to get AI assistance.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // TODO: remove mock functionality - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockResponse: AIResponse = {
        answer: "I'd approach this by first understanding the specific requirements and constraints. In my previous role at TechCorp, I faced a similar challenge where I had to optimize a slow-performing database query that was affecting user experience. I started by analyzing the query execution plan, identified the bottleneck was in the join operations, and implemented proper indexing strategies. The result was a 75% improvement in response time. I believe in taking a methodical approach: understand the problem, research solutions, implement incrementally, and measure results.",
        keyPoints: [
          "Start with understanding requirements",
          "Share relevant experience with specifics",
          "Demonstrate problem-solving methodology",
          "Include measurable results",
          "Show analytical thinking"
        ],
        analysis: {
          type: 'behavioral',
          difficulty: 'medium',
          keywords: ['problem-solving', 'experience', 'methodology', 'results']
        }
      };
      
      setResponse(mockResponse);
      console.log('AI answer generated successfully');
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyAnswer = () => {
    if (response?.answer) {
      navigator.clipboard.writeText(response.answer);
      toast({
        title: "Copied to Clipboard",
        description: "Answer copied successfully!",
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'behavioral': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'technical': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'situational': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">AI Interview Assistant</h1>
        </div>
        <p className="text-muted-foreground">
          Get AI-powered answers to interview questions with detailed analysis and key points
        </p>
      </div>

      {/* Question Input */}
      <Card data-testid="card-question-input">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Interview Question
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            data-testid="input-question"
            placeholder="Enter the interview question you'd like help with..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="min-h-24 resize-none"
          />
          <Button 
            data-testid="button-generate"
            onClick={handleGenerateAnswer}
            disabled={isGenerating || !question.trim()}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating AI Response...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Generate AI Answer
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* AI Response */}
      {response && (
        <Card data-testid="card-ai-response">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                AI Generated Answer
              </CardTitle>
              <Button
                data-testid="button-copy-answer"
                variant="outline"
                size="sm"
                onClick={handleCopyAnswer}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Question Analysis */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Question Analysis
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge className={getTypeColor(response.analysis.type)} data-testid={`badge-type-${response.analysis.type}`}>
                  {response.analysis.type}
                </Badge>
                <Badge className={getDifficultyColor(response.analysis.difficulty)} data-testid={`badge-difficulty-${response.analysis.difficulty}`}>
                  {response.analysis.difficulty}
                </Badge>
                {response.analysis.keywords.map((keyword, index) => (
                  <Badge key={index} variant="outline" data-testid={`badge-keyword-${index}`}>
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Generated Answer */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Suggested Answer
              </h3>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-foreground leading-relaxed" data-testid="text-ai-answer">
                  {response.answer}
                </p>
              </div>
            </div>

            {/* Key Points */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Key Points to Remember
              </h3>
              <ul className="space-y-2">
                {response.keyPoints.map((point, index) => (
                  <li 
                    key={index} 
                    className="flex items-start gap-2 text-sm"
                    data-testid={`text-key-point-${index}`}
                  >
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}