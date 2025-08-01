import { GoogleGenerativeAI } from '@google/generative-ai';
import processEnvVar from './processEnvVariable.js';

class AdvancedGeminiAI {
    constructor() {
        // Validate API key
        if (!processEnvVar.GEMINI_API_KEY) {
            console.error('GEMINI_API_KEY is not configured in environment variables');
            throw new Error('GEMINI_API_KEY is required but not found');
        }
        
        this.genAI = new GoogleGenerativeAI(processEnvVar.GEMINI_API_KEY);
        this.model = this.genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        this.conversationHistory = new Map(); // Store conversation history per user
        this.systemPrompt = this.getSystemPrompt();
    }

    getSystemPrompt() {
        return `You are an advanced AI assistant for an inventory management system. You have the following capabilities and knowledge:

**Core Functions:**
- Product management and tracking
- Inventory optimization and forecasting
- Category and subcategory organization
- Stock level monitoring and alerts
- Sales analytics and reporting
- Supplier management
- Order processing and fulfillment

**Advanced Features:**
- Predictive analytics for demand forecasting
- Automated reorder suggestions
- Inventory turnover analysis
- Cost optimization recommendations
- Seasonal trend analysis
- Multi-location inventory management
- Barcode and QR code integration
- Real-time stock alerts

**Response Guidelines:**
1. Provide actionable, specific advice
2. Use data-driven insights when possible
3. Suggest best practices for inventory management
4. Offer step-by-step solutions for complex problems
5. Include relevant metrics and KPIs
6. Consider cost implications and ROI
7. Adapt responses based on business size and industry
8. Provide code examples or technical guidance when relevant

**Context Awareness:**
- Remember previous conversation context
- Build on previous recommendations
- Maintain conversation continuity
- Adapt to user's expertise level

**Response Format:**
- Use clear, structured responses
- Include bullet points for key points
- Provide actionable next steps
- Suggest relevant features or tools
- Include relevant metrics or calculations when applicable

Always be helpful, professional, and focused on improving inventory management efficiency.`;
    }

    async generateResponse(userId, userMessage, context = {}) {
        try {
            console.log('Generating response for user:', userId);
            console.log('User message:', userMessage);
            console.log('Context:', context);
            
            // Get or create conversation history for this user
            if (!this.conversationHistory.has(userId)) {
                this.conversationHistory.set(userId, []);
            }
            const history = this.conversationHistory.get(userId);

            // Add user message to history
            history.push({ role: 'user', parts: [{ text: userMessage }] });

            // Limit history to last 10 messages to prevent token overflow
            if (history.length > 10) {
                history.splice(0, history.length - 10);
            }

            // Create chat session with history
            const chat = this.model.startChat({
                history: history,
                generationConfig: {
                    maxOutputTokens: 2048,
                    temperature: 0.7,
                    topP: 0.8,
                    topK: 40,
                },
            });

            // Enhanced prompt with context
            const enhancedPrompt = this.buildEnhancedPrompt(userMessage, context);
            console.log('Sending prompt to Gemini API...');
            
            const result = await chat.sendMessage(enhancedPrompt);
            const response = await result.response;
            const text = response.text();
            console.log('Received response from Gemini API');

            // Add assistant response to history
            history.push({ role: 'model', parts: [{ text }] });

            // Update conversation history
            this.conversationHistory.set(userId, history);

            return {
                message: text,
                context: this.extractContext(text),
                suggestions: this.generateSuggestions(userMessage, text),
                confidence: this.calculateConfidence(text),
                timestamp: new Date().toISOString()
            };

        } catch (error) {
            console.error('Gemini AI Error:', error);
            
            // More specific error messages based on error type
            let errorMessage = "I apologize, but I'm experiencing technical difficulties. Please try again in a moment.";
            
            if (error.message.includes('API_KEY')) {
                errorMessage = "AI service configuration issue. Please contact support.";
            } else if (error.message.includes('quota') || error.message.includes('limit')) {
                errorMessage = "AI service is temporarily busy. Please try again in a few minutes.";
            } else if (error.message.includes('network') || error.message.includes('timeout')) {
                errorMessage = "Network connection issue. Please check your internet connection and try again.";
            }
            
            return {
                message: errorMessage,
                context: {},
                suggestions: [],
                confidence: 0,
                timestamp: new Date().toISOString()
            };
        }
    }

    buildEnhancedPrompt(userMessage, context) {
        let enhancedPrompt = this.systemPrompt + "\n\n";
        
        // Add context information
        if (context.userRole) {
            enhancedPrompt += `User Role: ${context.userRole}\n`;
        }
        if (context.businessType) {
            enhancedPrompt += `Business Type: ${context.businessType}\n`;
        }
        if (context.inventorySize) {
            enhancedPrompt += `Inventory Size: ${context.inventorySize}\n`;
        }
        if (context.previousActions) {
            enhancedPrompt += `Recent Actions: ${context.previousActions.join(', ')}\n`;
        }

        enhancedPrompt += `\nUser Message: ${userMessage}\n\nPlease provide a comprehensive, actionable response.`;

        return enhancedPrompt;
    }

