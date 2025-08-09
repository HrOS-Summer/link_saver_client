export async function fetchGeminiSummary(content) {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 
  if (!API_KEY) {
    throw new Error("VITE_GEMINI_API_KEY is not set.");
  }
  
  // Use the correct model name for Gemini 2.0 Flash-Lite
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${API_KEY}`;
  
  const payload = {
    contents: [
      {
        parts: [
          {
            text: `Summarize the following content:\n\n${content}`
          }
        ]
      }
    ]
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Gemini API error: ${JSON.stringify(errorData.error)}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "No summary found from Gemini";
}