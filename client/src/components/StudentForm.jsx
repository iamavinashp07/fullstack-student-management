import { useState, useEffect } from 'react';

const COURSES = ['B.Tech CSE', 'B.Tech ECE', 'B.Tech ME', 'BCA', 'MCA', 'MBA'];
const EMPTY = { name: '', roll_no: '', email: '', phone: '', course: '' };

export default function StudentForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  // Fill the form when "Edit" is clicked, clear it otherwise
  useEffect(() => {
    setForm(editing || EMPTY);
    setErrors({});
    setServerError('');
  }, [editing]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    else if (!/^[A-Za-z ]{2,}$/.test(form.name.trim()))
      e.name = 'Use letters and spaces only (min 2 letters).';

    if (!form.roll_no.trim()) e.roll_no = 'Roll number is required.';

    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = 'Enter a valid email address.';

    if (!String(form.phone).trim()) e.phone = 'Phone number is required.';
    else if (!/^\d{10}$/.test(String(form.phone).trim()))
      e.phone = 'Phone number must be 10 digits.';

    if (!form.course) e.course = 'Please select a course.';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSave({
        id: form.id,
        name: form.name.trim(),
        roll_no: form.roll_no.trim(),
        email: form.email.trim(),
        phone: String(form.phone).trim(),
        course: form.course,
      });
      setForm(EMPTY);
    } catch (err) {
      setServerError(err.message); // e.g. "roll_no or email already exists."
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2>{form.id ? 'Edit student' : 'Register student'}</h2>

      <label>
        Full name
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>

      <label>
        Roll number
        <input name="roll_no" value={form.roll_no} onChange={handleChange} />
        {errors.roll_no && <span className="error">{errors.roll_no}</span>}
      </label>

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>

      <label>
        Phone
        <input name="phone" inputMode="numeric" maxLength={10} value={form.phone} onChange={handleChange} />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </label>

      <label>
        Course
        <select name="course" value={form.course} onChange={handleChange}>
          <option value="">Select a course</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.course && <span className="error">{errors.course}</span>}
      </label>

      {serverError && <p className="banner" role="alert">{serverError}</p>}

      <div className="form-actions">
        <button className="btn" type="submit" disabled={saving}>
          {saving ? 'Saving...' : form.id ? 'Save changes' : 'Register student'}
        </button>
        {form.id && (
          <button className="btn ghost" type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
