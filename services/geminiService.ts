
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Transaction, SmartInsight } from "../types";

export const getFinancialInsights = async (transactions: Transaction[], totals: any): Promise<SmartInsight[]> => {
  // Initialize right before call to ensure up-to-date environment variables
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const transactionSummary = transactions.slice(-30).map(t => `${t.date}: ${t.description} (₹${t.amount} ${t.type})`).join('\n');
  
  const prompt = `As the "Vaultify Platinum Strategist", perform a comprehensive fiscal audit.
  
  CURRENT PORTFOLIO METRICS:
  - Liquidity (Balance): ₹${totals.balance}
  - Monthly Inflow: ₹${totals.income}
  - Monthly Burn Rate: ₹${totals.expense}

  TRANSACTION LEDGER (RECENT):
  ${transactionSummary}
  
  Generate exactly 3 high-impact, professional insights. Focus on wealth preservation, investment opportunity, and expense optimization.
  Output MUST be a valid JSON array of objects with keys: "title", "description", "type" ('tip', 'warning', 'achievement'), and "actionable" (specific next step).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Professional headline of the insight." },
              description: { type: Type.STRING, description: "Deep analysis of the financial pattern." },
              type: { type: Type.STRING, enum: ['tip', 'warning', 'achievement'] },
              actionable: { type: Type.STRING, description: "Specific command to improve finances." },
            },
            required: ["title", "description", "type", "actionable"],
          }
        }
      }
    });

    const text = response.text;
    return JSON.parse(text || "[]");
  } catch (error) {
    console.error("Vaultify AI Audit Failure:", error);
    return [{
      title: "Strategic Link Standby",
      description: "Our high-performance reasoning engine is currently synchronizing with your ledger. Detailed audits will resume shortly.",
      type: "warning",
      actionable: "Refresh dashboard in 60 seconds."
    }];
  }
};

export const chatWithAssistantStream = async (
  message: string, 
  history: { role: 'user' | 'model', text: string }[], 
  transactions: Transaction[],
  totals: any
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const transactionSummary = transactions.slice(-25).map(t => `${t.date}: ${t.description} (₹${t.amount} ${t.type})`).join('\n');
  
  const systemInstruction = `You are "Vaultify Elite AI", a premier financial strategist for high-net-worth individuals. 
  Your tone is sophisticated, authoritative, yet approachable. 
  
  USER FINANCIAL CONTEXT:
  - Net Worth (Tracking): ₹${totals.balance}
  - Cash Flow: +₹${totals.income} / -₹${totals.expense}
  
  DATA LEDGER:
  ${transactionSummary}

  GUIDELINES:
  1. Use terminology like "capital allocation," "fiscal velocity," and "portfolio health."
  2. If the user asks general questions, relate it back to their specific spending data if possible.
  3. Never give specific legal advice, but provide strong strategic directions.
  4. Keep responses elegant and concise.`;

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      })),
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return await chat.sendMessageStream({ message });
  } catch (error) {
    console.error("Vaultify Chat Terminal Error:", error);
    throw error;
  }
};
