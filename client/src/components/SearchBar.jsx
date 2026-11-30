export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      type="search"
      placeholder="Search by name, roll number, email or course"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search students"
    />
  );
}
