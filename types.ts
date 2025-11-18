
export interface SignupData {
  name: string;
  email: string;
  jobCategory: 'hospitality' | 'legal';
  password?: string; // Not used in API call but part of form
}

export interface JobDetailsData {
  jobPosition: 'frontend' | 'backend';
  language: 'english' | 'spanish';
}

export interface AgentConfig {
  id: string;
  orgId: string;
  name: string;
  voice: {
    model: string;
    voiceId: string;
    provider: string;
    stability: number;
    similarityBoost: number;
  };
  createdAt: string;
  updatedAt: string;
  model: {
    model: string;
    messages: {
      role: string;
      content: string;
    }[];
    provider: string;
    temperature: number;
  };
  firstMessage: string;
  voicemailMessage: string;
  endCallFunctionEnabled: boolean;
  endCallMessage: string;
  transcriber: {
    model: string;
    language: string;
    provider: string;
  };
  serverMessages: string[];
  backgroundSound: string;
  backgroundDenoisingEnabled: boolean;
  messagePlan: {
    idleMessages: string[];
  };
  startSpeakingPlan: {
    waitSeconds: number;
    transcriptionEndpointingPlan: {
      onPunctuationSeconds: number;
      onNumberSeconds: number;
    };
  };
  server: {
    url: string;
    timeoutSeconds: number;
  };
  isServerUrlSecretSet: boolean;
}

export interface TranscriptMessage {
  role: 'user' | 'assistant';
  text: string;
  isFinal: boolean;
}


declare global {
  interface Window {
    Vapi: any;
  }
}
