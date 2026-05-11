import { useState } from "react";

export default function ChatModal({ isOpen, onClose }: any) {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  if (!isOpen) return null;

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, "You: " + input]);

    setTimeout(() => {
      setMessages((prev) => [...prev, "Provider: Sure, I can help!"]);
    }, 800);

    setInput("");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-[350px] rounded-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-blue-600 text-white p-3 flex justify-between">
          <span>Chat</span>
          <button onClick={onClose}>✖</button>
        </div>

        {/* Messages */}
        <div className="h-[250px] overflow-y-auto p-3 text-sm space-y-2">
          {messages.map((msg, i) => (
            <div key={i}>{msg}</div>
          ))}
        </div>

        {/* Input */}
        <div className="flex border-t">
          <input
            className="flex-1 p-2 outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type..."
          />
          <button onClick={sendMessage} className="bg-blue-600 text-white px-3">
            Send
          </button>
        </div>

        {/* Confirm */}
        <button
          onClick={() => {
            alert("Booking Confirmed ✅");
            onClose();
          }}
          className="m-3 bg-green-600 text-white p-2 rounded"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}