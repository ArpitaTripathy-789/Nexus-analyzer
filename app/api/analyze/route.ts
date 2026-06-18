import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { userInput } = await req.json();
    
    // We use the GROQ key here. 
    // Make sure your .env.local has: GROQ_API_KEY=gsk_...
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error("API Key is missing!");
      return NextResponse.json({ error: "API Key Missing" }, { status: 500 });
    }

    const prompt = `
      Product: "${userInput}"
      Act as a business consultant. Return a JSON object for competitor analysis.
      For each competitor and lead, include a 'source' field with a URL or a note on where the data was found.
      Analyze exactly 5 competitors.
      
      Structure:
      {
        "competitors": [
           { "name": "...", "pricing": "$...", "strengths": [], "weaknesses": [] }
        ],
        "comparisonMatrix": [
           { "feature": "AI Search" }, { "feature": "Mobile App" }, { "feature": "Cloud Sync" }, { "feature": "API Access" }, { "feature": "Offline Mode" }
        ],
        "leads": [
           { "companyName": "...", "contactPerson": "...", "jobTitle": "...", "email": "...", "linkedin": "..." }
        ],
        "recommendations": {
           "topFeatures": ["...", "..."],
           "marketOpportunities": ["...", "..."]
        }
      }
      Return ONLY valid JSON.
    `;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "You are a business analyst that only outputs JSON." },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      }),
    });

    const result = await response.json();
    
    // Check if Groq returned an error
    if (result.error) {
      console.error("Groq API Error:", result.error);
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }

    const data = JSON.parse(result.choices[0].message.content);
    return NextResponse.json(data);

  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}