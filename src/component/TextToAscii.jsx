import { useState, useMemo } from 'react';

const TextToAscii = () => {
  const [inputText, setInputText] = useState('');
  const [copiedType, setCopiedType] = useState(null);

  // Optimized real-time conversion using useMemo
  const asciiData = useMemo(() => {
    if (!inputText) return { decimal: '', hex: '', binary: '' };

    const decArr = [];
    const hexArr = [];
    const binArr = [];

    for (let i = 0; i < inputText.length; i++) {
      const charCode = inputText.charCodeAt(i);
      decArr.push(charCode);
      hexArr.push(charCode.toString(16).toUpperCase().padStart(2, '0'));
      binArr.push(charCode.toString(2).padStart(8, '0'));
    }

    return {
      decimal: decArr.join(' '),
      hex: hexArr.join(' '),
      binary: binArr.join(' '),
    };
  }, [inputText]);

  const handleCopy = (text, type) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="converter-card">
      <h2>Text to ASCII</h2>
      <textarea
        placeholder="Type your text here..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        rows={4}
      />
      <button 
        onClick={() => setInputText('')} 
        disabled={!inputText}
        className="clear-btn"
      >
        Clear Input
      </button>

      <div className="results-container">
        {['decimal', 'hex', 'binary'].map((type) => (
          <div key={type} className="result-box">
            <div className="result-header">
              <span className="result-title">{type.toUpperCase()}</span>
              <button 
                onClick={() => handleCopy(asciiData[type], type)}
                disabled={!asciiData[type]}
              >
                {copiedType === type ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="result-output">
              {asciiData[type] || <span className="placeholder">Output will appear here...</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextToAscii;