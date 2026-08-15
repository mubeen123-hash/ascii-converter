import { useState, useMemo } from "react";

const AsciiToText = () => {
  const [asciiInput, setAsciiInput] = useState("");
  const [mode, setMode] = useState("decimal"); // decimal | hex | binary
  const [copied, setCopied] = useState(false);

  // Optimized conversion back to text
  const resultText = useMemo(() => {
    if (!asciiInput.trim()) return "";

    // Split by spaces or commas
    const segments = asciiInput.trim().split(/[\s,]+/);

    try {
      return segments
        .map((seg) => {
          let charCode;
          if (mode === "decimal") charCode = parseInt(seg, 10);
          if (mode === "hex") charCode = parseInt(seg, 16);
          if (mode === "binary") charCode = parseInt(seg, 2);

          return isNaN(charCode) || charCode < 0
            ? ""
            : String.fromCharCode(charCode);
        })
        .join("");
    } catch {
      return "Invalid Input";
    }
  }, [asciiInput, mode]);

  const handleCopy = () => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="converter-card">
      <h2>ASCII to Text</h2>

      <div className="radio-group">
        {["decimal", "hex", "binary"].map((type) => (
          <label key={type} className="radio-label">
            <input
              type="radio"
              value={type}
              checked={mode === type}
              onChange={(e) => {
                setMode(e.target.value);
                setAsciiInput(""); // Clear input on mode change to avoid format errors
              }}
            />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </label>
        ))}
      </div>

      <textarea
        placeholder={`Enter space-separated ${mode} values (e.g., ${
          mode === "decimal"
            ? "72 101 108 108 111"
            : mode === "hex"
              ? "48 65 6C 6C 6F"
              : "01001000 01100101"
        })`}
        value={asciiInput}
        onChange={(e) => setAsciiInput(e.target.value)}
        rows={4}
      />
      <button
        onClick={() => setAsciiInput("")}
        disabled={!asciiInput}
        className="clear-btn"
      >
        Clear Input
      </button>

      <div className="result-box" style={{ marginTop: "1.5rem" }}>
        <div className="result-header">
          <span className="result-title">Plain Text Output</span>
          <button onClick={handleCopy} disabled={!resultText}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <div className="result-output text-output">
          {resultText || (
            <span className="placeholder">Output text will appear here...</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default AsciiToText;
