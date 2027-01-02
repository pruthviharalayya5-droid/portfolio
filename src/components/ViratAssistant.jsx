
import { useState } from 'react';

function ViratAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hey! 👋 I'm Virat AI. Ask me anything about Pruthvi, his skills, projects or education!"
    }
  ]);

  const quickQuestions = [
    'Who is Pruthvi?',
    'What are his skills?',
    'Show me his projects',
    'How can I contact him?'
  ];

  const getAnswer = (question) => {
    const q = question.toLowerCase();

    if (q.includes('who') || q.includes('about') || q.includes('pruthvi')) {
      return "Pruthvi Jagannath Haralayya is a Computer Science and Engineering student at REVA University, Bengaluru. He is interested in software development, AI and problem solving.";
    }

    if (q.includes('skill') || q.includes('technolog')) {
      return "Pruthvi works with C, Java, Python, HTML, CSS, JavaScript, React and FastAPI. He also explores Ollama, Qwen, Git, GitHub, DSA and OSRM.";
    }

    if (q.includes('project') || q.includes('work')) {
      return "Some of Pruthvi's projects include:\n\n1. Expense Reimbursement System\n2. Smart Logistics – Maps & Routes\n3. JARVIS – Personal AI Assistant\n4. Hackathon projects\n\nVisit the Projects section to learn more!";
    }

    if (q.includes('education') || q.includes('college') || q.includes('study')) {
      return "Pruthvi is pursuing Computer Science and Engineering at REVA University, Bengaluru. His expected graduation year is 2029.";
    }

    if (q.includes('contact') || q.includes('email') || q.includes('github') || q.includes('linkedin')) {
      return "You can connect with Pruthvi here:\n\nGitHub: github.com/pruthviharalayya5-droid\nLinkedIn: linkedin.com/in/prithvijagannathharalayya\nEmail: pruthviharalayya5@gmail.com";
    }

    return "I can answer questions about Pruthvi's education, skills, projects and contact details. Try asking me one of those!";
  };

  const sendMessage = (text) => {
    const question = text.trim();
    if (!question) return;

    const answer = getAnswer(question);

    setMessages((previous) => [
      ...previous,
      { sender: 'user', text: question },
      { sender: 'bot', text: answer }
    ]);

    setMessage('');
  };

  return (
    <div className="fixed bottom-6 left-5 z-[100]">
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl border border-[#E31E36]/40 bg-[#100609] shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between border-b border-[#E31E36]/30 bg-[#1c0a10] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#E31E36] text-sm font-black text-white">
                VK
              </div>
              <div>
                <h3 className="font-bold text-white">Virat AI</h3>
                <p className="text-xs text-green-400">● Online Assistant</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-xl text-slate-400 hover:text-white"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${item.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3 py-2.5 text-sm leading-relaxed ${
                    item.sender === 'user'
                      ? 'bg-[#E31E36] text-white'
                      : 'border border-[#D4AF37]/20 bg-[#1c0a10] text-slate-200'
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-[#D4AF37]/40 px-3 py-2 text-xs text-[#D4AF37] transition hover:bg-[#E31E36] hover:text-white"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(message);
            }}
            className="flex gap-2 border-t border-[#E31E36]/30 p-3"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me something..."
              className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#180a0f] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#E31E36] px-4 font-bold text-white transition hover:bg-[#c81930]"
            >
              →
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#E31E36] text-lg font-black text-white shadow-xl shadow-red-950/50 transition duration-300 hover:scale-110"
        aria-label="Open Virat AI assistant"
      >
        VK
      </button>
    </div>
  );
}

export default ViratAssistant;
