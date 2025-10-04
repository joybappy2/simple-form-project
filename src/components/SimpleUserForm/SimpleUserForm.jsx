import React, { useState } from "react";

const SimpleUserForm = ({ persons, setPersons }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const person = {
      name,
      email,
      age,
    };

    if (name.length <= 0) {
      setError("Name Can Not Be Empty!");
      return;
    }
    if (email.length <= 0) {
      setError("Email Can Not Be Empty!");
      return;
    }
    if (age <= 0) {
      setError("Age Can Not Be 0!");
      return;
    } else {
      setError("");
    }

    const newPersons = [...persons, person];
    setPersons(newPersons);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label className="">Name </label>
      <br />
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <label className="">Email</label>
      <br />
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <label className="">Age</label>
      <br />
      <input
        type="number"
        name="age"
        placeholder="Enter Age"
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <button className="btn btn-primary mt-5">Submit</button>

      <p className="text-xs text-red-600 mt-5">{error}</p>
    </form>
  );
};

export default SimpleUserForm;
