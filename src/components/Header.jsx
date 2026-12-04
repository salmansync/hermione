"use client";

import { useState } from "react";
import Link from "next/link";
import {
    HandHeart,
    Home,
    CalendarDays,
    Info,
    Mail,
    ChevronDown,
    Plus,
    LayoutDashboard,
    CalendarCheck,
    UserRound,
    LogOut,
    Menu,
    X,
} from "lucide-react";

const Header = () => {
    const [profileOpen, setProfileOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Temporary user data
    // Later replace this with Better Auth session
    const isLoggedIn = true;

    const user = {
        name: "Rafsan Ahmed",
        email: "rafsan@example.com",
        image: "",
    };

    const navLinks = [
        { name: "Home", href: "/", icon: Home },
        { name: "Events", href: "/events", icon: CalendarDays },
        { name: "Upcoming Events", href: "/upcoming-events", icon: CalendarDays },
        { name: "About", href: "/about", icon: Info },
        { name: "Contact", href: "/contact", icon: Mail },
    ];

    const profileLinks = [
        { name: "Create Event", href: "/create-event", icon: Plus },
        { name: "Manage Events", href: "/manage-events", icon: LayoutDashboard },
        { name: "Joined Events", href: "/joined-events", icon: CalendarCheck },
        { name: "My Profile", href: "/profile", icon: UserRound },
    ];

    const closeMenus = () => {
        setProfileOpen(false);
        setMobileOpen(false);
    };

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
                            Uddog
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

                    {isLoggedIn ? (
                        <div className="relative hidden md:block">

                            {/* Profile Button */}
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2.5 rounded-full border border-stone-200 px-2.5 py-2 transition hover:border-emerald-700 hover:shadow-sm"
                            >
                                <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-emerald-100 text-base font-bold text-emerald-900">
                                    {user.image ? (
                                        <img
                                            src={user.image}
                                            alt={user.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        user.name.charAt(0).toUpperCase()
                                    )}
                                </div>

                                <span className="text-base font-semibold text-stone-800">
                                    {user.name.split(" ")[0]}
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
                                            onClick={() => {
                                                // Add Better Auth signOut here
                                                closeMenus();
                                            }}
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
                        <Link
                            href="/login"
                            className="hidden rounded-lg bg-emerald-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-900 md:block"
                        >
                            Login
                        </Link>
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

                    {isLoggedIn ? (
                        <div className="mt-4 border-t border-stone-200 pt-4">

                            <div className="mb-3 flex items-center gap-3 px-3 py-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-900">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <p className="text-base font-bold text-stone-900">
                                        {user.name}
                                    </p>

                                    <p className="text-sm text-stone-500">
                                        {user.email}
                                    </p>
                                </div>
                            </div>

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

                            <button
                                onClick={closeMenus}
                                className="mt-2 flex w-full items-center gap-3 border-t border-stone-200 px-3 py-4 text-base font-semibold text-red-600"
                            >
                                <LogOut size={20} />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            onClick={closeMenus}
                            className="mt-4 block rounded-lg bg-emerald-800 py-3.5 text-center text-base font-semibold text-white"
                        >
                            Login
                        </Link>
                    )}
                </div>
            )}
        </header>
    );
};

export default Header;