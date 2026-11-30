import StudentCard from './StudentCard';

export default function StudentList({ students, searching, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <p className="empty">
        {searching
          ? 'No students match your search.'
          : 'No students yet. Register the first student using the form.'}
      </p>
    );
  }
  return (
    <div className="list">
      {students.map((s) => (
        <StudentCard key={s.id} student={s} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
