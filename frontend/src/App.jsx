import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.DEV
  ? "http://localhost:5000/tasks"
  : "/tasks"; // Use relative API path in production
function App() {
  const [tasks, setTasks] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    completionRate: 0,
    productivityInsight: ""
  });

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: ""
  });

  const loadData = async () => {
    try {
      const taskResponse = await axios.get(API_URL);
      const analyticsResponse = await axios.get(`${API_URL}/analytics`);

      setTasks(taskResponse.data);
      setAnalytics(analyticsResponse.data);
    } catch (error) {
      console.error("Failed to load data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const addTask = async (event) => {
    event.preventDefault();

    try {
      await axios.post(API_URL, form);

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: ""
      });

      await loadData();
    } catch (error) {
      console.error("Failed to add task:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await loadData();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  const completeTask = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}`, { status: "Completed" });
      await loadData();
    } catch (error) {
      console.error("Failed to complete task:", error);
    }
  };

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Cloud Task Manager ☁️
          </span>
        </div>
      </nav>

      <main className="container py-4">

        <div className="mb-4">
          <h1>Dashboard</h1>
          <p className="text-muted">
            Manage your tasks and monitor your progress.
          </p>
        </div>

        <div className="row g-3 mb-4">
          <AnalyticsCard
            title="Total Tasks"
            value={analytics.totalTasks} />

          <AnalyticsCard
            title="Completed"
            value={analytics.completedTasks} />

          <AnalyticsCard
            title="Pending"
            value={analytics.pendingTasks} />

          <AnalyticsCard
            title="Completion"
            value={`${Math.round(analytics.completionRate)}%`} />
        </div>

        <div className="alert alert-info mb-4">
          <strong>Productivity insight: </strong>
          {analytics.productivityInsight || "Add some tasks to get started."}
        </div>

        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="h4 mb-3">Add New Task</h2>

            <form onSubmit={addTask}>
              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label">
                    Title
                  </label>

                  <input
                    className="form-control"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Priority
                  </label>

                  <select
                    className="form-select"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange} >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div className="col-md-8">
                  <label className="form-label">
                    Description
                  </label>

                  <input
                    className="form-control"
                    name="description"
                    value={form.description}
                    onChange={handleChange} />
                </div>

                <div className="col-md-4">
                  <label className="form-label">
                    Due Date
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    name="dueDate"
                    value={form.dueDate}
                    onChange={handleChange} />
                </div>

                <div className="col-12">
                  <button className="btn btn-primary">
                    Add Task
                  </button>
                </div>

              </div>
            </form>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h4 mb-3">My Tasks</h2>

            {tasks.length === 0 ? (
              <p className="text-muted">
                No tasks available.
              </p>
            ) : (
              tasks.map(task => (
                <div
                  key={task._id}
                  className="border rounded p-3 mb-3" >
                  <div className="d-flex justify-content-between">
                    <div>
                      <h3 className="h5">
                        {task.title}
                      </h3>

                      <p className="mb-2 text-muted">
                        {task.description}
                      </p>

                      <span className="badge bg-secondary me-2">
                        {task.status}
                      </span>

                      <span className="badge bg-primary">
                        {task.priority}
                      </span>
                    </div>

                    <div className="d-flex gap-2">
                      {task.status !== "Completed" && (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => completeTask(task._id)} >
                          Complete
                        </button>
                      )}
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => deleteTask(task._id)} >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>

              ))
            )}

          </div>
        </div>
      </main >
    </div >
  );
}

function AnalyticsCard({ title, value }) {
  return (
    <div className="col-6 col-lg-3">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <p className="text-muted mb-1">{title}</p>
          <h2 className="mb-0">{value}</h2>
        </div>
      </div>
    </div>
  );
}

export default App;