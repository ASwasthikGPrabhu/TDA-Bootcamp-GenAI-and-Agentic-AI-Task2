function ChatArea({ messages }) {

  return (

    <div className="chat-area">

      {messages.map((msg, index) => (

        <div
          key={index}
          className={
            msg.type === "user"
              ? "user-message"
              : "bot-message"
          }
        >

          <strong>

            {msg.type === "user"
              ? "You"
              : msg.model}

          </strong>

          <p>{msg.text}</p>

        </div>

      ))}

    </div>

  );
}

export default ChatArea;