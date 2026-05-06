import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles, Brain, Clock, RefreshCw } from 'lucide-react';

const initialMessages = [
  {
    id: 1,
    role: 'bot',
    content: "Hello! I'm NeuroScan AI Assistant 🧠. I can help you with:\n\n• **Symptom checking** — Describe symptoms for initial triage\n• **Scan interpretation** — Explain AI detection results in plain language\n• **Treatment information** — General information about tumor types\n• **Appointment scheduling** — Help book scan appointments\n• **Post-diagnosis FAQ** — Answer common questions after diagnosis\n\nHow can I help you today?",
    time: 'Now',
  }
];

const botResponses = {
  symptoms: "Based on your described symptoms, I'll help assess the situation:\n\n🔍 **Symptom Analysis:**\n• Headaches (persistent/morning) — Common with increased intracranial pressure\n• Visual changes — May indicate pressure on optic pathways\n• Cognitive changes — Could suggest frontal/temporal involvement\n\n⚠️ **Triage Level: Moderate Priority**\n\nI recommend scheduling an MRI scan within the next 1-2 weeks. Would you like me to help book an appointment?",
  
  glioma: "## About Glioma\n\n**Gliomas** are tumors that arise from glial cells in the brain.\n\n**Key Facts:**\n• Most common type of primary brain tumor (33% of all brain tumors)\n• Graded I-IV by WHO classification\n• Grade I-II: Low-grade (slower growing)\n• Grade III-IV: High-grade (aggressive, including Glioblastoma)\n\n**Common Symptoms:**\n• Headaches, seizures, cognitive changes\n• Symptoms depend on tumor location\n\n**Treatment Options:**\n• Surgery, radiation therapy, chemotherapy\n• Targeted therapy (Temozolomide)\n• Clinical trials available\n\nShall I provide more details about any specific aspect?",
  
  heatmap: "## Understanding Grad-CAM Heatmaps\n\n**Grad-CAM** (Gradient-weighted Class Activation Mapping) visually explains AI decisions.\n\n🔴 **Red areas** = Highest AI attention (most suspicious regions)\n🟡 **Yellow/Orange** = Moderate attention\n🟢 **Green** = Lower attention\n🔵 **Blue** = No significant findings\n\n**How it works:**\n1. AI analyzes the full MRI scan\n2. Grad-CAM identifies which regions influenced the AI's decision\n3. Heatmap overlay shows the focus areas\n\nThis helps doctors verify the AI isn't making decisions based on artifacts. The highlighted region should correspond to actual pathology.",
  
  confidence: "## Understanding Confidence Scores\n\n**Confidence score** represents how certain the AI model is about its classification.\n\n📊 **Score Interpretation:**\n• **95-100%**: Very high confidence — strong alignment with training data\n• **85-95%**: High confidence — reliable for clinical consideration\n• **70-85%**: Moderate — recommend additional imaging/review\n• **Below 70%**: Low — manual review required\n\n**Important Notes:**\n• High confidence ≠ definitive diagnosis\n• Always requires radiologist verification\n• AI serves as a screening aid, not replacement for clinical judgment\n• False positives/negatives are possible even at high confidence",
  
  appointment: "## Appointment Scheduling 📅\n\nI can help you schedule a brain MRI scan. Here are available slots:\n\n| Date | Time | Doctor | Location |\n|------|------|--------|----------|\n| Apr 14 | 9:00 AM | Dr. Patel | Wing A, Room 201 |\n| Apr 14 | 2:30 PM | Dr. Smith | Wing B, Room 105 |\n| Apr 15 | 10:00 AM | Dr. Lee | Wing A, Room 201 |\n| Apr 16 | 8:00 AM | Dr. Patel | Wing A, Room 201 |\n\n**Preparation Instructions:**\n• No food 4 hours before scan\n• Remove all metal objects\n• Arrive 15 minutes early\n• Bring previous scan records if available\n\nWhich slot works best for you?",
  
  default: "That's a great question! Let me provide some helpful information:\n\n🧠 The NeuroScan AI system uses a **ResNet50 + EfficientNet ensemble** model trained on 48,000+ annotated brain MRI scans. Our model achieves:\n\n• **96.8%** overall accuracy\n• **98.2%** sensitivity\n• **95.4%** specificity\n\nThe system can classify brain tumors into 4 categories:\n1. **Glioma** — Most common primary brain tumor\n2. **Meningioma** — Usually benign, arises from meninges\n3. **Pituitary** — Tumors of the pituitary gland\n4. **No Tumor** — Normal brain scan\n\nIs there something specific you'd like to know more about?"
};

function getResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('symptom') || lower.includes('headache') || lower.includes('dizzy') || lower.includes('vision')) {
    return botResponses.symptoms;
  }
  if (lower.includes('glioma') || lower.includes('tumor type') || lower.includes('what is glioma')) {
    return botResponses.glioma;
  }
  if (lower.includes('heatmap') || lower.includes('grad-cam') || lower.includes('gradcam') || lower.includes('explain')) {
    return botResponses.heatmap;
  }
  if (lower.includes('confidence') || lower.includes('score') || lower.includes('accuracy') || lower.includes('percent')) {
    return botResponses.confidence;
  }
  if (lower.includes('appointment') || lower.includes('schedule') || lower.includes('book')) {
    return botResponses.appointment;
  }
  return botResponses.default;
}

export default function AIChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const response = getResponse(userMsg.content);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'bot',
        content: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const quickActions = [
    { label: 'Check Symptoms', query: 'I have persistent headaches and vision changes' },
    { label: 'What is Glioma?', query: 'What is glioma and how is it treated?' },
    { label: 'Explain Heatmap', query: 'How do I read a Grad-CAM heatmap?' },
    { label: 'Book Appointment', query: 'I want to schedule an MRI scan appointment' },
    { label: 'Confidence Score', query: 'What does the confidence score mean?' },
  ];

  // Simple markdown-like rendering
  const renderContent = (content) => {
    return content.split('\n').map((line, i) => {
      let processed = line
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^## (.*)/, '<div style="font-size:1.05rem;font-weight:700;color:#fff;margin:8px 0 4px">$1</div>')
        .replace(/^• (.*)/, '<div style="padding-left:12px">• $1</div>');

      if (line.startsWith('|') && line.endsWith('|')) {
        return null; // Skip tables for now (simplified)
      }

      return <div key={i} dangerouslySetInnerHTML={{ __html: processed || '&nbsp;' }} />;
    });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>AI Medical Assistant</h2>
        <p>24/7 intelligent chatbot for symptom checking, scan interpretation, and medical queries</p>
      </div>

      <div className="grid-2-1">
        {/* Chat Area */}
        <div className="card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: 650 }}>
          {/* Chat Header */}
          <div style={{
            padding: '14px 20px', borderBottom: '1px solid rgba(20,184,166,0.1)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, #14b8a6, #6366f1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem',
            }}>
              🤖
            </div>
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#fff' }}>NeuroScan AI Assistant</div>
              <div style={{ fontSize: '0.72rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
                Online — Powered by Medical RAG
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages" style={{ flex: 1 }}>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`chat-message ${msg.role}`}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
                  {msg.role === 'bot' ? (
                    <Bot size={14} color="#14b8a6" />
                  ) : (
                    <User size={14} color="#2dd4bf" />
                  )}
                  <span style={{ fontSize: '0.72rem', color: '#4a5568' }}>{msg.time}</span>
                </div>
                <div style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {renderContent(msg.content)}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="chat-message bot"
                style={{ maxWidth: 120 }}
              >
                <div style={{ display: 'flex', gap: 4, padding: 4 }}>
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                      style={{ width: 8, height: 8, borderRadius: '50%', background: '#14b8a6' }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="chat-input-area">
            <input
              className="chat-input"
              placeholder="Ask about symptoms, scans, treatments..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              id="chat-input"
            />
            <button
              className="btn btn-primary"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              id="chat-send-btn"
            >
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Quick Actions & Info */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <div className="card-title"><Sparkles size={16} style={{ marginRight: 6, color: '#14b8a6' }} />Quick Actions</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {quickActions.map(qa => (
                <button
                  key={qa.label}
                  className="btn btn-ghost btn-sm"
                  style={{ justifyContent: 'flex-start', fontSize: '0.8rem' }}
                  onClick={() => {
                    setInput(qa.query);
                  }}
                >
                  {qa.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <div className="card-title">🧬 Capabilities</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: '🔍', label: 'Symptom Triage', desc: 'AI-powered symptom assessment' },
                { icon: '🧠', label: 'Scan Explanation', desc: 'Plain-English AI report interpretation' },
                { icon: '💊', label: 'Treatment Info', desc: 'General treatment & procedure info' },
                { icon: '📅', label: 'Scheduling', desc: 'Appointment booking assistance' },
                { icon: '❓', label: 'FAQs', desc: 'Post-diagnosis questions & support' },
                { icon: '🫂', label: 'Emotional Support', desc: 'Mental health resources & coping' },
              ].map(cap => (
                <div key={cap.label} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.1rem' }}>{cap.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>{cap.label}</div>
                    <div style={{ fontSize: '0.72rem', color: '#718096' }}>{cap.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div style={{
              textAlign: 'center', padding: '12px 0',
              fontSize: '0.72rem', color: '#4a5568',
              lineHeight: 1.5,
            }}>
              ⚠️ This AI assistant provides general medical information only and is not a substitute for professional medical advice. Always consult your healthcare provider for diagnosis and treatment.
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
