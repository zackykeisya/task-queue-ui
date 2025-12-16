import { useState, useCallback } from "react";
import useTaskSocket from "./hooks/useTaskSocket";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("connecting");

  const handleSocketEvent = useCallback((event) => {
    if (event.type === "TASK_CREATED") {
      setTasks(prev => [...prev, event.payload]);
    }

    if (event.type === "TASK_UPDATED") {
      setTasks(prev =>
        prev.map(t => t.id === event.payload.id ? event.payload : t)
      );
    }
  }, []);

  useTaskSocket(handleSocketEvent, setConnectionStatus);

  const addOrUpdateTask = (task) => {
    setTasks(prev => {
      const exists = prev.find(t => t.id === task.id);
      return exists
        ? prev.map(t => (t.id === task.id ? task : t))
        : [...prev, task];
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Task Queue Monitor
          </h1>
          <p className="text-gray-600">
            Realtime background task monitoring
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="font-semibold mb-4">Statistics</h2>
              <div className="grid grid-cols-3 gap-4 text-center">
                <Stat label="Total" value={tasks.length} />
                <Stat label="Progress" value={tasks.filter(t => t.status === "progress").length} />
                <Stat label="Done" value={tasks.filter(t => t.status === "done").length} />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <TaskForm onTaskChange={addOrUpdateTask} />
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
            <TaskList tasks={tasks} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-gray-100 rounded-lg p-3">
      <div className="text-2xl font-bold text-blue-600">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
