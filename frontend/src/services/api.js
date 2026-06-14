import axios from "axios";

export const generateResponse = async (
  text,
  mode,
  selectedLLM
) => {
  const response = await axios.post(
    "http://localhost:5000/generate",
    {
      text,
      mode,
      selectedLLM
    }
  );

  return response.data.response;
};