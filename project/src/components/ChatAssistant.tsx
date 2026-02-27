import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Mic, MicOff } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

export const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI Health Assistant. I can help you with health queries, find nearby healthcare facilities, understand symptoms, and guide you to appropriate care. How can I assist you today?',
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognition = useRef<any>(null);

  useEffect(() => {
    // Initialize speech recognition if available
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = false;
      recognition.current.interimResults = false;
      recognition.current.lang = 'en-US';

      recognition.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      recognition.current.onerror = () => {
        setIsListening(false);
      };

      recognition.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const lowerMessage = userMessage.toLowerCase();
    
    // Health-related responses
    if (lowerMessage.includes('fever') || lowerMessage.includes('temperature')) {
      return 'For fever management: Rest, stay hydrated, and consider paracetamol for comfort. If fever persists above 102°F (39°C) for more than 3 days, consult a healthcare provider. Would you like me to find nearby healthcare centers?';
    }
    
    if (lowerMessage.includes('headache') || lowerMessage.includes('head pain')) {
      return 'Headaches can have various causes. Try resting in a quiet, dark room, staying hydrated, and gentle neck stretches. If headaches are severe, frequent, or accompanied by other symptoms like vision changes, please consult a doctor immediately.';
    }
    
    if (lowerMessage.includes('cough') || lowerMessage.includes('cold')) {
      return 'For cough and cold symptoms: Stay hydrated, get plenty of rest, try warm salt water gargles, and consider honey for throat soothing. If symptoms persist beyond 10 days or worsen, please visit a healthcare center.';
    }
    
    if (lowerMessage.includes('stomach') || lowerMessage.includes('digestive') || lowerMessage.includes('nausea')) {
      return 'For digestive issues: Stick to bland foods (rice, bananas, toast), stay hydrated with small sips of water, avoid dairy and spicy foods. If symptoms persist or you have severe pain, dehydration signs, please seek medical care.';
    }
    
    if (lowerMessage.includes('vaccine') || lowerMessage.includes('vaccination')) {
      return 'Vaccinations are crucial for preventive healthcare. I can help you find vaccination schedules, nearby vaccination centers, and answer questions about specific vaccines. Would you like me to show you available vaccinations in your area?';
    }
    
    if (lowerMessage.includes('hospital') || lowerMessage.includes('doctor') || lowerMessage.includes('clinic')) {
      return 'I can help you find nearby healthcare facilities including hospitals, clinics, and primary health centers. Would you like me to show you a list of nearby healthcare centers with their contact information and directions?';
    }
    
    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
      return '🚨 For medical emergencies, please call 108 (National Ambulance Service) immediately. For urgent but non-emergency care, I can help you find nearby 24/7 healthcare facilities. Is this a medical emergency requiring immediate attention?';
    }
    
    if (lowerMessage.includes('diabetes') || lowerMessage.includes('blood sugar')) {
      return 'For diabetes management: Monitor blood sugar regularly, follow prescribed medication schedule, maintain a balanced diet, exercise regularly, and keep regular check-ups. Would you like information about diabetes-friendly diet tips or nearby endocrinologists?';
    }
    
    if (lowerMessage.includes('blood pressure') || lowerMessage.includes('hypertension')) {
      return 'For blood pressure management: Reduce salt intake, exercise regularly, manage stress, limit alcohol, maintain healthy weight, and take medications as prescribed. Regular monitoring is important. Do you need help finding BP monitoring centers?';
    }
    
    if (lowerMessage.includes('mental health') || lowerMessage.includes('stress') || lowerMessage.includes('anxiety') || lowerMessage.includes('depression')) {
      return 'Mental health is equally important as physical health. Consider stress management techniques like deep breathing, meditation, regular exercise, and talking to someone you trust. If you\'re experiencing persistent mental health challenges, please reach out to a counselor or mental health professional.';
    }
    
    if (lowerMessage.includes('child') || lowerMessage.includes('baby') || lowerMessage.includes('pediatric')) {
      return 'For child healthcare: Ensure regular check-ups, follow vaccination schedules, maintain proper nutrition, and monitor growth milestones. If you have concerns about your child\'s health, consult a pediatrician. Would you like me to find pediatric healthcare centers near you?';
    }
    
    if (lowerMessage.includes('pregnancy') || lowerMessage.includes('maternal')) {
      return 'For maternal health: Regular prenatal check-ups, proper nutrition, folic acid supplements, avoiding harmful substances, and monitoring for warning signs are essential. Please consult with a gynecologist or visit an ANM for proper prenatal care.';
    }
    
    // General health tips
    if (lowerMessage.includes('health tips') || lowerMessage.includes('healthy lifestyle')) {
      return 'Key health tips: Eat a balanced diet rich in fruits and vegetables, exercise regularly (30 minutes daily), get adequate sleep (7-8 hours), stay hydrated, avoid smoking and excessive alcohol, manage stress, and get regular health check-ups.';
    }
    
    // Default responses for common greetings and general queries
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! I\'m here to help with your health questions. You can ask me about symptoms, find healthcare facilities, get health tips, or schedule appointments. What would you like to know?';
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return 'I can help you with:\n• Symptom analysis and basic health guidance\n• Finding nearby healthcare facilities\n• Vaccination information and scheduling\n• Health tips and lifestyle advice\n• Emergency contact information\n• Lab test booking\n• Health record management\n\nWhat specific help do you need?';
    }
    
    if (lowerMessage.includes('thank')) {
      return 'You\'re welcome! I\'m glad I could help. Remember, while I can provide general health information, always consult with healthcare professionals for proper medical advice. Is there anything else you\'d like to know?';
    }
    
    // Default response for unrecognized queries
    return 'I understand you\'re asking about health-related matters. While I can provide general health information, I recommend consulting with a qualified healthcare professional for personalized medical advice. Can you be more specific about your health concern? I can also help you find nearby healthcare facilities or schedule appointments.';
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await generateResponse(inputText);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'I apologize, but I\'m having trouble processing your request right now. Please try again or contact your local healthcare provider if you need immediate assistance.',
        sender: 'assistant',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const startListening = () => {
    if (recognition.current && !isListening) {
      setIsListening(true);
      recognition.current.start();
    }
  };

  const stopListening = () => {
    if (recognition.current && isListening) {
      recognition.current.stop();
      setIsListening(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-teal-500 text-white p-4 rounded-full shadow-lg hover:bg-teal-600 transition-all duration-300 hover:scale-110 z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-96 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col z-50">
          {/* Header */}
          <div className="bg-teal-500 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5" />
              <span className="font-medium">AI Health Assistant</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-2 ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div
                  className={`p-2 rounded-full ${
                    message.sender === 'user' ? 'bg-teal-500' : 'bg-gray-300'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <User className="h-4 w-4 text-white" />
                  ) : (
                    <Bot className="h-4 w-4 text-gray-600" />
                  )}
                </div>
                <div
                  className={`max-w-xs p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-teal-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start space-x-2">
                <div className="p-2 rounded-full bg-gray-300">
                  <Bot className="h-4 w-4 text-gray-600" />
                </div>
                <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your health question..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>
              
              {/* Voice Input Button */}
              {recognition.current && (
                <button
                  onClick={isListening ? stopListening : startListening}
                  className={`p-2 rounded-lg transition-colors ${
                    isListening 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>
              )}
              
              <button
                onClick={sendMessage}
                disabled={!inputText.trim() || isTyping}
                className="bg-teal-500 text-white p-2 rounded-lg hover:bg-teal-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};