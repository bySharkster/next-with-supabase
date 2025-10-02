import { TaskCard } from "@/components/molecules/task-card";
import type { Task } from "@/types/task.types";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

interface TodoPageProps {
  params: Promise<{ id: string }>;
}

export default async function TodoPage({ params }: TodoPageProps) {
  const { id } = await params;

  const db = await createClient();

  const { data: todo } = (await db.from("todos").select().eq("id", id).single()) as {
    data: Task | null;
  };

  if (!todo || todo === null) {
    return <div><h1>Task not found</h1><p>See other tasks <Link href="/">here</Link></p></div>;
  }

  return (
    <div className="grid min-h-screen place-items-center p-8 pb-20 sm:p-20">
      <main className="w-full max-w-2xl row-start-2">
        <TaskCard task={todo} />
      </main>
    </div>
  );
}
