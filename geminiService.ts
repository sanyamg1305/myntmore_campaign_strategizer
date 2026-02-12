
import { GoogleGenAI, Type } from "@google/genai";
import { CampaignConfig, CampaignOutput } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const CAMPAIGN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    strategySummary: { type: Type.STRING, description: "A 2-4 line explanation of the strategy." },
    appliedConstraintsSummary: { type: Type.STRING, description: "A 1-line summary of any team notes/constraints applied." },
    connectionNote: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        versions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { content: { type: Type.STRING } },
            required: ["content"]
          }
        }
      },
      required: ["title", "versions"]
    },
    followUps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          versions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { content: { type: Type.STRING } },
              required: ["content"]
            }
          }
        },
        required: ["title", "subtitle", "versions"]
      }
    }
  },
  required: ["strategySummary", "connectionNote", "followUps"]
};

export const generateCampaign = async (config: CampaignConfig, customInstruction?: string): Promise<CampaignOutput> => {
  const prompt = `
    Generate a complete, high-impact LinkedIn messaging sequence for Myntmore Campaign Strategizer.
    
    CLIENT DETAILS:
    - Name: ${config.clientName}
    - Company: ${config.companyName}
    - Product: ${config.productOutcome}
    - Target Industry: ${config.targetIndustry}
    - Primary Problem Solved: ${config.primaryProblem}
    - Narrative Angles: ${config.narrativeAngles.join(", ")}
    - Tone: ${config.tone}

    ICP DETAILS:
    - Job Title: ${config.icpJobTitle}
    - Industry: ${config.icpIndustry}
    - Pain Points: ${config.painPoints.join(", ")}

    CAMPAIGN STRUCTURE:
    - Follow-up Count: ${config.followUpCount}
    - Offer: ${config.offerType} ${config.toolDetails ? `(${config.toolDetails.name}: ${config.toolDetails.description})` : ""}
    - CTA: ${config.ctaStyle}

    INITIAL STRATEGIC NOTES (OPTIONAL BUT HARD CONSTRAINTS IF PROVIDED):
    ${config.initialStrategicNotes || "No specific initial notes provided. Use default psychological strategy."}

    GLOBAL BANNED WORD RULE (STRICT):
    - The word "help" is ABSOLUTELY BANNED in all its forms: help, helping, helped, helpful.
    - DO NOT USE THESE WORDS ANYWHERE. Not in the summary, not in the messages.
    - Alternatives: support, guide, assist, work with, partner with, build with, improve, strengthen, clarify, empower. 

    SEQUENCING ROLES:
    1. CONNECTION NOTE: Spark curiosity. Relevance focus. MUST BE UNDER 300 characters.
    2. FOLLOW UP 1 (Day 2-3): Light validation or contextual observation. 
    3. FOLLOW UP 2 (Day 4-5): Pattern insight or hidden problem highlight. 
    4. FOLLOW UP 3 (Day 6-7, if applicable): Present the specific offer (${config.offerType}).

    MANDATORY FOLLOW-UP CONSTRAINTS:
    - EVERY follow-up (1, 2, and 3) MUST end with a clear, natural CTA that aligns with "${config.ctaStyle}".
    - EVERY follow-up message MUST BE A MINIMUM OF 450 CHARACTERS. Provide substance, depth, and context. No fluff.
    - Provide 3 DISTINCT versions for EVERY stage (V1, V2, V3). Each must have a unique rhythm and structure.

    STRICT WRITING RULES:
    1. Human, 1:1 feel. No robotic "Just following up" or "Bumping this".
    2. No em dashes, no corporate buzzwords, no hype. No aggressive selling.
    3. Placeholders allowed: {firstname}, {lastname}, {company}.
    4. Each version must feel like it was typed individually by a human, not a template.
    5. No follow-up should end without an engagement prompt.
    6. Tone selection MUST influence depth of explanation and emotional vs logical framing.

    ${customInstruction ? `
    TEAM REVISION NOTES (HARD CONSTRAINTS):
    ${customInstruction}
    - TREAT THESE AS ABSOLUTE RULES for this specific iteration.
    - Maintain all structural rules (450+ chars, CTAs, 3 versions) while implementing these refinements.
    ` : ""}

    OUTPUT:
    Provide 3 versions for Connection Note and exactly ${config.followUpCount} Follow Ups.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: CAMPAIGN_SCHEMA,
    },
  });

  const output = JSON.parse(response.text.trim()) as CampaignOutput;

  // Final verification of banned words (Internal safety check)
  const bannedWords = ["help", "helping", "helped", "helpful"];
  const checkAndFix = (text: string) => {
    let fixed = text;
    bannedWords.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        fixed = fixed.replace(regex, (match) => {
            const lowMatch = match.toLowerCase();
            if (lowMatch === 'helpful') return 'valuable';
            if (lowMatch === 'helping') return 'assisting';
            if (lowMatch === 'helped') return 'supported';
            return 'support';
        });
    });
    return fixed;
  };

  output.strategySummary = checkAndFix(output.strategySummary);
  output.connectionNote.versions = output.connectionNote.versions.map(v => ({ content: checkAndFix(v.content) }));
  output.followUps = output.followUps.map(fu => ({
    ...fu,
    versions: fu.versions.map(v => ({ content: checkAndFix(v.content) }))
  }));

  return output;
};
