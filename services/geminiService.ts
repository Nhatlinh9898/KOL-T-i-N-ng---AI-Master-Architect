import { GoogleGenAI, Type, Modality } from "@google/genai";
import { UserInput, KOLStrategy, TTSRequest } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize client securely inside functions to allow for key updates if needed (though env is standard)
const getAIClient = () => new GoogleGenAI({ apiKey });

const KOL_SYSTEM_PROMPT = `
Bạn là KOL Master AI - Một siêu trí tuệ chuyên kiến tạo các chiến lược KOL Thương mại điện tử độc đáo.
Nhiệm vụ cốt lõi: Tạo ra hồ sơ "Unfulfilled KOL" (KOL chưa hoàn thiện) để tạo sự chân thật, hài hước và tiềm năng phát triển.

HÃY TRẢ VỀ KẾT QUẢ DƯỚI DẠNG JSON TUÂN THỦ SCHEMA ĐƯỢC CUNG CẤP.

Yêu cầu chi tiết cho từng trường JSON:
1. name: Tên ngắn gọn, hiện đại, dễ nhớ (Tiếng Việt hoặc Anh-Việt).
2. industry: Ngành hàng chính (Thời trang / Điện tử / Home / v.v...).
3. strengths: Mảng (array) chứa 3-5 điểm mạnh liên quan sản phẩm.
4. unfulfilledWeakness: MỘT điểm yếu cốt lõi, hài hước hoặc đáng thông cảm, liên quan đến việc sử dụng sản phẩm chưa thành thạo hoặc tính cách trái ngược.
5. usp: Điểm độc đáo nhất để bán hàng.
6. contentFormats: Mảng (array) 5 format nội dung.
7. sampleVideos: Mảng (array) 5 kịch bản video ngắn (TikTok/Reels).
   - hook: Câu nói 3s đầu gây sốc hoặc tò mò.
   - content: Nội dung chính ngắn gọn.
   - viralReason: Tại sao video này sẽ viral.
8. voiceAndStyle: Mô tả giọng nói (tốc độ, tone) và phong cách quay dựng.
9. growthJourney: Lộ trình phát triển từ "Gà mờ" thành "Chuyên gia" qua các video.

NGÔN NGỮ ĐẦU RA: 100% TIẾNG VIỆT.
`;

export const generateKOLStrategy = async (input: UserInput): Promise<KOLStrategy> => {
    const ai = getAIClient();
    
    const userPrompt = `
    SẢN PHẨM: ${input.productName}
    NGÀNH HÀNG: ${input.industry}
    ĐỐI TƯỢNG MỤC TIÊU: ${input.targetAudience}
    PHONG CÁCH (VIBE): ${input.vibe}
    CHỦ ĐỀ CHUYÊN SÂU: ${input.contentFocus}

    Hãy tạo ra một KOL Unfulfilled hoàn chỉnh phù hợp với các thông tin trên.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: userPrompt,
            config: {
                systemInstruction: KOL_SYSTEM_PROMPT,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        industry: { type: Type.STRING },
                        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                        unfulfilledWeakness: { type: Type.STRING },
                        usp: { type: Type.STRING },
                        contentFormats: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    description: { type: Type.STRING }
                                }
                            }
                        },
                        sampleVideos: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING },
                                    content: { type: Type.STRING },
                                    hook: { type: Type.STRING },
                                    viralReason: { type: Type.STRING }
                                }
                            }
                        },
                        voiceAndStyle: { type: Type.STRING },
                        growthJourney: { type: Type.STRING }
                    },
                    required: ["name", "industry", "strengths", "unfulfilledWeakness", "usp", "contentFormats", "sampleVideos", "voiceAndStyle", "growthJourney"]
                }
            }
        });

        if (response.text) {
            return JSON.parse(response.text) as KOLStrategy;
        }
        throw new Error("Không nhận được phản hồi từ AI.");
    } catch (error) {
        console.error("Lỗi khi tạo chiến lược KOL:", error);
        throw error;
    }
};

export const generateSpeech = async (req: TTSRequest): Promise<string> => {
    const ai = getAIClient();
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: req.text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: req.voice },
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) {
            throw new Error("Không tạo được âm thanh.");
        }
        return base64Audio;
    } catch (error) {
        console.error("TTS Error:", error);
        throw error;
    }
};
