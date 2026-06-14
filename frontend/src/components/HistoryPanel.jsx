export default function HistoryPanel({
  history,
  onClose,
  clearHistory
}) {

  return (

    <div className="history-overlay">

      <div className="history-modal">

        <div className="history-header">

            <h2>Chat History</h2>

            <div>

                <button
                className="clear-history-btn"
                onClick={clearHistory}
                >
                Clear All
                </button>

                <button
                onClick={onClose}
                >
                ✕
                </button>

            </div>

            </div>

        {history.length === 0 ? (
          <p>No History Yet</p>
        ) : (

          history.map((item, index) => (

            <div
              key={index}
              className="history-item"
            >

              <strong>
                {item.question}
              </strong>

              <p>
                {item.mode}
              </p>

              <p>
                {item.model}
              </p>

            </div>

          ))

        )}

      </div>

    </div>

  );
}