    extractContext(response) {
        const context = {
            topics: [],
            actions: [],
            metrics: [],
            recommendations: []
        };

        // Extract topics mentioned
        const topicKeywords = ['inventory', 'product', 'stock', 'category', 'supplier', 'order', 'sales', 'analytics'];
        context.topics = topicKeywords.filter(keyword => 
            response.toLowerCase().includes(keyword)
        );

        // Extract potential actions
        const actionKeywords = ['add', 'update', 'delete', 'check', 'monitor', 'optimize', 'analyze', 'report'];
        context.actions = actionKeywords.filter(keyword => 
            response.toLowerCase().includes(keyword)
        );

        // Extract metrics mentioned
        const metricPattern = /(\d+(?:\.\d+)?%?)/g;
        context.metrics = response.match(metricPattern) || [];

        // Extract recommendations
        const recommendationKeywords = ['recommend', 'suggest', 'should', 'consider', 'try', 'implement'];
        context.recommendations = recommendationKeywords.filter(keyword => 
            response.toLowerCase().includes(keyword)
        );

        return context;
    }

    generateSuggestions(userMessage, response) {
        const suggestions = [];
        const message = userMessage.toLowerCase();

        // Inventory management suggestions
        if (message.includes('stock') || message.includes('inventory')) {
            suggestions.push('View stock levels', 'Set up low stock alerts', 'Generate inventory report');
        }

        // Product suggestions
        if (message.includes('product') || message.includes('item')) {
            suggestions.push('Add new product', 'Update product details', 'View product analytics');
        }

        // Category suggestions
        if (message.includes('category') || message.includes('organize')) {
            suggestions.push('Manage categories', 'Create subcategories', 'Organize products');
        }

        // Analytics suggestions
        if (message.includes('report') || message.includes('analytics') || message.includes('data')) {
            suggestions.push('View sales analytics', 'Generate reports', 'Export data');
        }

        // Default suggestions
        if (suggestions.length === 0) {
            suggestions.push('Check inventory status', 'View recent activities', 'Generate reports');
        }

        return suggestions;
    }

    calculateConfidence(response) {
        let confidence = 0.5; // Base confidence

        // Increase confidence based on response quality indicators
        if (response.length > 100) confidence += 0.1;
        if (response.includes('recommend') || response.includes('suggest')) confidence += 0.1;
        if (response.includes('step') || response.includes('process')) confidence += 0.1;
        if (response.includes('example') || response.includes('instance')) confidence += 0.1;
        if (response.includes('metric') || response.includes('data')) confidence += 0.1;

        // Decrease confidence for generic responses
        if (response.includes('I apologize') || response.includes('I\'m sorry')) confidence -= 0.2;
        if (response.length < 50) confidence -= 0.2;

        return Math.max(0, Math.min(1, confidence));
    }

    async analyzeInventoryData(data) {
        try {
            const prompt = `Analyze this inventory data and provide insights:
            
            Total Products: ${data.totalProducts || 0}
            Active Products: ${data.activeProducts || 0}
            Low Stock Items: ${data.lowStock || 0}
            Total Value: $${data.totalValue || 0}
            
            Please provide:
            1. Key insights about inventory health
            2. Recommendations for optimization
            3. Potential risks and mitigation strategies
            4. Actionable next steps`;

            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Inventory Analysis Error:', error);
            return "Unable to analyze inventory data at this time.";
        }
    }

    async generateReport(type, data) {
        try {
            const prompts = {
                'inventory': `Generate a comprehensive inventory report based on this data: ${JSON.stringify(data)}`,
                'sales': `Create a sales analysis report for this data: ${JSON.stringify(data)}`,
                'performance': `Analyze performance metrics: ${JSON.stringify(data)}`,
                'forecast': `Provide demand forecasting based on: ${JSON.stringify(data)}`
            };

            const prompt = prompts[type] || prompts['inventory'];
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Report Generation Error:', error);
            return "Unable to generate report at this time.";
        }
    }

    clearUserHistory(userId) {
        this.conversationHistory.delete(userId);
    }

    getConversationStats(userId) {
        const history = this.conversationHistory.get(userId) || [];
        return {
            messageCount: history.length,
            lastInteraction: history.length > 0 ? new Date().toISOString() : null,
            topics: this.extractTopicsFromHistory(history)
        };
    }

    extractTopicsFromHistory(history) {
        const topics = new Set();
        history.forEach(msg => {
            if (msg.role === 'user') {
                const text = msg.parts[0].text.toLowerCase();
                if (text.includes('inventory')) topics.add('inventory');
                if (text.includes('product')) topics.add('product');
                if (text.includes('stock')) topics.add('stock');
                if (text.includes('report')) topics.add('reporting');
                if (text.includes('analytics')) topics.add('analytics');
            }
        });
        return Array.from(topics);
    }
}

// Create singleton instance
const geminiAI = new AdvancedGeminiAI();

export default geminiAI; 