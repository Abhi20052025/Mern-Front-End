import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Read = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  // On component mount, fetch users
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users");
        const result = await response.json();

        if (!response.ok) {
          setError(result.error || "Failed to fetch data");
          return;
        }

        setData(result);
        setError("");
      } catch (err) {
        setError("Failed to fetch data");
        console.error(err);
      }
    };

    fetchData();
  }, []);

  // Delete user by ID
  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/users/${id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to delete");
        return;
      }

      setError("Deleted Successfully");

      setTimeout(() => {
        setError("");
        // Refresh user list after deletion
        const fetchData = async () => {
          try {
            const response = await fetch("http://localhost:5000/api/users");
            const result = await response.json();
            if (response.ok) setData(result);
          } catch (err) {
            console.error(err);
          }
        };
        fetchData();
      }, 800);
    } catch (err) {
      setError("Something went wrong!");
      console.error(err);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">All Users</h2>

      {error && <p className="text-center text-danger fw-bold">{error}</p>}

      <div className="row">
        {data.length === 0 && !error && (
          <p className="text-center">No users found.</p>
        )}

        {data.map((ele) => (
          <div className="col-md-4 col-sm-6 mb-4" key={ele._id}>
            <div className="card shadow-sm border-dark">
              <div className="card-body text-center">
                <h5 className="card-title">{ele.name}</h5>
                <p className="card-text text-secondary">{ele.email}</p>
                <p className="card-text text-muted">Age: {ele.age}</p>

                <div className="d-flex justify-content-between mt-3">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(ele._id)}
                  >
                    Delete
                  </button>

                  <Link
                    to={`/edit/${ele._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Read;
