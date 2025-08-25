import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser, updateUser, deleteUser } from "./features/users/userSlice";

function App() {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      dispatch(updateUser({ id: editId, ...form }));
      setEditId(null);
    } else {
      dispatch(addUser(form));
    }
    setForm({ name: "", email: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management (CRUD)</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <button type="submit">{editId ? "Update User" : "Add User"}</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} ({u.email})
              <button onClick={() => { setForm({ name: u.name, email: u.email }); setEditId(u.id); }}>
                Edit
              </button>
              <button onClick={() => dispatch(deleteUser(u.id))}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
