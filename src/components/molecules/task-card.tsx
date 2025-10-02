import type { Task } from "@/types/task.types";

export const TaskCard = ({ task }: { task: Task }) => {
  return (
    <div className="w-full max-w-2xl">
      <div className="space-y-4 rounded-lg border border-gray-200/70 bg-white/60 p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{task.title}</h2>
        <p className="text-gray-600">{task.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
            {task.status}
          </span>
          <button
            type="button"
            className="rounded bg-blue-500 px-4 py-2 font-medium text-white hover:bg-blue-600 transition-colors"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};
