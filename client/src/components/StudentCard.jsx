export default function StudentCard({ student, onEdit, onDelete }) {
  return (
    <article className="card">
      <div>
        <h3>{student.name}</h3>
        <p className="muted">Roll No: {student.roll_no}</p>
        <p>{student.email}</p>
        <p>{student.phone}</p>
        <p className="course">{student.course}</p>
      </div>
      <div className="card-actions">
        <button className="btn small" onClick={() => onEdit(student)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(student.id)}>Delete</button>
      </div>
    </article>
  );
}
