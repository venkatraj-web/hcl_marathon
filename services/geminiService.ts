import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDailyHealthTip = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a short, motivating, one-sentence health tip of the day related to hydration, sleep, or movement.",
    });
    return response.text || "Stay hydrated and keep moving!";
  } catch (error) {
    console.error("Failed to fetch health tip", error);
    return "Drink water and take a walk today!";
  }
};

export const getHealthArticles = async (): Promise<{title: string, summary: string}[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate 3 fictional but realistic health news headlines and short summaries in JSON format. 
      Use this schema: Array of objects with 'title' and 'summary'.`,
      config: {
        responseMimeType: 'application/json'
      }
    });
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to fetch articles", error);
    return [
      { title: "Seasonal Flu Prevention", summary: "Learn about steps you can take to prevent the seasonal flu." },
      { title: "Mental Health Awareness", summary: "Explore resources and support options for maintaining good mental health." },
      { title: "Nutrition for Energy", summary: "Discover foods that boost your energy levels naturally." }
    ];
  }
};

export const getArticleContent = async (title: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a helpful, informative 3-paragraph health article about "${title}". 
      Format the output with HTML tags like <p> and <h3> for subtitles, but do not include the main <h1> title.`,
    });
    return response.text || "<p>Content is currently unavailable. Please check back later.</p>";
  } catch (error) {
    return "<p>We are unable to load this article at the moment. Please try again later.</p>";
  }
};