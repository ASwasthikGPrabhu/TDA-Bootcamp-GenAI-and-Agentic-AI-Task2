import { useState, useEffect, useRef } from "react";

function PromptMenu({ mode, setMode }) {

  const [open, setOpen] =
    useState(false);

  const menuRef = useRef(null);

  const options = [
    "ELI5",
    "Rewrite",
    "Summarize"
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
        {mode} ▼
      </button>

      {open && (
        <div className="menu-popup">

          {options.map((item) => (

            <div
              key={item}
              className="menu-item"
              onClick={() => {
                setMode(item);
                setOpen(false);
              }}
            >
              {item}
            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default PromptMenu;