// AI Interview Assistant - Content Script

class InterviewContentScript {
    constructor() {
        this.isInjected = false;
        this.isListening = false;
        this.recognition = null;
        this.answerOverlay = null;
        this.init();
    }

    init() {
        if (this.isInjected) return;
        
        this.isInjected = true;
        this.setupMessageHandlers();
        this.checkPageContext();
        console.log('AI Interview Assistant content script loaded');
    }

    setupMessageHandlers() {
        // Listen for messages from popup/background
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            switch (message.type) {
                case 'START_VOICE_RECOGNITION':
                    this.startVoiceRecognition();
                    sendResponse({ success: true });
                    break;

                case 'STOP_VOICE_RECOGNITION':
                    this.stopVoiceRecognition();
                    sendResponse({ success: true });
                    break;

                case 'SHOW_ANSWER':
                    this.showAnswerOverlay(message.data);
                    sendResponse({ success: true });
                    break;

                case 'HIDE_ANSWER':
                    this.hideAnswerOverlay();
                    sendResponse({ success: true });
                    break;

                case 'GET_PAGE_INFO':
                    sendResponse({
                        url: window.location.href,
                        title: document.title,
                        isVideoConference: this.isVideoConferencePage()
                    });
                    break;
            }
        });
    }

    checkPageContext() {
        const url = window.location.href;
        
        if (this.isVideoConferencePage()) {
            this.setupVideoConferenceIntegration();
        }
    }

    isVideoConferencePage() {
        const url = window.location.href;
        const videoConferenceUrls = [
            'meet.google.com',
            'zoom.us',
            'teams.microsoft.com',
            'webex.com'
        ];

        return videoConferenceUrls.some(vcUrl => url.includes(vcUrl));
    }

    setupVideoConferenceIntegration() {
        console.log('Setting up video conference integration');
        
        // Create notification that assistant is active
        this.showActiveNotification();
        
        // Monitor for audio/video changes
        this.monitorAudioChanges();
        
        // Setup keyboard shortcuts
        this.setupKeyboardShortcuts();
    }

    showActiveNotification() {
        // Create a small, non-intrusive notification
        const notification = document.createElement('div');
        notification.id = 'ai-assistant-notification';
        notification.innerHTML = `
            <div class="ai-notification-content">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7V10C2 16 12 22 12 22S22 16 22 10V7L12 2Z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="11" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
                <span>AI Assistant Active</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.opacity = '0';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 3000);
    }

    startVoiceRecognition() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            console.log('Speech recognition not supported');
            return;
        }

        try {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                this.isListening = true;
                console.log('Voice recognition started');
                this.showListeningIndicator();
            };

            this.recognition.onresult = (event) => {
                let finalTranscript = '';
                
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    
                    if (event.results[i].isFinal) {
                        finalTranscript += transcript;
                    }
                }

                if (finalTranscript) {
                    this.processTranscript(finalTranscript);
                }
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.stopVoiceRecognition();
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.hideListeningIndicator();
                console.log('Voice recognition ended');
            };

            this.recognition.start();
        } catch (error) {
            console.error('Failed to start voice recognition:', error);
        }
    }

    stopVoiceRecognition() {
        if (this.recognition) {
            this.recognition.stop();
            this.recognition = null;
        }
        this.isListening = false;
        this.hideListeningIndicator();
    }

    processTranscript(transcript) {
        console.log('Processing transcript:', transcript);
        
        // Simple question detection
        if (this.isQuestion(transcript)) {
            console.log('Question detected:', transcript);
            this.handleDetectedQuestion(transcript);
        }
    }

    isQuestion(text) {
        const questionWords = ['what', 'how', 'why', 'when', 'where', 'who', 'can you', 'tell me', 'describe'];
        const lowerText = text.toLowerCase().trim();
        
        return (
            lowerText.endsWith('?') ||
            questionWords.some(word => lowerText.startsWith(word)) ||
            lowerText.includes('tell me about') ||
            lowerText.includes('can you explain')
        );
    }

    handleDetectedQuestion(question) {
        // Send question to background script for processing
        chrome.runtime.sendMessage({
            type: 'QUESTION_DETECTED',
            data: { question, timestamp: Date.now() }
        });
    }

    showListeningIndicator() {
        if (document.getElementById('ai-listening-indicator')) return;
        
        const indicator = document.createElement('div');
        indicator.id = 'ai-listening-indicator';
        indicator.innerHTML = `
            <div class="listening-content">
                <div class="pulse-dot"></div>
                <span>Listening...</span>
            </div>
        `;
        
        document.body.appendChild(indicator);
    }

    hideListeningIndicator() {
        const indicator = document.getElementById('ai-listening-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    showAnswerOverlay(answerData) {
        this.hideAnswerOverlay(); // Remove existing overlay
        
        const overlay = document.createElement('div');
        overlay.id = 'ai-answer-overlay';
        overlay.innerHTML = `
            <div class="answer-container">
                <div class="answer-header">
                    <span class="answer-title">AI Assistant</span>
                    <div class="answer-actions">
                        <button class="copy-btn" title="Copy answer">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                                <path d="M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </button>
                        <button class="close-btn" title="Close">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2"/>
                                <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="answer-content">
                    <div class="answer-badges">
                        <span class="badge badge-${answerData.analysis?.type || 'general'}">${answerData.analysis?.type || 'General'}</span>
                        <span class="badge badge-${answerData.analysis?.difficulty || 'medium'}">${answerData.analysis?.difficulty || 'Medium'}</span>
                    </div>
                    <div class="answer-text">${answerData.answer}</div>
                    ${answerData.keyPoints ? `
                        <div class="key-points">
                            <div class="key-points-title">Key Points:</div>
                            <ul>
                                ${answerData.keyPoints.map(point => `<li>${point}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        this.answerOverlay = overlay;
        
        // Setup event listeners
        overlay.querySelector('.copy-btn').addEventListener('click', () => {
            this.copyAnswer(answerData.answer);
        });
        
        overlay.querySelector('.close-btn').addEventListener('click', () => {
            this.hideAnswerOverlay();
        });
        
        // Auto-hide after 30 seconds
        setTimeout(() => {
            this.hideAnswerOverlay();
        }, 30000);
    }

    hideAnswerOverlay() {
        if (this.answerOverlay && this.answerOverlay.parentNode) {
            this.answerOverlay.remove();
            this.answerOverlay = null;
        }
    }

    copyAnswer(text) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('Answer copied to clipboard');
            this.showCopyFeedback();
        }).catch(err => {
            console.error('Failed to copy answer:', err);
        });
    }

    showCopyFeedback() {
        const feedback = document.createElement('div');
        feedback.className = 'copy-feedback';
        feedback.textContent = 'Copied!';
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.remove();
        }, 2000);
    }

    monitorAudioChanges() {
        // Monitor for audio/video element changes in the page
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    // Check for new audio/video elements
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            const audioElements = node.querySelectorAll('audio, video');
                            audioElements.forEach(element => {
                                this.attachAudioListener(element);
                            });
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    attachAudioListener(audioElement) {
        // In a real implementation, this would analyze audio for speech
        console.log('Audio element detected:', audioElement);
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (event) => {
            // Ctrl+Shift+A to toggle assistant
            if (event.ctrlKey && event.shiftKey && event.code === 'KeyA') {
                event.preventDefault();
                this.toggleAssistant();
            }
            
            // Ctrl+Shift+V to toggle voice recognition
            if (event.ctrlKey && event.shiftKey && event.code === 'KeyV') {
                event.preventDefault();
                this.toggleVoiceRecognition();
            }
        });
    }

    toggleAssistant() {
        chrome.runtime.sendMessage({
            type: 'TOGGLE_ASSISTANT'
        });
    }

    toggleVoiceRecognition() {
        if (this.isListening) {
            this.stopVoiceRecognition();
        } else {
            this.startVoiceRecognition();
        }
    }
}

// Initialize content script
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new InterviewContentScript();
    });
} else {
    new InterviewContentScript();
}