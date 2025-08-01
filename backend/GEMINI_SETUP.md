# Gemini AI Integration Setup

## Prerequisites

1. **Google AI Studio Account**: Sign up at https://makersuite.google.com/app/apikey
2. **Get API Key**: Create a new API key in Google AI Studio

## Environment Variables

Add the following to your `.env` file:

```env
# MongoDB Connection
DB_URL=mongodb://localhost:27017/inventory_management

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Server Port
PORT=5050

# Google Gemini AI API Key
GEMINI_API_KEY=your_gemini_api_key_here
```

## Installation

1. Install the Google AI SDK:
```bash
npm install @google/generative-ai
```

2. Get your Gemini API key:
   - Go to https://makersuite.google.com/app/apikey
   - Create a new API key
   - Copy the key and add it to your `.env` file

## Features

The enhanced chatbot now includes:

- 🤖 **AI-Powered Responses**: Uses Google Gemini for intelligent responses
- 📊 **Real-time Data**: Accesses live inventory data
- 🎯 **Accurate Counts**: Provides exact subcategory counts per category
- 💬 **Natural Language**: Understands complex queries
- 📈 **Context Awareness**: Knows your inventory structure
- 🔄 **Dynamic Updates**: Always uses current data

## Example Queries

The AI can now handle complex questions like:

- "What's the count of each subcategory under category section?"
- "Show me subcategory distribution across categories"
- "Which category has the most subcategories?"
- "Give me a breakdown of subcategories by category"
- "What's the total inventory value?"
- "Show me products with low stock"

## Troubleshooting

If you get API errors:
1. Check your API key is correct
2. Ensure you have sufficient quota
3. Verify the API key is enabled for Gemini Pro 