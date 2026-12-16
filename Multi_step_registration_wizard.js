
import { useState } from "react";

function RegistrationWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  const update = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2>Registration Wizard</h2>
      <p>Step {step} of 3</p>

      {step === 1 && (
        <input
          name="name"
          value={form.name}
          onChange={update}
          placeholder="Full Name"
        />
      )}

      {step === 2 && (
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={update}
          placeholder="Email Address"
        />
      )}

      {step === 3 && (
        <select name="course" value={form.course} onChange={update}>
          <option value="">Select Course</option>
          <option value="React">React JS</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
        </select>
      )}

      {step > 1 && (
        <button onClick={() => setStep(step - 1)}>Back</button>
      )}

      {step < 3 ? (
        <button
          disabled={
            (step === 1 && !form.name.trim()) ||
            (step === 2 && !/^\S+@\S+\.\S+$/.test(form.email))
          }
          onClick={() => setStep(step + 1)}
        >
          Next
        </button>
      ) : (
        <button
          disabled={!form.course}
          onClick={() => alert(JSON.stringify(form, null, 2))}
        >
          Submit
        </button>
      )}
    </div>
  );
}

export default RegistrationWizard;
