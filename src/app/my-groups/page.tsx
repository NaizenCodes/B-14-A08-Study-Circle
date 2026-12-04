"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import { authClient } from "../../lib/auth-client";
import toast from "react-hot-toast";
import Link from "next/link";

export default function MyGroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (!session?.user?.email) return;
    apiFetch(`/my-groups/${session.user.email}`)
      .then(setGroups)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [session]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this group?")) return;
    try {
      await apiFetch(`/groups/${id}`, { method: "DELETE" });
      setGroups((prev) => prev.filter((g) => g._id !== id));
      toast.success("Group deleted");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Groups</h1>
        <Link href="/create-group" className="btn btn-primary">
          Create New Group
        </Link>
      </div>

      {groups.length === 0 ? (
        <p className="text-center text-gray-500">You haven't created any groups yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((group) => (
            <div key={group._id} className="card bg-base-100 shadow-xl">
              {group.image && (
                <figure>
                  <img src={group.image} alt={group.name} className="h-48 w-full object-cover" />
                </figure>
              )}
              <div className="card-body">
                <h2 className="card-title">{group.name}</h2>
                <p className="line-clamp-2">{group.description}</p>
                <p className="text-sm opacity-70">Members: {group.members?.length || 0}</p>
                <div className="card-actions justify-end mt-4">
                  <Link href={`/groups/${group._id}`} className="btn btn-sm btn-outline">
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(group._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}