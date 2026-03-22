import React, { useState, useEffect, useRef } from 'react';
import { Send, Briefcase, User, Sparkles, TrendingUp, Package, Percent } from 'lucide-react';

/**
 * BusinessAdvisorTab – Strategic AI interface for retail insights.
 */
export default function BusinessAdvisorTab({ scrapedData, shopName }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'agent',
      text: `Hello, ${shopName}! I'm your Senior Business Strategist. I've performed a deep dive into your latest market data. We have some high-value opportunities to discuss regarding inventory and pricing. What area should we focus on?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const generateStrategicResponse = (userText) => {
    const q = userText.toLowerCase();

    // 1. iPhone specific strategy (User example)
    if (q.includes('iphone')) {
      const versions = scrapedData.filter(d => d.name.toLowerCase().includes('iphone'));
      if (versions.length > 0) {
        return `My analysis of the iPhone segment shows heavy volatility on newer models. I recommend marking down your older "Pro" and "Plus" stock by 12-15% immediately to clear inventory before the next cycle. Simultaneously, we should increase our order volume for the base 128GB/256GB models by 20%, as they are seeing the highest conversion rates on rival sites like Croma.`;
      }
      return "I don't see any iPhone data in the current scan, but generally, I recommend a tiered discount strategy for consumer electronics: 10% for items over 90 days, 25% for items over 180 days.";
    }

    // 2. High Demand / Stock Strategy
    if (q.includes('stock') || q.includes('inventory') || q.includes('demand')) {
      const topVol = scrapedData
        .sort((a, b) => b.volatility - a.volatility)
        .slice(0, 2);
      
      return `Our demand analysis identifies high-velocity activity for ${topVol.map(t => t.name).join(' and ')}. These items are currently in a "High Returns" phase. I suggest stocking up by at least 30 units to avoid stockouts. Additionally, consider a "Bundle & Save" promotion with lower-volatility accessories to maximize your basket value.`;
    }

    // 3. Pricing / Discount Strategy
    if (q.includes('price') || q.includes('discount') || q.includes('sale')) {
      const majorDrops = scrapedData.filter(d => d.isNew); // Using 'isNew' as a proxy for price drops in this simple simulator
      if (majorDrops.length > 0) {
        return `Competitors are aggressive right now. I've spotted new low entries on ${majorDrops[0].competitor}. To protect your market share, we should implement a 'Price Match+' strategy: match their price but offer a small loyalty credit. This keeps the revenue in your ecosystem rather than leaking to rivals.`;
      }
      return "Current market prices are relatively stable. This is a great window to test a premium membership program rather than direct discounting, which can erode your brand value.";
    }

    // 4. Returns / Profit Analysis
    if (q.includes('return') || q.includes('profit')) {
      return "Looking at return trends: Small electronics have a 4% higher return rate this month. I recommend strengthening your QA process before shipping high-value items. On the profit side, migrating 15% of your marketing spend from Google to Instagram seems wise given the current high engagement for your domain.";
    }

    return "I'm here to help with your retail strategy. Ask me about inventory optimization, pricing during competitive shifts, or how to handle high-demand cycles.";
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = generateStrategicResponse(userMsg.text);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'agent',
        text: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage(input);
    setInput('');
  };

  const quickActions = [
    { label: 'Inventory Analysis', icon: <Package size={14} />, query: 'Analyze my inventory and stock levels' },
    { label: 'Pricing Strategy', icon: <Percent size={14} />, query: 'What is our best pricing move now?' },
    { label: 'Demand Forecast', icon: <TrendingUp size={14} />, query: 'Which items are in high demand?' },
  ];

  return (
    <div className="chat-tab-container">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-avatar-main advisor-avatar">
            <Briefcase size={22} />
            <div className="chat-online-dot"></div>
          </div>
          <div>
            <h3 className="chat-header-title">Senior Business Advisor</h3>
            <p className="chat-header-status">Consultation Active • Strategic Mode</p>
          </div>
        </div>
        <div className="chat-header-actions">
          <Sparkles size={18} className="icon-amber-fill" />
        </div>
      </div>

      <div className="chat-messages" ref={scrollRef}>
        <div className="advisor-welcome-cards">
          {quickActions.map(action => (
            <button key={action.label} className="quick-action-card" onClick={() => { sendMessage(action.query); }}>
              <span className="quick-action-icon">{action.icon}</span>
              <span className="quick-action-label">{action.label}</span>
            </button>
          ))}
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble-row ${msg.role === 'user' ? 'chat-bubble-row--user' : ''}`}>
            {msg.role === 'agent' && (
              <div className="chat-mini-avatar advisor-mini">
                <Briefcase size={12} />
              </div>
            )}
            <div className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble--user' : 'chat-bubble--agent advisor-bubble'}`}>
              <p className="chat-bubble-text">{msg.text}</p>
              <span className="chat-bubble-time">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="chat-bubble-row">
            <div className="chat-mini-avatar advisor-mini">
              <Briefcase size={12} />
            </div>
            <div className="chat-bubble chat-bubble--agent">
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Ask for business advice..."
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="chat-send-btn advisor-send" disabled={!input.trim() || isTyping}>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
