import ReactMarkdown from "react-markdown";

export default function ResponseCard({
  response
}) {
  return (
    <div className="p-4 border rounded mt-4">
      <ReactMarkdown>
        {response}
      </ReactMarkdown>
    </div>
  );
}