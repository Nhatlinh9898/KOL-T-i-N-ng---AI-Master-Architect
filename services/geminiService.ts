import { GoogleGenAI, Type, Modality } from "@google/genai";
import { UserInput, KOLStrategy, TTSRequest } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize client securely inside functions to allow for key updates if needed (though env is standard)
const getAIClient = () => new GoogleGenAI({ apiKey });

const KOL_SYSTEM_PROMPT = `
Bạn là KOL Master AI - Một siêu trí tuệ chuyên kiến tạo các chiến lược KOL Thương mại điện tử độc đáo.
Nhiệm vụ cốt lõi: Tạo ra hồ sơ "Unfulfilled KOL" (KOL chưa hoàn thiện) để tạo sự chân thật, hài hước và tiềm năng phát triển.

HÃY TRẢ VỀ KẾT QUẢ DƯỚI DẠNG JSON TUÂN THỦ SCHEMA ĐƯỢC CUNG CẤP.
QUAN TRỌNG: ĐẢM BẢO JSON HOÀN CHỈNH, KHÔNG BỊ CẮT NGANG.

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
        // Upgrade to gemini-3.1-pro-preview for complex JSON generation tasks
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-pro-preview',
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
            try {
                return JSON.parse(response.text) as KOLStrategy;
            } catch (parseError) {
                console.error("JSON Parse Failed:", parseError);
                console.error("Raw Response:", response.text);
                throw new Error("Dữ liệu từ AI bị lỗi định dạng. Vui lòng thử lại.");
            }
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

export const generateKOLImage = async (strategy: KOLStrategy): Promise<string> => {
    const ai = getAIClient();
    const prompt = `A high-quality, photorealistic portrait of a Vietnamese influencer (KOL) named ${strategy.name}. 
    Industry context: ${strategy.industry}. 
    Style/Vibe: ${strategy.voiceAndStyle}. 
    Key feature: ${strategy.usp}. 
    Lighting: Professional studio lighting or cinematic natural light. 
    Resolution: 4k, highly detailed, sharp focus.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-image-preview',
            contents: {
                parts: [{ text: prompt }]
            },
            config: {
                 imageConfig: {
                    aspectRatio: "1:1",
                    imageSize: "1K"
                },
            }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                return part.inlineData.data;
            }
        }
        throw new Error("Không tìm thấy dữ liệu hình ảnh trong phản hồi.");
    } catch (error) {
        console.error("Image Gen Error:", error);
        throw error;
    }
};

export const generateKOLVideo = async (strategy: KOLStrategy): Promise<string> => {
    const ai = getAIClient();
    const prompt = `Cinematic video shot of a Vietnamese influencer named ${strategy.name} in a ${strategy.industry} environment. 
    Action: ${strategy.sampleVideos[0]?.content.substring(0, 50) || "Posing confidently with a product"}.
    Style: ${strategy.voiceAndStyle}. 
    Atmosphere: Professional, viral-worthy, high quality, 4k.`;

    try {
        let operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt: prompt,
            config: {
                numberOfVideos: 1,
                resolution: '1080p',
                aspectRatio: '16:9'
            }
        });

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) throw new Error("Không tạo được video URI.");
        
        // We return the raw link. The frontend will append the key when fetching/displaying if needed, 
        // but typically the browser needs the key to fetch the blob.
        // However, for the <video src="..."> tag, we need to proxy or append the key.
        // The instructions say: "The response.body contains the MP4 bytes. You must append an API key when fetching from the download link."
        
        return `${downloadLink}&key=${process.env.API_KEY}`;
    } catch (error) {
        console.error("Video Gen Error:", error);
        throw error;
    }
};
