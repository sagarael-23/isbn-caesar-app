import { useState } from "react";

function ISBNChecker() {
  const [isbn, setIsbn] = useState("");
  const [result, setResult] = useState("");
  const [steps, setSteps] = useState([]);
  const [type, setType] = useState("");

  const validateISBN = () => {
    const cleanISBN = isbn.replace(/-/g, "").trim();

    setSteps([]);
    setResult("");
    setType("");

    // VALIDASI INPUT
    if (!/^[0-9]+$/.test(cleanISBN)) {
      setResult("❌ ISBN hanya boleh angka");
      return;
    }

    // ================= ISBN-10 =================
    if (cleanISBN.length === 10) {
      setType("ISBN-10");

      let sum = 0;
      let calculationSteps = [];

      for (let i = 0; i < 10; i++) {
        const value = (i + 1) * Number(cleanISBN[i]);

        calculationSteps.push(
          `${i + 1} × ${cleanISBN[i]} = ${value}`
        );

        sum += value;
      }

      calculationSteps.push(`Total = ${sum}`);

      setSteps(calculationSteps);

      if (sum % 11 === 0) {
        setResult("✅ ISBN-10 VALID");
      } else {
        setResult("❌ ISBN-10 TIDAK VALID");
      }
    }

    // ================= ISBN-13 =================
    else if (cleanISBN.length === 13) {
      setType("ISBN-13");

      let sum = 0;
      let calculationSteps = [];

      for (let i = 0; i < 13; i++) {
        let value;

        if (i % 2 === 0) {
          value = Number(cleanISBN[i]);
          calculationSteps.push(
            `${cleanISBN[i]} × 1 = ${value}`
          );
        } else {
          value = Number(cleanISBN[i]) * 3;
          calculationSteps.push(
            `${cleanISBN[i]} × 3 = ${value}`
          );
        }

        sum += value;
      }

      calculationSteps.push(`Total = ${sum}`);

      setSteps(calculationSteps);

      if (sum % 10 === 0) {
        setResult("✅ ISBN-13 VALID");
      } else {
        setResult("❌ ISBN-13 TIDAK VALID");
      }
    }

    // ================= FORMAT SALAH =================
    else {
      setResult("⚠️ Panjang ISBN harus 10 atau 13 digit");
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>ISBN Checker</h2>
        <span>📚</span>
      </div>

      <p className="description">
        Validasi ISBN-10 dan ISBN-13 beserta proses perhitungan.
      </p>

      <input
        type="text"
        placeholder="Masukkan ISBN"
        value={isbn}
        onChange={(e) => setIsbn(e.target.value)}
      />

      <button onClick={validateISBN}>
        Cek ISBN
      </button>

      {type && (
        <div className="result-box">
          <strong>Jenis ISBN:</strong>
          <p>{type}</p>
        </div>
      )}

      {result && (
        <div className="result-box">
          <strong>Hasil Validasi:</strong>
          <p>{result}</p>
        </div>
      )}

      {steps.length > 0 && (
        <div className="result-box">
          <strong>Langkah Perhitungan:</strong>

          <ul className="steps-list">
            {steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ISBNChecker;