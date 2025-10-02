import { AddTask } from "@/components/molecules/add-task";
import { TaskCard } from "@/components/molecules/task-card";
import type { Task } from "@/types/task.types";

import { createClient } from "@/utils/supabase/server";

export default async function Home() {
  const db = await createClient();

  const { data: todos } = (await db.from("todos").select()) as {
    data: Task[] | null;
  };

  if (!todos || todos.length === 0) {
    return <div>No tasks available</div>;
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start ">
        <div className="flex flex-col gap-[8px] items-start container mx-auto sm:mx-0">
          <h1 className="text-[2em] font-semibold">Today's Tasks</h1>
          {todos.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
          <AddTask />
        </div>
      </main>
    </div>
  );
}
