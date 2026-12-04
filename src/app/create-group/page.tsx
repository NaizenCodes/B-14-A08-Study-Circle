"use client";
import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function CreateGroupPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    maxMembers: 10,
    location: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) {
      toast.error("Please login first");
      return;
    }

    setLoading(true);
    try {
      await apiFetch("/groups", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          userEmail: session.user.email,
          userName: session.user.name,
          members: [],
          createdAt: new Date().toISOString(),
        }),
      });
      toast.success("Group created successfully!");
      router.push("/my-groups");
    } catch (err: any) {
      toast.error(err.message || "Failed to create group");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Create New Group</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Group Name"
          className="input input-bordered w-full"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          className="textarea textarea-bordered w-full"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Max Members"
          className="input input-bordered w-full"
          value={form.maxMembers}
          onChange={(e) => setForm({ ...form, maxMembers: +e.target.value })}
        />
        <input
          type="text"
          placeholder="Location"
          className="input input-bordered w-full"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <input
          type="url"
          placeholder="Image URL"
          className="input input-bordered w-full"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <button className="btn btn-primary w-full" disabled={loading}>
          {loading ? "Creating..." : "Create Group"}
        </button>
      </form>
    </div>
  );
}