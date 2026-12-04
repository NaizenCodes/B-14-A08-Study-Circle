"use client";

import { Suspense, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";

function GroupDetailsContent() {
  const { id } = useParams();
  const [group, setGroup] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (!id) return;
    apiFetch(`/groups/${id}`)
      .then(setGroup)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleJoin = async () => {
    if (!session?.user) {
      toast.error("Please login to join");
      return;
    }
    try {
      await apiFetch(`/groups/${id}/join`, {
        method: "POST",
        body: JSON.stringify({ email: session.user.email }),
      });
      toast.success("Joined successfully!");
      const updated = await apiFetch(`/groups/${id}`);
      setGroup(updated);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!group) return <div className="p-10 text-center">Group not found</div>;

  const isMember = group.members?.includes(session?.user?.email);
  const isCreator = group.userEmail === session?.user?.email;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {group.image && (
        <img
          src={group.image}
          alt={group.name}
          className="w-full h-80 object-cover rounded-xl mb-6"
        />
      )}
      <h1 className="text-4xl font-bold mb-2">{group.name}</h1>
      <p className="text-lg opacity-80 mb-4">{group.description}</p>
      <div className="flex flex-wrap gap-4 mb-6 text-sm">
        <span>Location: {group.location || "N/A"}</span>
        <span>Max Members: {group.maxMembers}</span>
        <span>Current Members: {group.members?.length || 0}</span>
        <span>Created by: {group.userName || group.userEmail}</span>
      </div>

      {!isCreator && !isMember && (
        <button onClick={handleJoin} className="btn btn-primary">
          Join Group
        </button>
      )}
      {isMember && <div className="badge badge-success badge-lg">You are a member</div>}
      {isCreator && <div className="badge badge-info badge-lg">You are the creator</div>}
    </div>
  );
}

export default function GroupDetailsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <GroupDetailsContent />
    </Suspense>
  );
}
