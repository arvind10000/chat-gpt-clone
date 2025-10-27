import { useState } from "react";
import axios from "axios";
import "./App.css";
import imgage from "./assets/image.png";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const API_KEY = "AIzaSyAe18Llg74krdowwghMgWwuvpldu_pcneY";
  const MODEL = "gemini-2.0-flash";
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

  const handleSubmit = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await axios.post(
        `${API_URL}?key=${API_KEY}`,
        {
          contents: [
            {
              parts: [{ text: input }],
            },
          ],
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const botText =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response from Gemini.";

      const botMessage = { sender: "bot", text: botText };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      const errorMsg = {
        sender: "bot",
        text: "Error fetching response from AD GPT",
      };
      setMessages((prev) => [...prev, errorMsg]);
    }

    setInput("");
  };

 

  return (
    <>
      <div>
        <p className="paras"
          style={{
            marginLeft: "300px",
            position: "relative",
            top: "280px",
            fontSize: "22px",
            fontWeight: "900",
          }}
        >
          Welcome to AD's GPT — built with React and curiosity 🧠
        </p>
        <img className="logo" src={imgage} alt="logo" />
      </div>

      
      <div className="row row-col-4 mx-3 my-5 hi">
        <div className="col bg-light">
          <div className="cart ">
            <div className="cart-body ">
              <p className="cart-text ">
                In 2025, to get a job, focus on building a clear goal around the
                role you want, such as frontend or fullstack development.
              </p>
            </div>
          </div>
        </div>
        <div className="col bg-light ms-1">
          <div className="cart">
            <div className="cart-body">
              <p className="cart-text">
                To create an AI bot, start by defining its purpose—whether it’s
                for chatting, answering questions, or automating tasks.
              </p>
            </div>
          </div>
        </div>
        <div className="col bg-light ms-1">
          <div className="cart">
            <div className="cart-body">
              <p className="cart-text">
                Becoming successful in life starts with clarity of
                purpose—know what you truly want to achieve and why.
              </p>
            </div>
          </div>
        </div>
        <div className="col bg-light ms-1">
          <div className="cart">
            <div className="cart-body">
              <p className="cart-text">
                If you want to grow personally and professionally, some excellent
                books can guide you — like “Atomic Habits”.
              </p>
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="chat-box">
        {messages.map((msg, index) => (
          <p style={{marginLeft:"50px", fontFamily:"sans-serif",color:"black", fontSize:"18px"}}
            key={index}
            className={msg.sender === "user" ? "user-text" : "bot-text"}
          >
            {msg.text}
          </p>
        ))}
      </div>

      {}
      <div className="input-area">
        <input
          className="input"
          type="text"
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn btn-primary text-white ms-5 bs" onClick={handleSubmit}>
          Send
        </button>
      </div>
    </>
  );
}

export default App;
