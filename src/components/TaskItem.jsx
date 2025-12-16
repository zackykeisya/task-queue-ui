const colors = {
  waiting: "bg-gray-200 text-gray-700",
  progress: "bg-yellow-200 text-yellow-800 animate-pulse",
  done: "bg-green-200 text-green-800"
};

export default function TaskItem({ task }) {
  return (
    <div className="flex justify-between items-center border rounded-lg p-4">
      <div>
        <div className="font-medium">{task.filename}</div>
        <div className="text-xs text-gray-400">{task.id.slice(0, 8)}</div>
      </div>

      <span className={`px-3 py-1 rounded-full text-sm ${colors[task.status]}`}>
        {task.status}
      </span>
    </div>
  );
}
