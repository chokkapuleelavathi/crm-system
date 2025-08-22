import React, { useState } from "react";
import { useCRM } from "../context/CRMContext";

const Customers = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCRM();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const handleAdd = () => {
    if (name && email) {
      addCustomer({ id: Date.now(), name, email });
      setName("");
      setEmail("");
    }
  };

  const handleEdit = (cust) => {
    setEditId(cust.id);
    setEditName(cust.name);
    setEditEmail(cust.email);
  };

  const handleSave = () => {
    if (editName && editEmail) {
      updateCustomer(editId, { name: editName, email: editEmail });
      setEditId(null);
      setEditName("");
      setEditEmail("");
    }
  };

  const filteredCustomers = customers.filter(
    (cust) =>
      cust.name.toLowerCase().includes(search.toLowerCase()) ||
      cust.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Customers</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      {/* Add Customer */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded w-1/3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded w-1/3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Customers List */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map((cust) => (
            <tr key={cust.id}>
              <td className="border p-2">
                {editId === cust.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border p-1 rounded w-full"
                  />
                ) : (
                  cust.name
                )}
              </td>
              <td className="border p-2">
                {editId === cust.id ? (
                  <input
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="border p-1 rounded w-full"
                  />
                ) : (
                  cust.email
                )}
              </td>
              <td className="border p-2 flex gap-2">
                {editId === cust.id ? (
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-2 py-1 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(cust)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => deleteCustomer(cust.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {filteredCustomers.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center p-4 text-gray-500">
                No Customers Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;
