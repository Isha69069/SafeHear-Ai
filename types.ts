
export enum Screen {
  Splash,
  Intro,
  Auth,
  About,
  Permissions,
  Dashboard,
  Games,
  Chatbot,
  Settings,
  History,
  Feedback,
  Exit
}

export interface Alert {
  id: string;
  type: 'Horn' | 'Siren';
  timestamp: Date;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}
