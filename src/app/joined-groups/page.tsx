"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import Link from "next/link";

export default function JoinedGroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (!session?.user?.email) return;
    apiFetch(`/joined-groups/${session.user.email}`)
      .then(setGroups)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [session]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Joined Groups</h1>
      {groups.length === 0 ? (
        <p className="text-center text-gray-500">You haven't joined any groups yet.</p>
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
                <div className="card-actions justify-end">
                  <Link href={`/groups/${group._id}`} className="btn btn-primary btn-sm">
                    View Group
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}