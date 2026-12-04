"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    HandHeart,
    ChevronDown,
    LogOut,
    Menu,
    X,
    Home,
    CalendarDays,
    PlusCircle,
    Settings,
    Users,
    UserRound,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Events", href: "/events", icon: CalendarDays },
    { name: "Upcoming Events", href: "/upcoming-events", icon: CalendarDays },
    { name: "About", href: "/about", icon: Users },
    { name: "Contact", href: "/contact", icon: UserRound },
];

const profileLinks = [
    { name: "Create Event", href: "/create-event", icon: PlusCircle },
    { name: "Manage Events", href: "/manage-events", icon: Settings },
    { name: "Joined Events", href: "/joined-events", icon: Users },
];

const Header = () => {
    const router = useRouter();

    const [profileOpen, setProfileOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const {
        data: session,
        isPending,
    } = authClient.useSession();

    const user = session?.user;

    const closeMenus = () => {
        setProfileOpen(false);
        setMobileOpen(false);
    };

    const handleLogout = async () => {
        try {
            const { error } = await authClient.signOut();

            if (error) {
                console.error("Logout failed:", error.message);
                return;
            }

            closeMenus();
            router.push("/sign-in");
            router.refresh();

        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    const UserAvatar = ({ size = "h-11 w-11", textSize = "text-base" }) => (
        <div
            className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100 ${textSize} font-bold text-emerald-900`}
        >
            {user?.image ? (
                <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-full w-full object-cover"
                />
            ) : (
                user?.name?.charAt(0).toUpperCase() || "U"
            )}
        </div>
    );

    return (
        <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white">

            <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={closeMenus}
                    className="flex shrink-0 items-center gap-3"
                >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-800 text-white">
                        <HandHeart size={30} />
                    </div>

                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950">
                            Hermione
                        </h1>

                        <p className="text-xs font-medium text-stone-500">
                            Together We Make Impact
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-6 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-semibold text-stone-600 transition hover:text-emerald-800"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Right Side */}
                <div className="flex items-center gap-3">

                    {isPending ? (
                        <div className="hidden h-11 w-24 animate-pulse rounded-lg bg-stone-100 md:block" />
                    ) : user ? (

                        <div className="relative hidden md:block">

                            {/* Profile Button */}
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2.5 rounded-full border border-stone-200 px-2.5 py-2 transition hover:border-emerald-700 hover:shadow-sm"
                            >


                                <span className="text-base font-semibold text-stone-800">
                                    {user.name}
                                </span>

                                <ChevronDown
                                    size={18}
                                    className={`text-stone-500 transition ${profileOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {/* Profile Dropdown */}
                            {profileOpen && (
                                <div className="absolute right-0 top-16 w-64 rounded-xl border border-stone-200 bg-white p-2 shadow-xl">

                                    <div className="border-b border-stone-100 px-3 py-4">
                                        <p className="text-base font-bold text-stone-900">
                                            {user.name}
                                        </p>

                                        <p className="mt-1 truncate text-sm text-stone-500">
                                            {user.email}
                                        </p>
                                    </div>

                                    <div className="py-2">
                                        {profileLinks.map((link) => {
                                            const Icon = link.icon;

                                            return (
                                                <Link
                                                    key={link.name}
                                                    href={link.href}
                                                    onClick={closeMenus}
                                                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-stone-600 transition hover:bg-emerald-50 hover:text-emerald-800"
                                                >
                                                    <Icon size={19} />
                                                    {link.name}
                                                </Link>
                                            );
                                        })}
                                    </div>

                                    <div className="border-t border-stone-100 pt-2">
                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-base font-semibold text-red-600 transition hover:bg-red-50"
                                        >
                                            <LogOut size={19} />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                    ) : (
                        <div className="flex gap-2">
                                    <Link
                                        href="/sign-in"
                                        className="hidden rounded-lg bg-emerald-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-900 md:block"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/sign-up"
                                        className="hidden rounded-lg bg-emerald-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-900 md:block"
                                    >
                                        Sign Up
                                    </Link>
                        </div>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="rounded-lg p-2.5 text-stone-700 transition hover:bg-stone-100 lg:hidden"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileOpen ? <X size={27} /> : <Menu size={27} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileOpen && (
                <div className="border-t border-stone-200 bg-white px-4 py-5 shadow-lg lg:hidden">

                    <nav className="space-y-1">
                        {navLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={closeMenus}
                                    className="flex items-center gap-3 rounded-lg px-3 py-3.5 text-base font-semibold text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                                >
                                    <Icon size={21} />
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-4 border-t border-stone-200 pt-4">

                        {isPending ? (

                            <div className="h-12 animate-pulse rounded-lg bg-stone-100" />

                        ) : user ? (

                            <>
                                {/* Mobile User Info */}
                                <div className="mb-3 flex items-center gap-3 px-3 py-2">

                                    <div className="min-w-0">
                                        <p className="truncate text-base font-bold text-stone-900">
                                            {user.name}
                                        </p>

                                        <p className="truncate text-sm text-stone-500">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>

                                {/* Mobile Profile Links */}
                                {profileLinks.map((link) => {
                                    const Icon = link.icon;

                                    return (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            onClick={closeMenus}
                                            className="flex items-center gap-3 rounded-lg px-3 py-3.5 text-base font-medium text-stone-600 transition hover:bg-emerald-50 hover:text-emerald-800"
                                        >
                                            <Icon size={20} />
                                            {link.name}
                                        </Link>
                                    );
                                })}

                                {/* Mobile Logout */}
                                <button
                                    onClick={handleLogout}
                                    className="mt-2 flex w-full items-center gap-3 border-t border-stone-200 px-3 py-4 text-base font-semibold text-red-600"
                                >
                                    <LogOut size={20} />
                                    Logout
                                </button>
                            </>

                        ) : (

                            <Link
                                href="/sign-in"
                                onClick={closeMenus}
                                className="block rounded-lg bg-emerald-800 py-3.5 text-center text-base font-semibold text-white"
                            >
                                Login
                            </Link>

                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;