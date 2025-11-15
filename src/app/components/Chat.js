"use client";

import { useState } from "react";
import Image from "next/image";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [image, setImage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!input && !image) return;

    const formData = new FormData();
    formData.append("prompt", input);
    if (image) formData.append("file", image);

    try {
      const res = await fetch("http://127.0.0.1:8000/perceive", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Python backend error");

      const data = await res.json();

      setMessages([
        ...messages,
        { role: "user", content: input },
        { role: "assistant", content: data.text, image: data.annotated_image },
      ]);
    } catch (err) {
      console.error(err);
    }

    setInput("");
    setImage(null);
  }

  return (
    <div className="chatContainer">
      <div className="messagesContainer">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.role === "assistant" ? "systemMessage" : "userMessage"}
          >
            {m.image && (
              <Image
                src={m.image}
                alt="Annotated result"
                width={400}
                height={400}
                className="uploadedImage"
              />
            )}
            <div className="MessageContent">{m.content}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="inputForm">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="inputField"
        />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about the image…"
          className="inputField"
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
