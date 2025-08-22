import React, { useState } from "react";
import { useCRM } from "../context/CRMContext";

const Leads = () => {
  const { leads, addLead, updateLead, deleteLead } = useCRM();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Open");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editStatus, setEditStatus] = useState("Open");

  // Add Lead
  const handleAdd = () => {
    if (name && email) {
      addLead({ id: Date.now(), name, email, status });
      setName("");
      setEmail("");
      setStatus("Open");
    }
  };

  // Edit Lead
  const handleEdit = (lead) => {
    setEditId(lead.id);
    setEditName(lead.name);
    setEditEmail(lead.email);
    setEditStatus(lead.status);
  };

  // Save Lead
  const handleSave = () => {
    if (editName && editEmail) {
      updateLead(editId, { name: editName, email: editEmail, status: editStatus });
      setEditId(null);
      setEditName("");
      setEditEmail("");
      setEditStatus("Open");
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || lead.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>

      {/* Search & Filter */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-1/2"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* Add Lead */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded w-1/4"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded w-1/4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          className="border p-2 rounded w-1/4"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Leads List */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeads.map((lead) => (
            <tr key={lead.id}>
              <td className="border p-2">
                {editId === lead.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border p-1 rounded w-full"
                  />
                ) : (
                  lead.name
                )}
              </td>
              <td className="border p-2">
                {editId === lead.id ? (
                  <input
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="border p-1 rounded w-full"
                  />
                ) : (
                  lead.email
                )}
              </td>
              <td className="border p-2">
                {editId === lead.id ? (
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="border p-1 rounded"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                  </select>
                ) : (
                  lead.status
                )}
              </td>
              <td className="border p-2 flex gap-2">
                {editId === lead.id ? (
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-2 py-1 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(lead)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => deleteLead(lead.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {filteredLeads.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No Leads Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Leads;
