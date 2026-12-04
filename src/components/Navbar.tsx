"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { authClient } from "@/lib/auth-client";
import {
  Moon,
  Sun,
  LogOut,
  PlusCircle,
  Users,
  BookOpen,
  Menu,
  Sparkles,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import toast from "react-hot-toast";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully");
    router.push("/");
  };

  if (!mounted) return null;

  const navLinks = [
    { href: "/groups", label: "All Groups", authRequired: false },
    { href: "/my-groups", label: "My Groups", authRequired: true },
    { href: "/joined-groups", label: "Joined Groups", authRequired: true },
  ];

  const visibleLinks = navLinks.filter(
    (link) => !link.authRequired || Boolean(session)
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#bf1945]/80 backdrop-blur-xl backdrop-saturate-150 border-b border-white/25 shadow-[0_8px_32px_rgba(191,25,69,0.28),inset_0_1px_0_rgba(255,255,255,0.3)] text-white transition-all">
      <div className="navbar max-w-7xl mx-auto px-4 lg:px-8 h-16">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="navbar-start gap-2">
          {/* Mobile Hamburger Dropdown */}
          <div className="dropdown md:hidden">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open menu"
              className="btn btn-ghost btn-circle btn-sm text-white hover:bg-white/15"
            >
              <Menu className="w-5 h-5" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[50] p-2 shadow-xl bg-[#ede6db] text-[#2b1d1f] border border-[#bf1945]/20 rounded-2xl w-52 space-y-1"
            >
              {visibleLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={
                        isActive
                          ? "bg-[#bf1945] text-white font-semibold"
                          : "font-medium hover:bg-[#dfb8b6]/50"
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              {session && (
                <>
                  <div className="divider my-1"></div>
                  <li>
                    <Link
                      href="/create-group"
                      className="text-[#bf1945] font-semibold"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Create Group
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white hover:opacity-95 transition-opacity"
          >
            <div className="p-2 rounded-xl bg-white/15 border border-white/30 backdrop-blur-md shadow-inner">
              <BookOpen className="w-5 h-5 text-[#ede6db]" />
            </div>
            <span className="tracking-tight text-white drop-shadow-sm">
              StudyCircle
            </span>
          </Link>
        </div>

        {/* Center: Desktop Liquid Glass Pill Navigation */}
        <div className="navbar-center hidden md:flex">
          <nav className="flex items-center gap-1 bg-white/15 backdrop-blur-md p-1 rounded-full border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            {visibleLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#ede6db] text-[#bf1945] shadow-sm font-bold"
                      : "text-white/90 hover:text-white hover:bg-white/15"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Quick Action, Theme Toggle & User Profile */}
        <div className="navbar-end gap-2 sm:gap-3">
          {/* Quick Create CTA (Desktop) */}
          {session && (
            <Link
              href="/create-group"
              className="btn btn-sm rounded-full hidden sm:inline-flex gap-1.5 bg-[#ede6db] hover:bg-white text-[#bf1945] border-none font-bold shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create</span>
            </Link>
          )}

          {/* Theme Toggle */}
          <button
            aria-label="Toggle theme"
            className="btn btn-ghost btn-circle btn-sm bg-white/10 border border-white/25 text-white hover:bg-white/20"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="w-4 h-4 text-[#ede6db]" />
            ) : (
              <Moon className="w-4 h-4 text-white" />
            )}
          </button>

          {/* Auth Section */}
          {isPending ? (
            <div className="w-9 h-9 rounded-full bg-white/20 animate-pulse" />
          ) : session ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar online ring-2 ring-[#ede6db]/70 hover:ring-white transition-all"
              >
                <div className="w-9 rounded-full">
                  {session.user.image ? (
                    <img
                      alt={session.user.name}
                      src={session.user.image}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="bg-[#ede6db] text-[#bf1945] flex items-center justify-center w-full h-full rounded-full text-sm font-extrabold">
                      {session.user.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>

              <ul
                tabIndex={0}
                className="mt-3 z-[50] p-2 shadow-xl menu menu-sm dropdown-content bg-[#ede6db] text-[#2b1d1f] border border-[#bf1945]/20 rounded-2xl w-60"
              >
                <li className="px-3 py-2 pointer-events-none">
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="font-bold text-sm text-[#bf1945]">
                      {session.user.name}
                    </span>
                    <span className="text-xs text-[#2b1d1f]/70 truncate max-w-[190px]">
                      {session.user.email}
                    </span>
                  </div>
                </li>
                <div className="divider my-1 before:bg-[#dfb8b6] after:bg-[#dfb8b6]"></div>
                <li>
                  <Link
                    href="/create-group"
                    className="py-2 rounded-lg hover:bg-[#dfb8b6]/50"
                  >
                    <PlusCircle className="w-4 h-4 text-[#bf1945]" />
                    Create Group
                  </Link>
                </li>
                <li>
                  <Link
                    href="/my-groups"
                    className="py-2 rounded-lg hover:bg-[#dfb8b6]/50"
                  >
                    <Users className="w-4 h-4 text-[#bf1945]" />
                    Manage Groups
                  </Link>
                </li>
                <li>
                  <Link
                    href="/joined-groups"
                    className="py-2 rounded-lg hover:bg-[#dfb8b6]/50"
                  >
                    <BookOpen className="w-4 h-4 text-[#bf1945]" />
                    Joined Groups
                  </Link>
                </li>
                <div className="divider my-1 before:bg-[#dfb8b6] after:bg-[#dfb8b6]"></div>
                <li>
                  <button
                    onClick={handleLogout}
                    className="text-[#bf1945] hover:bg-[#bf1945]/10 py-2 rounded-lg font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="btn btn-sm rounded-full px-5 bg-[#ede6db] hover:bg-white text-[#bf1945] border-none font-bold shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
