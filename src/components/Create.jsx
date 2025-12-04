import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Create = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !email || !age) {
    setError("All fields are required");
    return;
  }

  const newUser = { name, email, age: Number(age) };

  try {
    const response = await fetch("http://localhost:5000/api/users", { // corrected URL
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.error || "Failed to create");
      return;
    }

    navigate("/all");
  } catch (err) {
    console.log(err);
    setError("Something went wrong");
  }
};


  return (
    <div className="container my-3" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-3">Create User</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <label className="form-label">Name</label>
        <input className="form-control mb-2" type="text"
          value={name} onChange={(e) => setName(e.target.value)} />

        <label className="form-label">Email</label>
        <input className="form-control mb-2" type="email"
          value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="form-label">Age</label>
        <input className="form-control mb-3" type="number"
          value={age} onChange={(e) => setAge(e.target.value)} />

        <button className="btn btn-primary w-100">Submit</button>
      </form>
    </div>
  );
};

export default Create;
