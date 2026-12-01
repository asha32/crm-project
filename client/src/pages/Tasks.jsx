import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const emptyForm = {
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    status: "pending"
  };

  const [form, setForm] = useState(emptyForm);

  // GET TASKS
  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to fetch tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ADD OR UPDATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await API.put(`/tasks/${editingId}`, form);
        setMessage("Task updated successfully!");
      } else {
        await API.post("/tasks", form);
        setMessage("Task added successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchTasks();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // EDIT TASK
  const handleEdit = (task) => {
    setEditingId(task._id);

    setForm({
      title: task.title || "",
      description: task.description || "",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
      priority: task.priority || "medium",
      status: task.status || "pending"
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);
      setMessage("Task deleted successfully!");
      await fetchTasks();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete task"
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
  const filteredTasks = tasks.filter((task) =>
    [task.title, task.description, task.priority, task.status]
      .some((value) =>
        value?.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-7xl mx-auto">


          {/* PAGE NAVIGATION */}
  <div className="flex gap-6 mb-6 font-semibold text-blue-700">
    <Link to="/customers">Customers</Link>
    <Link to="/leads">Leads</Link>
    <Link to="/tasks">Tasks</Link>
  </div>

  

        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Task Management
        </h1>

        {/* TASK FORM */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-xl font-bold mb-5">
            {editingId ? "Update Task" : "Add New Task"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                name="title"
                placeholder="Task Title"
                value={form.title}
                onChange={handleChange}
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="dueDate"
                type="date"
                value={form.dueDate}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              />

              <textarea
                name="description"
                placeholder="Task Description"
                value={form.description}
                onChange={handleChange}
                className="border p-3 rounded-lg md:col-span-2"
              />

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

            </div>

            <div className="flex gap-3 mt-5">

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                {editingId ? "Update Task" : "Add Task"}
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

        {/* TASK LIST */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-5">
            Task Records
          </h2>

          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded-lg w-full mb-5"
          />

          {loading ? (
            <p>Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="text-slate-500">No tasks found.</p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3">Title</th>
                    <th className="p-3">Description</th>
                    <th className="p-3">Due Date</th>
                    <th className="p-3">Priority</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTasks.map((task) => (
                    <tr key={task._id} className="border-b">

                      <td className="p-3">{task.title}</td>
                      <td className="p-3">{task.description}</td>

                      <td className="p-3">
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString()
                          : "Not set"}
                      </td>

                      <td className="p-3 capitalize">
                        {task.priority}
                      </td>

                      <td className="p-3 capitalize">
                        {task.status}
                      </td>

                      <td className="p-3">
                        <div className="flex gap-2">

                          <button
                            onClick={() => handleEdit(task)}
                            className="bg-amber-500 text-white px-3 py-1 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(task._id)}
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

export default Tasks;
