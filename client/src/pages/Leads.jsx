import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
    source: "",
    status: "new"
  };

  const [form, setForm] = useState(emptyForm);

  // GET LEADS
  const fetchLeads = async () => {
    try {
      const response = await API.get("/leads");
      setLeads(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to fetch leads"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ADD OR UPDATE LEAD
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await API.put(`/leads/${editingId}`, form);
        setMessage("Lead updated successfully!");
      } else {
        await API.post("/leads", form);
        setMessage("Lead added successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchLeads();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // EDIT LEAD
  const handleEdit = (lead) => {
    setEditingId(lead._id);

    setForm({
      name: lead.name || "",
      email: lead.email || "",
      phone: lead.phone || "",
      company: lead.company || "",
      source: lead.source || "",
      status: lead.status || "new"
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE LEAD
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) {
      return;
    }

    try {
      await API.delete(`/leads/${id}`);
      setMessage("Lead deleted successfully!");
      await fetchLeads();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete lead"
      );
    }
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
  };

  // SEARCH
  const filteredLeads = leads.filter((lead) =>
    [lead.name, lead.email, lead.company, lead.status]
      .some((value) =>
        value?.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-7xl mx-auto">


  <div className="flex gap-6 mb-6 font-semibold text-blue-700">
    <Link to="/customers">Customers</Link>
    <Link to="/leads">Leads</Link>
    <Link to="/tasks">Tasks</Link>
  </div>

  

        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Lead Management
        </h1>

        {/* LEAD FORM */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-xl font-bold mb-5">
            {editingId ? "Update Lead" : "Add New Lead"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                name="name"
                placeholder="Lead Name"
                value={form.name}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="company"
                placeholder="Company"
                value={form.company}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              />

              <input
                name="source"
                placeholder="Lead Source"
                value={form.source}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>

            </div>

            <div className="flex gap-3 mt-5">

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                {editingId ? "Update Lead" : "Add Lead"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-slate-500 text-white px-6 py-3 rounded-lg"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

          {message && (
            <p className="mt-4 text-blue-700 font-medium">
              {message}
            </p>
          )}

        </div>

        {/* LEAD LIST */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-5">
            Lead Records
          </h2>

          <input
            placeholder="Search leads by name, email, company or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded-lg w-full mb-5"
          />

          {loading ? (
            <p>Loading leads...</p>
          ) : filteredLeads.length === 0 ? (
            <p className="text-slate-500">No leads found.</p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Company</th>
                    <th className="p-3">Source</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead._id} className="border-b">

                      <td className="p-3">{lead.name}</td>
                      <td className="p-3">{lead.email}</td>
                      <td className="p-3">{lead.phone}</td>
                      <td className="p-3">{lead.company}</td>
                      <td className="p-3">{lead.source}</td>
                      <td className="p-3 capitalize">{lead.status}</td>

                      <td className="p-3">
                        <div className="flex gap-2">

                          <button
                            onClick={() => handleEdit(lead)}
                            className="bg-amber-500 text-white px-3 py-1 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(lead._id)}
                            className="bg-red-600 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Leads;
