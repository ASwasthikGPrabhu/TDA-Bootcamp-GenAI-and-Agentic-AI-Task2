import { useState, useEffect, useRef } from "react";

function LLMMenu({
  selectedLLM,
  setSelectedLLM
}) {

  const [open, setOpen] =
    useState(false);

  const menuRef = useRef(null);

  const models = [
    "Gemini",
    "OpenAI",
    "Claude",
    "DeepSeek"
  ];

  useEffect(() => {

    function handleClickOutside(event) {

        if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
        ) {
        setOpen(false);
        }

    }

    document.addEventListener(
        "mousedown",
        handleClickOutside
    );

    return () => {
        document.removeEventListener(
        "mousedown",
        handleClickOutside
        );
    };

    }, []);

  return (
    <div className="menu-container" ref={menuRef}>

      <button
        className="menu-btn"
        onClick={() =>
          setOpen(!open)
        }
      >
        {selectedLLM} ▼
      </button>

      {open && (
        <div className="menu-popup llm-popup">

          {models.map((model) => (

            <div
              key={model}
              className="menu-item"
              onClick={() => {
                setSelectedLLM(model);
                setOpen(false);
              }}
            >
              {model}
            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default LLMMenu;