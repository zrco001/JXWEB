"use client";

import { useRouter } from "next/navigation";

export default function MarkReadButton({ id }: { id: number }) {
  const router = useRouter();

  async function markRead() {
    await fetch(`/api/contacts/${id}/read`, { method: "PATCH" });
    router.refresh();
  }

  return (
    <button onClick={markRead} className="text-xs text-blue-600 hover:underline">
      標為已讀
    </button>
  );
}
