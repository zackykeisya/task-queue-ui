import { useState } from "react";

export default function TaskForm({ onTaskChange }) {
  const [loading, setLoading] = useState(false);
  const [filename, setFilename] = useState("");

  const createTask = () => {
    if (!filename) return;

    setLoading(true);

    const task = {
      id: crypto.randomUUID(),
      filename,
      status: "waiting"
    };

    // ⬇️ MUNCUL SAAT KLIK
    onTaskChange(task);

    // simulate worker
    setTimeout(() => {
      onTaskChange({ ...task, status: "progress" });
    }, 1500);

    setTimeout(() => {
      onTaskChange({ ...task, status: "done" });
      setLoading(false);
    }, 3500);

    setFilename("");
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Create Task</h3>

      <input
        value={filename}
        onChange={e => setFilename(e.target.value)}
        placeholder="example.zip"
        className="w-full border rounded-lg px-4 py-2"
      />

      <button
        onClick={createTask}
        disabled={loading}
        className="w-full py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Create New Task"}
      </button>
    </div>
  );
}
