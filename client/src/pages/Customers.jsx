import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Customers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");


  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
  });

  const [statistics, setStatistics] = useState({
    totalCustomers: 0,
    totalLeads: 0,
    totalTasks: 0,
    completedTasks: 0,
  });

  // Fetch customers
  const fetchCustomers = async () => {
    try {
      const response = await API.get("/customers");
      setCustomers(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to fetch customers"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch dashboard statistics
  const fetchStatistics = async () => {
    try {
      const response = await API.get("/dashboard");
      setStatistics(response.data.statistics);
    } catch (error) {
      console.error("Dashboard statistics could not be loaded");
    }
  };

  useEffect(() => {
    fetchCustomers();
    fetchStatistics();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update customer
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await API.put(`/customers/${editingId}`, form);
        setMessage("Customer updated successfully!");
      } else {
        await API.post("/customers", form);
        setMessage("Customer added successfully!");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        address: "",
      });

      setEditingId(null);

      await fetchCustomers();
      await fetchStatistics();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // Edit customer
  const handleEdit = (customer) => {
    setEditingId(customer._id);

    setForm({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      company: customer.company || "",
      address: customer.address || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete customer
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/customers/${id}`);
      setMessage("Customer deleted successfully!");

      await fetchCustomers();
      await fetchStatistics();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete customer"
      );
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      address: "",
    });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };




  const filteredCustomers = customers.filter((customer) =>
  [customer.name, customer.email, customer.company]
    .some((value) =>
      value?.toLowerCase().includes(search.toLowerCase())
    )
);



  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">CRM Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-slate-200"
        >
          Logout
        </button>
      </nav>

      <main className="max-w-7xl mx-auto p-6">


         <div className="flex gap-6 mb-6 font-semibold text-blue-700">
          <Link to="/customers">Customers</Link>
          <Link to="/leads">Leads</Link>
          <Link to="/tasks">Tasks</Link>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Welcome to your CRM!
        </h2>

          



        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {[
            {
              title: "Customers",
              value: statistics.totalCustomers,
            },
            {
              title: "Leads",
              value: statistics.totalLeads,
            },
            {
              title: "Total Tasks",
              value: statistics.totalTasks,
            },
            {
              title: "Completed Tasks",
              value: statistics.completedTasks,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p className="text-slate-500">{item.title}</p>
              <h3 className="text-3xl font-bold text-blue-700 mt-2">
                {item.value ?? 0}
              </h3>
            </div>
          ))}

        </div>

        {/* Customer Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-xl font-bold mb-5">
            {editingId ? "Update Customer" : "Add New Customer"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                name="name"
                placeholder="Customer Name"
                value={form.name}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg w-full"
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg w-full"
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg w-full"
              />

              <input
                name="company"
                placeholder="Company"
                value={form.company}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg w-full"
              />

              <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                className="border p-3 rounded-lg w-full md:col-span-2"
              />

            </div>

            <div className="flex gap-3 mt-5">

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                {editingId ? "Update Customer" : "Add Customer"}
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
            <p className="mt-4 text-blue-700 font-medium" role="status">
              {message}
            </p>
          )}

        </div>

        {/* Customer List */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-5">
            Customer Records
          </h2>

          <input
  type="text"
  placeholder="Search by name, email or company..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="border p-3 rounded-lg w-full mb-5"
/>



          {loading ? (
            <p>Loading customers...</p>
          ) : customers.length === 0 ? (
            <p className="text-slate-500">
              No customers found. Add your first customer above!
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left border-collapse">

                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Company</th>
                    <th className="p-3">Address</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredCustomers.map((customer) => (

                    <tr key={customer._id} className="border-b">

                      <td className="p-3">{customer.name}</td>
                      <td className="p-3">{customer.email}</td>
                      <td className="p-3">{customer.phone}</td>
                      <td className="p-3">{customer.company}</td>
                      <td className="p-3">{customer.address}</td>

                      <td className="p-3">
                        <div className="flex gap-2">

                          <button
                            onClick={() => handleEdit(customer)}
                            className="bg-amber-500 text-white px-3 py-1 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(customer._id)}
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

      </main>
    </div>
  );
}

export default Customers;
