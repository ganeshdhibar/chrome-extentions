// AI Interview Assistant - Background Service Worker

class BackgroundService {
    constructor() {
        this.isActive = false;
        this.settings = {};
        this.init();
    }

    init() {
        this.setupMessageHandlers();
        this.setupStorageHandlers();
        this.setupTabHandlers();
        console.log('AI Interview Assistant background service initialized');
    }

    setupMessageHandlers() {
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            switch (message.type) {
                case 'GENERATE_ANSWER':
                    this.handleGenerateAnswer(message.data, sendResponse);
                    return true; // Keep message channel open for async response

                case 'UPDATE_SETTINGS':
                    this.handleUpdateSettings(message.data);
                    sendResponse({ success: true });
                    break;

                case 'GET_STATUS':
                    sendResponse({ 
                        isActive: this.isActive,
                        settings: this.settings 
                    });
                    break;

                case 'TOGGLE_VOICE_RECOGNITION':
                    this.handleToggleVoiceRecognition(message.data, sendResponse);
                    return true;

                default:
                    console.log('Unknown message type:', message.type);
            }
        });
    }

    setupStorageHandlers() {
        // Load settings on startup
        chrome.storage.sync.get(['assistantSettings'], (result) => {
            this.settings = result.assistantSettings || {
                autoDetection: true,
                soundNotifications: true,
                quickCopy: false,
                answerStyle: 'detailed'
            };
        });

        // Listen for settings changes
        chrome.storage.onChanged.addListener((changes, namespace) => {
            if (namespace === 'sync' && changes.assistantSettings) {
                this.settings = changes.assistantSettings.newValue;
                console.log('Settings updated:', this.settings);
            }
        });
    }

    setupTabHandlers() {
        // Monitor tab updates to detect video conference pages
        chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
            if (changeInfo.status === 'complete' && tab.url) {
                this.checkVideoConferenceTab(tab);
            }
        });

        // Handle tab activation
        chrome.tabs.onActivated.addListener((activeInfo) => {
            chrome.tabs.get(activeInfo.tabId, (tab) => {
                this.checkVideoConferenceTab(tab);
            });
        });
    }

    checkVideoConferenceTab(tab) {
        const videoConferenceUrls = [
            'meet.google.com',
            'zoom.us',
            'teams.microsoft.com',
            'webex.com'
        ];

        const isVideoConference = videoConferenceUrls.some(url => 
            tab.url && tab.url.includes(url)
        );

        if (isVideoConference) {
            this.activateAssistant(tab.id);
        }
    }

    activateAssistant(tabId) {
        this.isActive = true;
        console.log('AI Assistant activated for tab:', tabId);

        // Inject content script if needed
        chrome.scripting.executeScript({
            target: { tabId: tabId },
            files: ['content.js']
        }).catch(err => {
            console.log('Content script already injected or error:', err);
        });

        // Update badge
        chrome.action.setBadgeText({
            text: 'ON',
            tabId: tabId
        });
        chrome.action.setBadgeBackgroundColor({
            color: '#22c55e',
            tabId: tabId
        });
    }

    async handleGenerateAnswer(data, sendResponse) {
        try {
            const { question, style } = data;
            
            // In a real implementation, this would call the OpenAI API
            // For demo purposes, we'll use the mock response
            const answer = await this.generateAnswerWithAPI(question, style);
            
            sendResponse({ 
                success: true, 
                data: answer 
            });
        } catch (error) {
            console.error('Error generating answer:', error);
            sendResponse({ 
                success: false, 
                error: error.message 
            });
        }
    }

    async generateAnswerWithAPI(question, style = 'detailed') {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock AI response based on question analysis
        const mockResponse = {
            answer: this.generateMockAnswer(question, style),
            analysis: this.analyzeQuestion(question),
            keyPoints: this.generateKeyPoints(question),
            timestamp: Date.now()
        };

        return mockResponse;
    }

    generateMockAnswer(question, style) {
        const templates = {
            detailed: "I'd approach this by first understanding the specific requirements and constraints. In my previous experience, I've found that taking a methodical approach works best: analyze the situation, research potential solutions, implement incrementally, and measure results. For example, when I faced a similar challenge in my last role, I was able to achieve a significant improvement by applying these principles systematically.",
            concise: "I would start by analyzing the requirements, research solutions, implement systematically, and measure results. This approach has been successful in my previous experience.",
            'bullet-points': "• Analyze requirements and constraints\n• Research potential solutions\n• Implement changes incrementally\n• Measure and validate results\n• Document lessons learned"
        };

        return templates[style] || templates.detailed;
    }

    analyzeQuestion(question) {
        const lowerQuestion = question.toLowerCase();
        
        let type = 'general';
        let difficulty = 'medium';

        // Question type detection
        if (lowerQuestion.includes('tell me about') || lowerQuestion.includes('describe a time')) {
            type = 'behavioral';
        } else if (lowerQuestion.includes('how would you') || lowerQuestion.includes('what would you do')) {
            type = 'situational';
        } else if (lowerQuestion.includes('technical') || lowerQuestion.includes('code') || 
                   lowerQuestion.includes('algorithm') || lowerQuestion.includes('programming')) {
            type = 'technical';
        }

        // Difficulty assessment
        if (lowerQuestion.length > 100 || lowerQuestion.includes('complex') || lowerQuestion.includes('challenging')) {
            difficulty = 'hard';
        } else if (lowerQuestion.length < 50 || lowerQuestion.includes('simple') || lowerQuestion.includes('basic')) {
            difficulty = 'easy';
        }

        return { type, difficulty };
    }

    generateKeyPoints(question) {
        return [
            "Structure your response clearly",
            "Provide specific examples",
            "Demonstrate relevant skills",
            "Show problem-solving approach",
            "Conclude with results or learning"
        ];
    }

    handleUpdateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
        chrome.storage.sync.set({ assistantSettings: this.settings });
        console.log('Settings updated:', this.settings);
    }

    handleToggleVoiceRecognition(data, sendResponse) {
        // In a real implementation, this would manage voice recognition
        console.log('Voice recognition toggled:', data.enabled);
        sendResponse({ success: true });
    }
}

// Initialize background service
const backgroundService = new BackgroundService();

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('AI Interview Assistant installed');
        
        // Set default settings
        chrome.storage.sync.set({
            assistantSettings: {
                autoDetection: true,
                soundNotifications: true,
                quickCopy: false,
                answerStyle: 'detailed'
            }
        });
    }
});

// Handle extension startup
chrome.runtime.onStartup.addListener(() => {
    console.log('AI Interview Assistant started');
});