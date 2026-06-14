import { useState, useEffect, useRef } from "react";
import PromptMenu from "./components/PromptMenu";
import ResponseCard from "./components/ResponseCard";
import { generateResponse } from "./services/api";
import LLMMenu from "./components/LLMMenu";
import HistoryPanel from "./components/HistoryPanel";
import "./App.css";
import ChatArea from "./components/ChatArea";

function App() {

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("history");
    return saved ? JSON.parse(saved) : [];
  });

  console.log("Current history:", history);

  const [selectedLLM, setSelectedLLM] = useState("Gemini");

  const [input, setInput] = useState("");

  const [mode, setMode] = useState("ELI5");

  const [chatMessages, setChatMessages] = useState(() => {
    const saved =
      localStorage.getItem("chatMessages");

    return saved
      ? JSON.parse(saved)
      : [];

  });

  const [loading, setLoading] = useState(false);

  const textareaRef = useRef(null);

  const [showHistory, setShowHistory] = useState(false);
  
  useEffect(() => {

    localStorage.setItem(
      "chatMessages",
      JSON.stringify(chatMessages)
    );

  }, [chatMessages]);

  useEffect(() => {

    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );

  }, [history]);

  useEffect(() => {

    if (!textareaRef.current) return;

    textareaRef.current.style.height = "auto";

    textareaRef.current.style.height =
      Math.min(
        textareaRef.current.scrollHeight,
        144
      ) + "px";

  }, [input]);

  const handleGenerate = async () => {

    if (!input.trim()) {
      alert("Please enter text");
      return;
    }

    setLoading(true);

    try {
      const userQuestion = input;

      setChatMessages((prev) => [

        ...prev,

        {
          type: "user",
          text: userQuestion
        }

      ]);

      const result =
        await generateResponse(
          input,
          mode,
          selectedLLM
      );

      setChatMessages((prev) => [

        ...prev,

        {
          type: "bot",
          text: result,
          model: selectedLLM,
        }

      ]);

      setInput("");

      setHistory((prev) => [

        {
          id: Date.now(),

          question: input,

          answer: result,

          mode: mode,

          model: selectedLLM,

          time: new Date().toLocaleTimeString(),
        },

        ...prev,

      ]);
      console.log("History updated");

    } catch (err) {
      console.log("ERROR:");
      console.log(err);
      console.log(err.response);
    }

    setLoading(false);
  };
  
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("history");
  };

  const clearChat = () => {
    const confirmed =
      window.confirm(
        "Clear all chat messages?"
      );

    if (!confirmed) return;

    setChatMessages([]);

    localStorage.removeItem(
      "chatMessages"
    );
  };

  return (
    <div className="app-container">

      <h1 className="app-title">
        The Great Mastermind Chat Bot
      </h1>

      <div className="chat-input-container">

        <PromptMenu
          mode={mode}
          setMode={setMode}
        />

        <textarea
          ref={textareaRef}
          rows="1"
          value={input}
          placeholder="Ask anything..."
          onChange={(e) => {
            setInput(e.target.value);
          }}
          className="chat-input"
        />

        <LLMMenu
          selectedLLM={selectedLLM}
          setSelectedLLM={setSelectedLLM}
        />

        <button
          onClick={handleGenerate}
          className="send-btn"
        >
          ➤
        </button>

      </div>

      

      {loading && (
        <p className="mt-4">
          Generating...
        </p>
      )}

      <ChatArea
        messages={chatMessages}
      />

      {showHistory && (
        <HistoryPanel
          history={history}
          clearChat={clearChat}
          onClose={() =>
            setShowHistory(false)
          }
          clearHistory={clearHistory}
        />
      )}

      <button
        className="history-btn"
        onClick={() =>
          setShowHistory(true)
        }
      >
        📜
      </button>

      <button
        className="clear-chat-btn"
        onClick={clearChat}
      >
        🗑
      </button>

    </div>
  );
}

export default App;