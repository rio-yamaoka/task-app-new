"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Task } from "@/types/task";
import { useRouter } from "next/navigation";

export default function TaskPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();

  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("tasks");
    if (!data) return;

    const tasks: Task[] = JSON.parse(data);

    const found = tasks.find((t) => t.id === id);
    if (found) setTask(found);
  }, [id]);

  if (!task) return <p>タスクが選択されていません</p>;

  return (
    <div className="p-4">
      <button
        onClick={() => router.push("/")}
        className="mb-4 text-blue-500 text-sm"
      >
        ← 戻る
      </button>
      <h1 className="text-xl font-bold">{task.title}</h1>
      <p className="text-gray-600">{task.description}</p>
      <p className="text-sm text-gray-400">{task.dueDate}</p>
    </div>
  );
}
