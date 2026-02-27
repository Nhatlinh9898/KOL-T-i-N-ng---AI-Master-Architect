export interface VideoSample {
    title: string;
    content: string;
    hook: string;
    viralReason: string;
}

export interface ContentFormat {
    name: string;
    description: string;
}

export interface KOLStrategy {
    name: string;
    industry: string;
    strengths: string[];
    unfulfilledWeakness: string;
    usp: string;
    contentFormats: ContentFormat[];
    sampleVideos: VideoSample[];
    voiceAndStyle: string;
    growthJourney: string;
}

export interface UserInput {
    productName: string;
    industry: string;
    targetAudience: string;
    vibe: string;
    contentFocus: string;
    sourcingMode: 'manual' | 'auto';
}

export enum TTSVoice {
    MALE = 'Fenrir',
    FEMALE = 'Kore'
}

export interface TTSRequest {
    text: string;
    voice: TTSVoice;
}