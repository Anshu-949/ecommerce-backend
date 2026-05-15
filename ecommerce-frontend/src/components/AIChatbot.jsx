import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMessageCircle, FiX, FiSend, FiUser } from "react-icons/fi";
import { RiRobotLine } from "react-icons/ri";
import "./AIChatbot.css";

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm Martie, your ShopMart assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  const responses = {
    "shipping": "We offer free delivery on orders above ₹999. Standard shipping usually takes 3-5 business days.",
    "return": "You can return any product within 7 days of delivery. Just go to your Orders page and click 'Request Return'.",
    "coins": "ShopMart Coins are earned on every purchase (5% of total). You can use them to unlock exclusive discounts in your Profile.",
    "wallet": "Your ShopMart Wallet holds your refunds and promotional cash. You can use it as a payment method at checkout.",
    "hello": "Hi there! Looking for anything specific today?",
    "help": "I can help you with shipping info, returns, coins, and wallet balance. What would you like to know?"
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Bot Response Logic
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let botText = "I'm sorry, I didn't quite catch that. Try asking about 'shipping', 'returns', or 'coins'.";
      
      for (const key in responses) {
        if (lowerInput.includes(key)) {
          botText = responses[key];
          break;
        }
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botText, sender: "bot" }]);
    }, 1000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="ai-chatbot-wrapper">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="chat-window"
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.9 }}
          >
            <div className="chat-header">
              <div className="bot-info">
                <RiRobotLine />
                <div>
                  <h4>Martie AI</h4>
                  <span>Online • Ready to help</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)}><FiX /></button>
            </div>

            <div className="chat-messages">
              {messages.map(msg => (
                <div key={msg.id} className={`message ${msg.sender}`}>
                  <div className="avatar">
                    {msg.sender === "bot" ? <RiRobotLine /> : <FiUser />}
                  </div>
                  <div className="text">{msg.text}</div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <form className="chat-input" onSubmit={handleSend}>
              <input 
                type="text" 
                placeholder="Ask me anything..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit"><FiSend /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        className={`chat-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </motion.button>
    </div>
  );
};

export default AIChatbot;
