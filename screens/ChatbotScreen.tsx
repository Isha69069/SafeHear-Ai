import React, { useState, useRef, useEffect } from 'react';
import { Screen, ChatMessage } from '../types';
import BottomNav from '../components/BottomNav';

interface ChatbotScreenProps {
  setScreen: (screen: Screen) => void;
}

const initialMessages: ChatMessage[] = [
    { id: '1', text: "Hey Ishika 👋! Want me to tell you about today’s safety tips?", sender: 'ai' }
];

const ChatbotScreen: React.FC<ChatbotScreenProps> = ({ setScreen }) => {
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (input.trim() === '') return;
        
        const userMessage: ChatMessage = { id: Date.now().toString(), text: input, sender: 'user' };
        
        // Placeholder AI response
        const aiResponse: ChatMessage = { id: (Date.now() + 1).toString(), text: "That's a great question! While I'm still learning, remember to always be aware of your surroundings.", sender: 'ai'};

        setMessages([...messages, userMessage]);
        setTimeout(() => {
          setMessages(prev => [...prev, aiResponse]);
        }, 500);

        setInput('');
    };

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-cyan-200 to-blue-300">
        <header className="p-6 text-center shadow-sm bg-white/20">
            <h2 className="text-2xl font-bold text-gray-800">AI Assistant 🤖</h2>
        </header>

        <main className="flex-grow p-4 space-y-4 overflow-y-auto">
            {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] p-3 rounded-2xl shadow-sm ${msg.sender === 'user' ? 'bg-pink-400 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                        {msg.text}
                    </div>
                </div>
            ))}
            <div ref={messagesEndRef} />
        </main>
        
        <footer className="p-4 bg-white/50 backdrop-blur-md">
            <div className="flex items-center space-x-2">
                <input 
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask me anything..."
                    className="flex-grow px-4 py-3 rounded-2xl border-none outline-none focus:ring-2 focus:ring-pink-400"
                />
                <button onClick={handleSend} className="w-12 h-12 bg-pink-500 rounded-full text-white text-2xl font-bold flex items-center justify-center transform hover:scale-110 transition-transform">
                    ↑
                </button>
            </div>
        </footer>
      <BottomNav activeScreen={Screen.Chatbot} setScreen={setScreen} />
    </div>
  );
};

export default ChatbotScreen;
