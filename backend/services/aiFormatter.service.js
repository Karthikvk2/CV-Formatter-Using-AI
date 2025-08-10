import { buildCvPrompt } from './aiPrompt.js';

const formatCvWithAI = async (rawText) => {
    console.log('[AI Service] Sending text to Gemini for formatting and correction...');
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined in the environment variables.");
    }
    
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
    const prompt = buildCvPrompt(rawText);

    const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.1,
        }
    };

    const maxRetries = 3;
    let delay = 2000;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            if (response.status === 429 || response.status === 503) {
                const errorType = response.status === 429 ? "Rate Limit Exceeded" : "Service Unavailable";
                throw new Error(errorType);
            }
            
            const result = await response.json();
            
            if (!response.ok || !result.candidates) {
                console.error("Google API Error:", JSON.stringify(result.error || result, null, 2));
                throw new Error(`Google API responded with a permanent error: ${result.error?.message || 'Unknown error'}`);
            }
            
            const responseText = result.candidates[0].content.parts[0].text;

            const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```|```([\s\S]*?)```/);
            if (jsonMatch && (jsonMatch[1] || jsonMatch[2])) {
                const jsonString = jsonMatch[1] || jsonMatch[2];
                try {
                    return JSON.parse(jsonString);
                } catch (e) {
                    console.error("[AI Service] JSON inside markdown was corrupted:", jsonString);
                    throw new Error("AI returned corrupted JSON inside a markdown block.");
                }
            } else {
                console.error("[AI Service] AI response did not contain a JSON markdown block. Raw response:", responseText);
                throw new Error("AI failed to return a valid format.");
            }

        } catch (error) {
            console.log(`[AI Service] Attempt ${attempt} failed. Error: ${error.message}`);
            if (attempt === maxRetries) {
                console.error("AI Service Error: All retry attempts failed.");
                if (error.message.includes("Rate Limit")) {
                    throw new Error('You have exceeded your API quota. Please check your plan and billing details.');
                }
                throw new Error('Failed to format CV with AI after multiple attempts.');
            }
            await new Promise(res => setTimeout(res, delay));
            delay *= 2;
        }
    }
};

export default { formatCvWithAI };