import React from "react";
import StudentItem from "./StudentItem";

function StudentList({ students, onDelete }) {
  return (
    <div>
      <h3>Student list</h3>
      {students.length === 0 ? (
        <p>No students in the list</p>
      ) : (
        students.map((student, index) => (
          <StudentItem
            key={index}
            student={student}
            index={index}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default StudentList;
