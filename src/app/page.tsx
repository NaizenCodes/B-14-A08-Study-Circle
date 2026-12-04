import Link from "next/link";
import { BookOpen, Users, Zap, ArrowRight, Mail } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-base-100 text-base-content">
      {/* Hero Section (Peachskin #dfb8b6 + Barberry #bf1945 accents) */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-4 border-b border-primary/15">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-base-200 text-primary border border-primary/20 shadow-sm">
            Learn Together • Grow Faster
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-base-content">
            Find Your <span className="text-primary">Study Circle</span>
          </h1>
          <p className="text-lg sm:text-xl text-base-content/80 max-w-2xl mx-auto">
            Join local learning groups, share knowledge, and grow together with
            like-minded people in your community.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/groups"
              className="btn btn-primary rounded-full px-8 font-bold shadow-md"
            >
              Browse Groups
            </Link>
            <Link
              href="/create-group"
              className="btn bg-base-200 hover:bg-white text-primary border border-primary/20 rounded-full px-8 font-bold shadow-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center mb-12 text-base-content">
          Why <span className="text-primary">StudyCircle?</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-200 border border-primary/15 shadow-sm hover:shadow-md transition-shadow">
            <div className="card-body items-center text-center space-y-2">
              <div className="p-3.5 rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="card-title text-lg font-bold">Create Groups</h3>
              <p className="text-sm text-base-content/75">
                Start your own study group on any topic and invite others.
              </p>
            </div>
          </div>

          <div className="card bg-base-200 border border-primary/15 shadow-sm hover:shadow-md transition-shadow">
            <div className="card-body items-center text-center space-y-2">
              <div className="p-3.5 rounded-2xl bg-primary/10 text-primary">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="card-title text-lg font-bold">
                Join &amp; Collaborate
              </h3>
              <p className="text-sm text-base-content/75">
                Find groups near you and learn together with the community.
              </p>
            </div>
          </div>

          <div className="card bg-base-200 border border-primary/15 shadow-sm hover:shadow-md transition-shadow">
            <div className="card-body items-center text-center space-y-2">
              <div className="p-3.5 rounded-2xl bg-primary/10 text-primary">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="card-title text-lg font-bold">Easy Management</h3>
              <p className="text-sm text-base-content/75">
                Manage your groups, track members, and stay organized.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Groups Section */}
      <section className="py-12 px-4 max-w-6xl mx-auto border-t border-primary/15">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-base-content">
            Recent Groups
          </h2>
          <Link
            href="/groups"
            className="btn btn-sm bg-base-200 hover:bg-white text-primary border border-primary/20 rounded-full gap-1.5 font-semibold"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl bg-base-200/70 border border-primary/15 p-12 text-center">
          <p className="text-base-content/70 font-medium">
            No groups available yet. Be the first to create one!
          </p>
        </div>
      </section>

      {/* Stay Updated Newsletter */}
      <section className="py-16 px-4 border-t border-primary/15">
        <div className="max-w-xl mx-auto rounded-3xl bg-base-200 border border-primary/20 p-8 sm:p-10 text-center shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Stay Updated</h2>
          <p className="text-sm text-base-content/75">
            Subscribe to get notified about new study groups in your area.
          </p>
          <form className="join w-full max-w-md pt-2">
            <input
              type="email"
              placeholder="Your email"
              required
              className="input input-bordered join-item w-full bg-white/80 border-primary/25 focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="btn btn-primary join-item px-6 font-bold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
