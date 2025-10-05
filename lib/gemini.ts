
//const client = new GoogleGenAI({vertexai: false, apiKey: process.env.GEMINI_API_KEY});

export async function generateText(prompt: string, session_id?: string, user_id?: string): Promise<string> {
  try {
    const response = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: prompt,
        session_id: session_id || "default-session",
        user_id: user_id || "guest-user",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Backend error:", data);
      return data.error || "Erreur lors de la communication avec le serveur.";
    }

    return data.message ?? "Erreur : pas de réponse du serveur.";
  } catch (error) {
    console.error("Connection error:", error);
    return "Impossible de contacter le serveur.";
  }
}
