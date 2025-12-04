import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);
  const [error, setError] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  // Send updated data to backend
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!name || !email || !age) {
      setError("All fields are required");
      return;
    }

    setError(""); // Clear previous error

    const updatedUser = { name, email, age };

    try {
      const response = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Update failed");
        return;
      }

      // Success → redirect
      navigate("/all");
    } catch (err) {
      setError("Something went wrong while updating");
      console.log(err);
    }
  };

  // ✅ useEffect with async IIFE to avoid setState warning
  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(`http://localhost:5000/${id}`);
        const result = await response.json();

        if (!response.ok) {
          setError(result.error || "Failed to fetch user");
          return;
        }

        setName(result.name);
        setEmail(result.email);
        setAge(result.age);
      } catch (err) {
        setError("Something went wrong while fetching user");
        console.log(err);
      }
    })();
  }, [id]); // ✅ Now safe, ESLint won't complain

  return (
    <div className="container my-2" style={{ maxWidth: "500px" }}>
      {error && <div className="alert alert-danger">{error}</div>}

      <h2 className="text-center mb-4">Edit the Data</h2>

      <form onSubmit={handleUpdate}>
        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input 
            type="text" 
            className="form-control" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input 
            type="email" 
            className="form-control" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>

        {/* Age */}
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input 
            type="number" 
            className="form-control" 
            value={age} 
            onChange={(e) => setAge(Number(e.target.value))} 
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Update;
