import React from "react";

function StudentItem({ student, index, onDelete }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <strong>{student.name}</strong> — {student.email}
      <button
        style={{ backgroundColor: "red", color: "white", marginLeft: "10px" }}
        onClick={() => onDelete(index)}
      >
        Delete
      </button>
    </div>
  );
}

export default StudentItem;
