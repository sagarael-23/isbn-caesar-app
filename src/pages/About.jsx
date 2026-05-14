function About() {
  return (
    <div className="container">

      <div className="card">

        <div className="card-header">
          <h2>About Project</h2>
          <span>💡</span>
        </div>

        <p className="description">
          Project ini dibuat sebagai tugas akhir
          mata kuliah Matematika Diskrit
          menggunakan ReactJS.
        </p>

        <div className="result-box">

          <p>
            Fitur:
          </p>

          <ul className="steps-list">
            <li>ISBN-10 Validation</li>
            <li>ISBN-13 Validation</li>
            <li>Caesar Cipher Encryption</li>
            <li>Caesar Cipher Decryption</li>
          </ul>

        </div>

      </div>

    </div>
  );
}

export default About;