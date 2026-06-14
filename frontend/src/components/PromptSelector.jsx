function PromptSelector({
  mode,
  setMode
}) {
  return (
    <select
      value={mode}
      onChange={(e)=>
        setMode(e.target.value)
      }
    >
      <option value="ELI5">
        ELI5
      </option>

      <option value="Rewrite">
        Rewrite
      </option>

      <option value="Summarize">
        Summarize
      </option>
    </select>
  );
}

export default PromptSelector;