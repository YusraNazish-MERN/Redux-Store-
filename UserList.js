import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser } from "./userSlice";

function UserList() {
  const dispatch = useDispatch();
  // IMPORTANT: the key in store.js is "users", so select state.users
  const { users, loading, error } = useSelector((state) => state.users);
  const [name, setName] = useState("");

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addUser({ name })); // JSON Server will add an id
    setName("");
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>User List</h2>

      <form onSubmit={handleAddUser} style={{ marginBottom: 12 }}>
        <input
          type="text"
          value={name}
          placeholder="Enter user name"
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button type="submit">Add User</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <ul>
        {users.length ? (
          users.map((u) => <li key={u.id}>{u.name}</li>)
        ) : (
          <p>No users found</p>
        )}
      </ul>
    </div>
  );
}

export default UserList;
