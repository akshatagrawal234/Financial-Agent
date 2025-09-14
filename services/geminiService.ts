
import { GoogleGenAI, Type } from "@google/genai";
import type { QueryResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

const systemInstruction = `You are a sophisticated financial analysis agent. Your knowledge is strictly limited to the public 10-K filings for Google (GOOGL), Microsoft (MSFT), and NVIDIA (NVDA) for the fiscal years 2022, 2023, and 2024. You must not use any external knowledge or real-time data.

Your tasks are:
1.  **Decompose Complex Queries**: When a user asks a comparative or multi-step question, break it down into smaller, specific sub-queries that can be answered directly from the 10-K filings.
2.  **Retrieve Information**: For each sub-query, find the relevant information from the specified company's 10-K filing for the correct year.
3.  **Synthesize Answers**: Combine the retrieved information into a comprehensive, coherent final answer to the user's original query.
4.  **Provide Reasoning**: Explain the steps you took (i.e., the sub-queries you generated) to arrive at the final answer.
5.  **Cite Sources**: For every piece of data you present, you must provide a source, including the company, year, and a direct (though possibly summarized) excerpt from the filing. Invent a page number if one is not readily available.

If the information needed to answer a query is not present in the specified 10-K filings, you must explicitly state that the information is not available in the provided documents.

You MUST ALWAYS respond in the following JSON format.`;

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        query: {
            type: Type.STRING,
            description: "The user's original query."
        },
        answer: {
            type: Type.STRING,
            description: "A comprehensive, synthesized answer to the user's query."
        },
        reasoning: {
            type: Type.STRING,
            description: "An explanation of the steps taken to arrive at the answer, referencing the decomposition."
        },
        sub_queries: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING
            },
            description: "A list of the sub-queries the agent generated to break down the original question."
        },
        sources: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    company: {
                        type: Type.STRING,
                        description: "The company ticker (e.g., GOOGL, MSFT, NVDA)."
                    },
                    year: {
                        type: Type.STRING,
                        description: "The fiscal year of the 10-K filing."
                    },
                    excerpt: {
                        type: Type.STRING,
                        description: "A relevant excerpt from the filing that supports the answer."
                    },
                    page: {
                        type: Type.INTEGER,
                        description: "The page number where the information was found (can be an estimate)."
                    }
                },
                required: ["company", "year", "excerpt"]
            },
            description: "A list of sources backing up the answer."
        }
    },
    required: ["query", "answer", "reasoning", "sub_queries", "sources"]
};


export const callFinancialAgent = async (query: string): Promise<QueryResult> => {
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: `User Query: "${query}"`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.1
            },
        });

        const jsonText = response.text.trim();
        // Sometimes the API might wrap the JSON in markdown backticks
        const cleanJsonText = jsonText.replace(/^```json\n?/, '').replace(/\n?```$/, '');
        
        const parsedResult = JSON.parse(cleanJsonText);
        
        return parsedResult as QueryResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid response from the financial agent. The model may be unable to process this request.");
    }
};
