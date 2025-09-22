// AI Interview Assistant - Popup Script

class InterviewAssistant {
    constructor() {
        this.isListening = false;
        this.isGenerating = false;
        this.settings = {
            autoDetection: true,
            soundNotifications: true,
            quickCopy: false,
            answerStyle: 'detailed'
        };
        this.currentAnswer = '';
        this.init();
    }

    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.setupTabs();
    }

    loadSettings() {
        chrome.storage.sync.get(['assistantSettings'], (result) => {
            if (result.assistantSettings) {
                this.settings = { ...this.settings, ...result.assistantSettings };
                this.updateSettingsUI();
            }
        });
    }

    saveSettings() {
        chrome.storage.sync.set({ assistantSettings: this.settings });
    }

    setupEventListeners() {
        // Voice toggle
        document.getElementById('voice-toggle').addEventListener('click', () => {
            this.toggleVoiceRecognition();
        });

        // Generate answer button
        document.getElementById('generate-btn').addEventListener('click', () => {
            const question = document.getElementById('question-input').value.trim();
            if (question) {
                this.generateAnswer(question);
            }
        });

        // Quick questions
        document.querySelectorAll('.quick-question').forEach(btn => {
            btn.addEventListener('click', () => {
                const question = btn.dataset.question;
                this.generateAnswer(question);
            });
        });

        // Copy answer
        document.getElementById('copy-answer').addEventListener('click', () => {
            this.copyAnswer();
        });

        // Settings toggles
        document.getElementById('auto-detection').addEventListener('change', (e) => {
            this.settings.autoDetection = e.target.checked;
            this.saveSettings();
        });

        document.getElementById('sound-notifications').addEventListener('change', (e) => {
            this.settings.soundNotifications = e.target.checked;
            this.saveSettings();
        });

        document.getElementById('quick-copy').addEventListener('change', (e) => {
            this.settings.quickCopy = e.target.checked;
            this.saveSettings();
        });

        // Answer style options
        document.querySelectorAll('.style-option').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.style-option').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.settings.answerStyle = btn.dataset.style;
                this.saveSettings();
            });
        });

        // Enter key in textarea
        document.getElementById('question-input').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                const question = e.target.value.trim();
                if (question) {
                    this.generateAnswer(question);
                }
            }
        });
    }

    setupTabs() {
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset.tab;
                this.switchTab(tabName);
            });
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    toggleVoiceRecognition() {
        this.isListening = !this.isListening;
        
        const voiceToggle = document.getElementById('voice-toggle');
        const voiceStatus = document.getElementById('voice-status');
        
        if (this.isListening) {
            voiceToggle.textContent = 'Stop';
            voiceToggle.classList.add('active');
            voiceStatus.textContent = 'Listening for questions...';
            this.startVoiceRecognition();
        } else {
            voiceToggle.textContent = 'Listen';
            voiceToggle.classList.remove('active');
            voiceStatus.textContent = 'Voice detection off';
            this.stopVoiceRecognition();
        }
    }

    startVoiceRecognition() {
        // In a real implementation, this would use the Web Speech API
        // For demo purposes, we'll simulate detection
        console.log('Voice recognition started');
        
        // Simulate question detection after 3 seconds
        setTimeout(() => {
            if (this.isListening) {
                const simulatedQuestion = "Can you tell me about your experience with JavaScript?";
                this.handleDetectedQuestion(simulatedQuestion);
            }
        }, 3000);
    }

    stopVoiceRecognition() {
        console.log('Voice recognition stopped');
    }

    handleDetectedQuestion(question) {
        console.log('Question detected:', question);
        document.getElementById('question-input').value = question;
        
        if (this.settings.autoDetection) {
            this.generateAnswer(question);
        }
    }

    async generateAnswer(question) {
        if (this.isGenerating) return;
        
        this.isGenerating = true;
        this.updateGenerateButton(true);
        
        try {
            // In a real implementation, this would call the OpenAI API
            // For demo purposes, we'll simulate the API call
            const response = await this.simulateAPICall(question);
            
            this.displayAnswer(response);
            
            if (this.settings.quickCopy) {
                this.copyAnswer();
            }
            
            if (this.settings.soundNotifications) {
                this.playNotificationSound();
            }
            
        } catch (error) {
            console.error('Error generating answer:', error);
            this.showError('Failed to generate answer. Please try again.');
        } finally {
            this.isGenerating = false;
            this.updateGenerateButton(false);
        }
    }

    async simulateAPICall(question) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock response based on question type
        const mockResponses = {
            behavioral: {
                answer: "I'd approach this by first understanding the specific requirements and constraints. In my previous role at TechCorp, I faced a similar challenge where I had to optimize a slow-performing database query that was affecting user experience. I started by analyzing the query execution plan, identified the bottleneck was in the join operations, and implemented proper indexing strategies. The result was a 75% improvement in response time. I believe in taking a methodical approach: understand the problem, research solutions, implement incrementally, and measure results.",
                type: "behavioral",
                difficulty: "medium",
                keyPoints: [
                    "Start with understanding requirements",
                    "Share relevant experience with specifics", 
                    "Demonstrate problem-solving methodology",
                    "Include measurable results",
                    "Show analytical thinking"
                ]
            },
            technical: {
                answer: "JavaScript is a versatile programming language that I've been working with for over 3 years. I'm proficient in ES6+ features, async/await patterns, and modern frameworks like React and Node.js. In my recent project, I built a real-time chat application using WebSockets and implemented efficient state management. I'm particularly strong in debugging complex issues and optimizing performance. I stay current with the latest developments through regular practice and contributing to open-source projects.",
                type: "technical", 
                difficulty: "easy",
                keyPoints: [
                    "Highlight years of experience",
                    "Mention specific technologies",
                    "Provide concrete project examples",
                    "Demonstrate continuous learning",
                    "Show practical application"
                ]
            },
            general: {
                answer: "This question allows me to demonstrate my problem-solving approach and communication skills. I would structure my response using the STAR method (Situation, Task, Action, Result) to provide concrete examples. It's important to be authentic while highlighting relevant skills and experiences that align with the role requirements.",
                type: "general",
                difficulty: "easy", 
                keyPoints: [
                    "Use structured response format",
                    "Provide specific examples",
                    "Align with role requirements",
                    "Be authentic and genuine",
                    "Highlight relevant skills"
                ]
            }
        };
        
        // Simple question type detection
        const lowerQuestion = question.toLowerCase();
        let responseType = 'general';
        
        if (lowerQuestion.includes('tell me about') || lowerQuestion.includes('describe a time')) {
            responseType = 'behavioral';
        } else if (lowerQuestion.includes('javascript') || lowerQuestion.includes('technical') || lowerQuestion.includes('code')) {
            responseType = 'technical';
        }
        
        return mockResponses[responseType];
    }

    displayAnswer(response) {
        const answerSection = document.getElementById('answer-section');
        const answerText = document.getElementById('answer-text');
        const questionType = document.getElementById('question-type');
        const questionDifficulty = document.getElementById('question-difficulty');
        const keyPointsList = document.getElementById('key-points-list');
        
        // Store current answer for copying
        this.currentAnswer = response.answer;
        
        // Update answer text
        answerText.textContent = response.answer;
        
        // Update badges
        questionType.textContent = response.type;
        questionType.className = `badge ${this.getTypeClass(response.type)}`;
        
        questionDifficulty.textContent = response.difficulty;
        questionDifficulty.className = `badge ${this.getDifficultyClass(response.difficulty)}`;
        
        // Update key points
        keyPointsList.innerHTML = '';
        response.keyPoints.forEach(point => {
            const li = document.createElement('li');
            li.textContent = point;
            keyPointsList.appendChild(li);
        });
        
        // Show answer section
        answerSection.style.display = 'block';
        answerSection.scrollIntoView({ behavior: 'smooth' });
    }

    getTypeClass(type) {
        const classes = {
            behavioral: 'badge-blue',
            technical: 'badge-green',
            situational: 'badge-purple',
            general: 'badge-gray'
        };
        return classes[type] || 'badge-gray';
    }

    getDifficultyClass(difficulty) {
        const classes = {
            easy: 'badge-green',
            medium: 'badge-yellow', 
            hard: 'badge-red'
        };
        return classes[difficulty] || 'badge-gray';
    }

    copyAnswer() {
        if (this.currentAnswer) {
            navigator.clipboard.writeText(this.currentAnswer).then(() => {
                this.showSuccess('Answer copied to clipboard!');
            }).catch(() => {
                this.showError('Failed to copy answer');
            });
        }
    }

    updateGenerateButton(isGenerating) {
        const btn = document.getElementById('generate-btn');
        if (isGenerating) {
            btn.innerHTML = `
                <svg class="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-opacity="0.3"/>
                    <path d="M12 2 A10 10 0 0 1 22 12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
                </svg>
                Generating...
            `;
            btn.disabled = true;
        } else {
            btn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7V10C2 16 12 22 12 22S22 16 22 10V7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="11" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
                Generate Answer
            `;
            btn.disabled = false;
        }
    }

    updateSettingsUI() {
        document.getElementById('auto-detection').checked = this.settings.autoDetection;
        document.getElementById('sound-notifications').checked = this.settings.soundNotifications;
        document.getElementById('quick-copy').checked = this.settings.quickCopy;
        
        document.querySelectorAll('.style-option').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.style === this.settings.answerStyle) {
                btn.classList.add('active');
            }
        });
    }

    playNotificationSound() {
        // In a real implementation, you would play a notification sound
        console.log('Playing notification sound');
    }

    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    showError(message) {
        this.showNotification(message, 'error');
    }

    showNotification(message, type) {
        // Simple notification implementation
        console.log(`${type.toUpperCase()}: ${message}`);
        
        // In a real implementation, you would show a toast notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize the assistant when popup loads
document.addEventListener('DOMContentLoaded', () => {
    new InterviewAssistant();
});