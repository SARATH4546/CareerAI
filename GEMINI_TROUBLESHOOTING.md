# Gemini API Troubleshooting

## Issue Identified
All Gemini models return **404 Not Found** error:
- `gemini-pro` - 404
- `gemini-1.5-flash` - 404  
- `gemini-1.5-pro` - 404

## Root Cause
The API key has one of the following issues:
1. **Regional Restrictions** - Gemini API may not be available in your country/region
2. **Billing Not Enabled** - Some models require billing to be enabled in Google Cloud
3. **API Key Permissions** - The key may not have access to Gemini models

## Solutions

### Option 1: Generate New API Key (Recommended)
1. Visit https://aistudio.google.com/apikey
2. Create a **new** API key
3. Ensure you're logged in with a Google account from a supported region
4. Copy the new key and update `backend/.env`:
   ```
   GEMINI_API_KEY=your_new_key_here
   ```

### Option 2: Enable Billing (If Required)
1. Go to https://console.cloud.google.com/
2. Select your project
3. Enable billing for the project
4. Retry with the same API key

### Option 3: Use Vertex AI (Alternative)
If Google AI Studio API doesn't work, use Vertex AI instead:
1. Set up Google Cloud Project with Vertex AI enabled
2. Use `@google-cloud/vertexai` instead of `@google/generative-ai`
3. Requires service account credentials

### Option 4: Mock AI Response (Temporary Workaround)
For development/testing without Gemini API:
```typescript
// In ai.service.ts - generateCareerAdvice()
return {
    analysis: "Based on your profile, here are personalized recommendations.",
    recommendations: [
        {
            career: "Software Engineering",
            description: "Excellent fit based on your interest in technology and problem-solving",
            exams: ["JEE Main", "BITSAT"],
            colleges: ["IIT Bombay", "BITS Pilani"],
            matchScore: 92
        },
        {
            career: "Data Science",
            description: "Strong match with your analytical skills",
            exams: ["JEE Advanced", "GATE"],
            colleges: ["IIT Delhi", "IIIT Hyderabad"],
            matchScore: 88
        }
    ]
};
```

## Testing
After updating the API key, test with:
```bash
cd backend
node test-flash.js
```

If you see "✅ SUCCESS", the fix worked!

## Current Status
- ❌ Gemini API integration blocked by API key restrictions
- ✅ All other features working (Auth, Profile, PDF, UI)
- ✅ Ready for deployment (except AI)

## Recommendation
**Try Option 1 first** - Generate a fresh API key from a different Google account or region.
