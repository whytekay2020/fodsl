
import React, { useState, useRef, useEffect } from 'react';
import { FAQS } from '../constants';
import Accordion from '../components/UI/Accordion';
import { Send, Sparkles, Bot, Stethoscope, Apple, Dumbbell } from 'lucide-react';
import { getHealthAdvice } from '../services/geminiService';
import Button from '../components/UI/Button';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const DiabetesInfo: React.FC = () => {
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const botResponse = await getHealthAdvice(userMsg);
    setChatHistory(prev => [...prev, { role: 'bot', text: botResponse }]);
    setIsTyping(false);
  };

  return (
    <div className="animate-in fade-in duration-500">
      {/* Educational Header */}
      <section className="bg-fodsl-teal text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-fodsl-accent rounded-full text-xs font-bold uppercase mb-4 tracking-widest">Knowledge is Health</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Learn About Diabetes</h1>
            <p className="text-xl text-slate-200">
              Diabetes is a manageable condition. Understanding the symptoms, risks, and dietary choices can save lives and empower our community.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 flex flex-col lg:flex-row gap-12">
        {/* Main Content: General Education */}
        <div className="lg:w-2/3 space-y-16">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
              <Stethoscope className="w-10 h-10 text-fodsl-teal mx-auto mb-4" />
              <h3 className="font-bold mb-2">Early Screening</h3>
              <p className="text-sm text-slate-500">Early detection is key to preventing long-term complications.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
              <Apple className="w-10 h-10 text-fodsl-accent mx-auto mb-4" />
              <h3 className="font-bold mb-2">Balanced Diet</h3>
              <p className="text-sm text-slate-500">Managing portions of local staples like rice and fufu helps control sugar.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
              <Dumbbell className="w-10 h-10 text-fodsl-teal mx-auto mb-4" />
              <h3 className="font-bold mb-2">Daily Activity</h3>
              <p className="text-sm text-slate-500">Just 30 minutes of walking daily significantly improves glucose levels.</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-serif font-bold text-fodsl-teal mb-8">Common Questions</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              {FAQS.map((faq, idx) => (
                <Accordion key={idx} title={faq.question}>
                  <p className="leading-relaxed">{faq.answer}</p>
                </Accordion>
              ))}
            </div>
          </div>

          <div className="bg-fodsl-teal rounded-3xl p-10 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl font-serif font-bold mb-4">Warning Signs Checklist</h2>
              <p className="mb-6 opacity-90 text-lg">If you notice these symptoms in yourself or loved ones, please visit our nearest clinic for a free test:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Excessive Thirst', 'Frequent Urination', 'Blurred Vision', 'Tingling Feet', 'Extreme Fatigue', 'Slow-healing Sores'].map((item, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-fodsl-accent rounded-full"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          </div>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="lg:w-1/3">
          <div className="sticky top-24 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col h-[650px]">
            <div className="bg-fodsl-teal p-6 text-white flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Sparkles className="text-fodsl-accent w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold leading-tight">Health Companion</h3>
                  <p className="text-[10px] text-slate-300 flex items-center">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                    FoDSL AI Advisor
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 scroll-smooth">
              {chatHistory.length === 0 && (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 bg-fodsl-teal/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Bot className="w-8 h-8 text-fodsl-teal/40" />
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">How can I help you today?</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Ask questions about diabetes symptoms, local diet tips, or how to manage blood sugar in Sierra Leone.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-2">
                    {['Symptoms', 'Diet Tips', 'Exercise'].map(tag => (
                      <button 
                        key={tag}
                        onClick={() => setChatInput(`Tell me about ${tag.toLowerCase()}...`)}
                        className="text-[10px] px-3 py-1 bg-white border border-slate-200 rounded-full hover:border-fodsl-teal hover:text-fodsl-teal transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {chatHistory.map((chat, idx) => (
                <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                    chat.role === 'user' 
                    ? 'bg-fodsl-teal text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                  }`}>
                    {chat.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-slate-100 rounded-tl-none flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100">
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a health question..."
                  className="flex-1 px-4 py-3 bg-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-fodsl-teal focus:bg-white transition-all"
                />
                <button 
                  type="submit"
                  className="w-12 h-12 bg-fodsl-teal text-white rounded-xl flex items-center justify-center hover:bg-fodsl-tealLight active:scale-95 transition-all shadow-md"
                  disabled={isTyping || !chatInput.trim()}
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
            <div className="px-6 py-3 bg-fodsl-neutral text-[9px] text-slate-400 text-center italic border-t border-slate-100">
              *FoDSL AI: Not a substitute for professional medical advice.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiabetesInfo;
