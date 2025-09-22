import ChromeExtensionPopup from '@/components/ChromeExtensionPopup';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Chrome, Download, Info } from 'lucide-react';
import { Link } from 'wouter';

export default function ExtensionPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back-home-extension">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Chrome className="h-5 w-5 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">
                Chrome Extension Preview
              </h1>
              <Badge variant="outline">Demo</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Extension Preview */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Extension Interface
              </h2>
              <p className="text-muted-foreground">
                This is how the Chrome extension would appear when installed in your browser.
                The popup provides quick access to AI assistance during interviews.
              </p>
            </div>

            {/* Extension Mockup */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl blur-sm opacity-75" />
              <div className="relative bg-background border-2 border-border rounded-lg shadow-2xl">
                <ChromeExtensionPopup />
              </div>
            </div>
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">1</div>
                    <div>
                      <p className="font-medium text-sm">Install Extension</p>
                      <p className="text-xs text-muted-foreground">Add the extension to Chrome browser</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">2</div>
                    <div>
                      <p className="font-medium text-sm">Join Interview</p>
                      <p className="text-xs text-muted-foreground">Start your Google Meet or Zoom interview</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">3</div>
                    <div>
                      <p className="font-medium text-sm">Get AI Assistance</p>
                      <p className="text-xs text-muted-foreground">Receive real-time help with interview questions</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Features</CardTitle>
                <CardDescription>
                  What makes this extension special
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm">Invisible to interviewer</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm">Real-time question detection</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm">AI-powered answer generation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm">Customizable response styles</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm">Privacy-focused design</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Installation</CardTitle>
                <CardDescription>
                  Ready to install the extension?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  This is a demonstration of the extension interface. In a real implementation, 
                  you would download and install the extension from the Chrome Web Store.
                </p>
                <Button className="w-full" disabled data-testid="button-download-extension">
                  <Download className="h-4 w-4 mr-2" />
                  Download Extension (Demo)
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Note: This is a prototype demonstration
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Technical Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>Audio Capture:</strong> Chrome extensions have limitations accessing 
                    audio from web pages. Real implementation would require user permission 
                    and additional setup.
                  </p>
                  <p>
                    <strong>Privacy:</strong> All processing happens locally or through secure 
                    API calls. No interview data is stored permanently.
                  </p>
                  <p>
                    <strong>Compatibility:</strong> Works with major video conferencing platforms 
                    including Google Meet, Zoom, and Microsoft Teams.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}