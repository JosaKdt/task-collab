import React from "react";

type Task = {
  id: number;
  title: string;
  status: "Pending" | "In Progress" | "Completed";
};

const taskStatusColors: Record<Task["status"], string> = {
  "Pending": "bg-yellow-100 text-yellow-800",
  "In Progress": "bg-blue-100 text-blue-800",
  "Completed": "bg-green-100 text-green-800",
};

const Dashboard: React.FC = () => {
  const tasks: Task[] = [
    { id: 1, title: "Design Homepage", status: "In Progress" },
    { id: 2, title: "Setup Backend", status: "Pending" },
    { id: 3, title: "Integrate Auth", status: "Completed" },
    { id: 4, title: "Create Dashboard", status: "In Progress" },
    { id: 5, title: "Deploy App", status: "Pending" },
  ];

  return (
    <main className="p-6 flex-1 overflow-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Tasks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-2xl transition cursor-pointer"
          >
            <h3 className="font-semibold text-gray-800 text-lg">{task.title}</h3>
            <span
              className={`mt-2 inline-block px-3 py-1 rounded-full text-sm font-medium ${taskStatusColors[task.status]}`}
            >
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Dashboard;
