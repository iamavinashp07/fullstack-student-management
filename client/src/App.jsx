import { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import SearchBar from './components/SearchBar';
import * as api from './api';

export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0); // change this number to reload the list

  // Load students from the API whenever the search text changes (with a short delay)
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      setLoading(true);
      api
        .getStudents(query.trim())
        .then((data) => {
          if (cancelled) return;
          setStudents(data.students);
          setError('');
        })
        .catch(() => {
          if (!cancelled) setError('Could not load students. Check that the server is running.');
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, refresh]);

  // Throws on failure so the form can show the server's message
  const saveStudent = async (data) => {
    if (data.id) await api.updateStudent(data.id, data);
    else await api.createStudent(data);
    setEditing(null);
    setRefresh((n) => n + 1);
  };

  const deleteStudent = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    try {
      await api.deleteStudent(id);
      if (editing && editing.id === id) setEditing(null);
      setRefresh((n) => n + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>{students.length} {query.trim() ? 'matching' : 'registered'}</p>
      </header>

      <main className="layout">
        <StudentForm editing={editing} onSave={saveStudent} onCancel={() => setEditing(null)} />

        <section>
          <SearchBar value={query} onChange={setQuery} />
          {error && <p className="banner" role="alert">{error}</p>}
          {loading && students.length === 0 && !error ? (
            <p className="empty">Loading students...</p>
          ) : (
            <StudentList
              students={students}
              searching={query.trim() !== ''}
              onEdit={setEditing}
              onDelete={deleteStudent}
            />
          )}
        </section>
      </main>
    </div>
  );
}
