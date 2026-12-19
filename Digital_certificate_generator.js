
import { useState } from "react";

function CertificateGenerator() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  return (
    <div>
      <h2>Certificate Generator</h2>

      <input
        placeholder="Student name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Course name"
        value={course}
        onChange={e => setCourse(e.target.value)}
      />

      <div style={{
        border: "4px double goldenrod",
        padding: 25,
        marginTop: 20,
        textAlign: "center"
      }}>
        <h1>🏆 Certificate of Achievement</h1>
        <p>This certificate is proudly presented to</p>
        <h2>{name || "Student Name"}</h2>
        <p>For successfully completing</p>
        <h3>{course || "Course Name"}</h3>
        <p>Congratulations!</p>
      </div>

      <button onClick={() => window.print()}>
        Print Certificate
      </button>
    </div>
  );
}

export default CertificateGenerator;
