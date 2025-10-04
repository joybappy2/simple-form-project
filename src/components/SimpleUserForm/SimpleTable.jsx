import React from "react";

const SimpleTable = ({ persons }) => {
  return (
    <table className="mt-5 table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
        </tr>
      </thead>
      <tbody>
        {persons.map((person, idx) => (
          <tr key={idx}>
            <td>{person.name}</td>
            <td>{person.email}</td>
            <td>{person.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SimpleTable;
