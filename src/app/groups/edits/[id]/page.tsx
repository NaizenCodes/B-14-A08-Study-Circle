"use client";

import { Suspense, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

function EditGroupContent() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [form, setForm] = useState({
    name: "",
    description: "",
    maxMembers: 10,
    location: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;

    apiFetch(`/groups/${id}`)
      .then((group) => {
        // Only allow the creator to edit
        if (session?.user?.email && group.userEmail !== session.user.email) {
          toast.error("You can only edit your own groups");
          router.push("/my-groups");
          return;
        }

        setForm({
          name: group.name || "",
          description: group.description || "",
          maxMembers: group.maxMembers || 10,
          location: group.location || "",
          image: group.image || "",
        });
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load group");
        router.push("/my-groups");
      })
      .finally(() => setLoading(false));
  }, [id, session, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await apiFetch(`/groups/${id}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      toast.success("Group updated successfully!");
      router.push("/my-groups");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update group");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Edit Group</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Group Name</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Description</span>
          </label>
          <textarea
            className="textarea textarea-bordered w-full h-32"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Max Members</span>
            </label>
            <input
              type="number"
              min="2"
              className="input input-bordered w-full"
              value={form.maxMembers}
              onChange={(e) =>
                setForm({ ...form, maxMembers: Number(e.target.value) })
              }
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Location</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Image URL</span>
          </label>
          <input
            type="url"
            className="input input-bordered w-full"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {form.image && (
          <div className="mt-2">
            <img
              src={form.image}
              alt="Preview"
              className="w-full h-48 object-cover rounded-xl border"
            />
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="btn btn-primary flex-1"
            disabled={saving}
          >
            {saving ? (
              <>
                <span className="loading loading-spinner"></span>
                Saving...
              </>
            ) : (
              "Update Group"
            )}
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => router.back()}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EditGroupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-[60vh]">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      }
    >
      <EditGroupContent />
    </Suspense>
  );
}
