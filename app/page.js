"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5001");

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("message", message);
    setMessage("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-pink-100 flex items-center justify-center p-6 overflow-hidden">

      <div className="absolute top-8 left-8 text-6xl opacity-70">☁️</div>
      <div className="absolute top-16 right-10 text-5xl opacity-80">🦋</div>
      <div className="absolute bottom-10 left-10 text-5xl opacity-70">☁️</div>
      <div className="absolute bottom-16 right-12 text-5xl">✨</div>

      <div className="w-full max-w-6xl flex items-center justify-center gap-10">

        {/* 3D Character */}
        <div className="hidden md:flex w-[430px] h-[600px] items-center justify-center relative">

          <div className="absolute inset-0 bg-pink-300/30 blur-3xl rounded-full" />

          <img
            src="/cute-bot.png"
            alt="Cute Mini Chat Bot"
            className="relative w-[430px] drop-shadow-[0_30px_30px_rgba(160,80,170,0.35)] hover:scale-105 transition duration-500"
          />

        </div>

        {/* Chat */}
        <div className="w-full max-w-[500px] bg-white/80 backdrop-blur-xl rounded-[35px] shadow-[0_30px_80px_rgba(160,90,180,0.35)] overflow-hidden border border-white/70">

          {/* Header */}
          <div className="relative bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 p-6 text-white">

            <div className="absolute right-5 top-3 text-5xl">
              🎀
            </div>

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-2xl bg-white/90 flex items-center justify-center shadow-lg">
                <img
                  src="/cute-bot.png"
                  alt="bot"
                  className="w-14 h-14 object-contain"
                />
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  Mini Chat
                </h1>

                <p className="text-pink-100 text-sm">
                  🟢 Online & ready to chat
                </p>
              </div>

            </div>
          </div>

          {/* Messages */}
          <div className="h-[440px] overflow-y-auto p-6 space-y-5 bg-gradient-to-b from-pink-50 to-purple-50">

            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">

                <img
                  src="/cute-bot.png"
                  alt="Cute bot"
                  className="w-40 drop-shadow-xl"
                />

                <h2 className="text-xl font-bold text-purple-700 mt-2">
                  Hi there! 👋
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Your little chat buddy is here 💗
                </p>

              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "bot"
                    ? "justify-start"
                    : "justify-end"
                }`}
              >

                <div
                  className={`max-w-[78%] px-5 py-3 rounded-[22px] shadow-md ${
                    msg.sender === "bot"
                      ? "bg-white text-gray-700 rounded-bl-md"
                      : "bg-gradient-to-r from-pink-400 to-fuchsia-400 text-white rounded-br-md"
                  }`}
                >

                  {msg.sender === "bot" && (
                    <p className="text-xs font-bold text-purple-500 mb-1">
                      🤖 Mini Bot
                    </p>
                  )}

                  <p>{msg.text}</p>

                </div>

              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-5 bg-white border-t border-pink-100">

            <div className="flex items-center gap-3">

              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && sendMessage()
                }
                placeholder="Type a message..."
                className="flex-1 bg-pink-50 border border-pink-200 rounded-full px-5 py-4 outline-none text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-pink-200"
              />

              <button
                onClick={sendMessage}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-white text-2xl shadow-lg hover:scale-110 active:scale-95 transition"
              >
                ➤
              </button>

            </div>

            <p className="text-center text-xs text-gray-400 mt-3">
              Made with 💗 and Socket.IO
            </p>

          </div>

        </div>
      </div>
    </main>
  );
}
