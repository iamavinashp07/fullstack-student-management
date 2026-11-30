const pool = require('../config/db');

// Checks the request body. Returns an error message, or null if everything is valid.
function validate(body) {
  const { name, roll_no, email, phone, course } = body;
  if (!name || !roll_no || !email || !phone || !course)
    return 'name, roll_no, email, phone and course are all required.';
  if (!/^[A-Za-z ]{2,}$/.test(name.trim()))
    return 'name must contain letters and spaces only.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return 'email is not valid.';
  if (!/^\d{10}$/.test(String(phone).trim()))
    return 'phone must be exactly 10 digits.';
  return null;
}

function handleError(res, err) {
  if (err.code === 'ER_DUP_ENTRY')
    return res.status(409).json({ message: 'roll_no or email already exists.' });
  console.error(err);
  return res.status(500).json({ message: 'Server error.', error: err.message });
}

// CREATE: POST /api/students
exports.createStudent = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });

  const { name, roll_no, email, phone, course } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO students (name, roll_no, email, phone, course) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), roll_no.trim(), email.trim(), String(phone).trim(), course.trim()]
    );
    res.status(201).json({ message: 'Student registered.', id: result.insertId });
  } catch (err) {
    handleError(res, err);
  }
};

// READ ALL: GET /api/students  (optional ?search=text)
exports.getStudents = async (req, res) => {
  try {
    const search = req.query.search ? `%${req.query.search}%` : '%';
    const [rows] = await pool.query(
      `SELECT * FROM students
       WHERE name LIKE ? OR roll_no LIKE ? OR email LIKE ? OR course LIKE ?
       ORDER BY id`,
      [search, search, search, search]
    );
    res.json({ count: rows.length, students: rows });
  } catch (err) {
    handleError(res, err);
  }
};

// READ ONE: GET /api/students/:id
exports.getStudentById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Student not found.' });
    res.json(rows[0]);
  } catch (err) {
    handleError(res, err);
  }
};

// UPDATE: PUT /api/students/:id
exports.updateStudent = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });

  const { name, roll_no, email, phone, course } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE students SET name=?, roll_no=?, email=?, phone=?, course=? WHERE id=?',
      [name.trim(), roll_no.trim(), email.trim(), String(phone).trim(), course.trim(), req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student updated.' });
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE: DELETE /api/students/:id
exports.deleteStudent = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted.' });
  } catch (err) {
    handleError(res, err);
  }
};
