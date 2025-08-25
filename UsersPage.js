// src/features/users/UsersPage.js
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "./userSlice";
import UserList from "./UserList";

const UsersPage = () => {
  const [name, setName] = useState("");
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.users); // ✅ fixed selector

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(addUser({ name }));
      setName("");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Users Page</h1>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter user name"
          className="border px-2 py-1 mr-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add User
        </button>
      </form>

      {loading && <p>Processing...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      <UserList />
    </div>
  );
};

export default UsersPage;
