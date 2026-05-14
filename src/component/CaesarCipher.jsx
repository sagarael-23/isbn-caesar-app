import { useState } from "react";

function CaesarCipher() {
  const [text, setText] = useState("");
  const [shift, setShift] = useState(0);
  const [encrypted, setEncrypted] = useState("");
  const [decrypted, setDecrypted] = useState("");
  const [steps, setSteps] = useState([]);
  const [history, setHistory] = useState([]);

  const processCipher = (mode) => {
    let result = "";
    let processSteps = [];

    for (let i = 0; i < text.length; i++) {
      let char = text[i];

      if (char.match(/[a-z]/i)) {
        let code = text.charCodeAt(i);
        let shifted;

        // HURUF BESAR
        if (code >= 65 && code <= 90) {
          shifted =
            mode === "encrypt"
              ? ((code - 65 + Number(shift)) % 26) + 65
              : ((code - 65 - Number(shift) + 26) % 26) + 65;

          processSteps.push(
            `${char} → ${String.fromCharCode(shifted)}`
          );

          char = String.fromCharCode(shifted);
        }

        // HURUF KECIL
        else if (code >= 97 && code <= 122) {
          shifted =
            mode === "encrypt"
              ? ((code - 97 + Number(shift)) % 26) + 97
              : ((code - 97 - Number(shift) + 26) % 26) + 97;

          processSteps.push(
            `${char} → ${String.fromCharCode(shifted)}`
          );

          char = String.fromCharCode(shifted);
        }
      }

      result += char;
    }

    setSteps(processSteps);

    if (mode === "encrypt") {
      setEncrypted(result);

      setHistory((prev) => [
        ...prev,
        `Encrypt: ${text} → ${result}`,
      ]);
    } else {
      setDecrypted(result);

      setHistory((prev) => [
        ...prev,
        `Decrypt: ${text} → ${result}`,
      ]);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(
      encrypted || decrypted
    );

    alert("Hasil berhasil disalin!");
  };

  const clearAll = () => {
    setText("");
    setShift(0);
    setEncrypted("");
    setDecrypted("");
    setSteps([]);
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Caesar Cipher</h2>
        <span>🔐</span>
      </div>

      <p className="description">
        Encrypt dan decrypt text menggunakan Caesar Cipher.
      </p>

      <input
        type="text"
        placeholder="Masukkan Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Shift"
        value={shift}
        onChange={(e) => setShift(e.target.value)}
      />

      <div className="button-group">
        <button onClick={() => processCipher("encrypt")}>
          Encrypt
        </button>

        <button onClick={() => processCipher("decrypt")}>
          Decrypt
        </button>

        <button onClick={copyResult}>
          Copy
        </button>

        <button onClick={clearAll}>
          Clear
        </button>
      </div>

      {encrypted && (
        <div className="result-box">
          <strong>Encrypted Text:</strong>
          <p>{encrypted}</p>
        </div>
      )}

      {decrypted && (
        <div className="result-box">
          <strong>Decrypted Text:</strong>
          <p>{decrypted}</p>
        </div>
      )}

      {steps.length > 0 && (
        <div className="result-box">
          <strong>Proses Pergeseran:</strong>

          <ul className="steps-list">
            {steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      {history.length > 0 && (
        <div className="result-box">
          <strong>History:</strong>

          <ul className="steps-list">
            {history.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CaesarCipher;