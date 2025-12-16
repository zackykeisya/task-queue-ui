import TaskItem from "./TaskItem";

export default function TaskList({ tasks }) {
  if (!tasks.length) {
    return <p className="text-gray-400 text-center">No tasks yet</p>;
  }

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
