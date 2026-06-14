function LLMSelector({
  selectedLLM,
  setSelectedLLM
}) {
  return (
    <select
      value={selectedLLM}
      onChange={(e)=>
        setSelectedLLM(e.target.value)
      }
    >
      <option value="Gemini">
        Gemini
      </option>

      <option value="OpenAI">
        OpenAI
      </option>

      <option value="Claude">
        Claude
      </option>

      <option value="DeepSeek">
        DeepSeek
      </option>
    </select>
  );
}

export default LLMSelector;