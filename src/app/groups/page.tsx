"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
import toast from "react-hot-toast";

export default function AllGroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiFetch("/groups")
      .then(setGroups)
      .catch((err) => {
        toast.error(err.message || "Failed to load groups");
        setGroups([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredGroups = groups.filter(
    (g) =>
      g.name?.toLowerCase().includes(search.toLowerCase()) ||
      g.description?.toLowerCase().includes(search.toLowerCase()) ||
      g.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-bold">All Groups</h1>
          <p className="text-base-content/70 mt-1">
            Discover study groups in your community
          </p>
        </div>

        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Search groups..."
            className="input input-bordered w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton h-72 w-full rounded-xl"></div>
          ))}
        </div>
      ) : filteredGroups.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl opacity-60">No groups found</p>
          <Link href="/create-group" className="btn btn-primary mt-6">
            Create the first group
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group._id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200"
            >
              {group.image ? (
                <figure className="h-48 overflow-hidden">
                  <img
                    src={group.image}
                    alt={group.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </figure>
              ) : (
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-5xl opacity-40">📚</span>
                </div>
              )}

              <div className="card-body">
                <h2 className="card-title text-lg line-clamp-1">{group.name}</h2>
                <p className="text-sm opacity-70 line-clamp-2">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-2 text-xs">
                  {group.location && (
                    <span className="badge badge-outline">{group.location}</span>
                  )}
                  <span className="badge badge-ghost">
                    {group.members?.length || 0} members
                  </span>
                </div>

                <div className="card-actions justify-end mt-4">
                  <Link
                    href={`/groups/${group._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    View Details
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