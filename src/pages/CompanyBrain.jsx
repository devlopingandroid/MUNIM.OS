import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, FileText, Bot, User, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function CompanyBrain() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Munim.ai Brain. Ask me about Leaves, WFH, or Bonus policies.",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // 1. Show User Message
    const userMsg = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    
    const query = input;
    setInput('');
    setLoading(true);

    try {
      // 2. Call Backend
      const response = await fetch("http://127.0.0.1:8000/api/ops/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query }),
      });

      const data = await response.json();

      // 3. Show AI Reply
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: data.reply,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);

    } catch (err) {
      // Agar backend band ho (Extreme Case)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "⚠️ Connection Error. Please check if backend/main.py is running.",
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1628] pt-20 pb-10 px-6 text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <Link to="/" className="flex items-center text-blue-400 mb-4 hover:underline">
          <ArrowLeft size={18} className="mr-2"/> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold mb-6">🧠 Company Brain (RAG Agent)</h1>

        {/* Chat Container */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
          
          {/* Sidebar */}
          <div className="hidden lg:block col-span-1 bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2"><FileText size={18}/> Knowledge Base</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="p-2 bg-white/5 rounded">HR Policy 2025</div>
              <div className="p-2 bg-white/5 rounded">IT Security Rules</div>
              <div className="p-2 bg-white/5 rounded">Reimbursement Docs</div>
            </div>
          </div>

          {/* Main Chat */}
          <div className="col-span-3 bg-white/5 border border-white/10 rounded-2xl flex flex-col overflow-hidden">
            
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-700 text-gray-100 rounded-tl-none'
                  }`}>
                    <p>{msg.text}</p>
                    <span className="text-[10px] opacity-50 block mt-1 text-right">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-700 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-blue-400"/>
                    <span className="text-xs text-gray-300">Reading Policy Docs...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Box */}
            <form onSubmit={handleSend} className="p-4 bg-[#0a1628] border-t border-white/10 flex gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about leaves, bonus, remote work..." 
                className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 text-white"
              />
              <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl transition">
                <Send size={20} />
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyBrain;