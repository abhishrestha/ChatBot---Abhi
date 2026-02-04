export type MessageRole = 'user' | 'bot';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
}

export interface QuickReply {
  id: string;
  label: string;
  value: string;
}

export interface BotResponse {
  message: string;
  quickReplies?: QuickReply[];
  metadata?: Record<string, any>;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  isOpen: boolean;
  userInfo?: {
    name?: string;
    email?: string;
    topic?: string;
  };
}
