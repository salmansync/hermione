"use client";

import { useState } from "react";
import Link from "next/link";
import {
    HandHeart,
    Home,
    CalendarDays,
    Info,
    Mail,
    Sun,
    Moon,
    Bell,
    ChevronDown,
    Plus,
    LayoutDashboard,
    CalendarCheck,
    UserRound,
    LogOut,
    Menu,
    X,
    Settings,
} from "lucide-react";


const Header = () => {

    const [dark, setDark] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const isLoggedIn = true;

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
        { name: "Settings", href: "/settings", icon: Settings },
    ];
    return (
        <div>
            <header className="fixed top-4 left-0 z-50 w-full px-4">
                <div className="relative mx-auto max-w-362.5">

                    {/* Main Navbar */}
                    <div className="flex h-19 items-center justify-between rounded-full border border-white/70 bg-[#FAFAF5]/90 px-5 shadow-lg shadow-emerald-950/5 backdrop-blur-xl md:px-8">

                        {/* Logo */}
                        <Link href="/" className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-800 text-white">
                                <HandHeart size={27} strokeWidth={1.8} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-black tracking-tight text-emerald-950">
                                    Uddog
                                </h1>
                                <p className="text-[10px] font-semibold tracking-wide text-stone-600">
                                    Together We Make Impact
                                </p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden items-center gap-2 lg:flex">
                            {navLinks.map((link, index) => {
                                const Icon = link.icon;

                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={`flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all duration-300 ${index === 0
                                            ? "bg-emerald-100 text-emerald-950"
                                            : "text-stone-700 hover:bg-emerald-50 hover:text-emerald-800"
                                            }`}
                                    >
                                        <Icon size={17} />
                                        {link.name}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Right Actions */}
                        <div className="flex items-center gap-3">

                            {/* Profile */}
                            {isLoggedIn ? (
                                <div className="relative hidden md:block">

                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        className="flex items-center gap-2 rounded-full border border-stone-200 bg-white p-1.5 pr-3 transition hover:border-emerald-400 hover:shadow-md"
                                    >
                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-900">
                                            RA
                                        </div>

                                        <span className="text-sm font-bold text-emerald-950">
                                            Rafsan
                                        </span>

                                        <ChevronDown
                                            size={17}
                                            className={`text-emerald-800 transition-transform ${profileOpen ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {/* Profile Dropdown */}
                                    {profileOpen && (
                                        <div className="absolute right-0 top-16 w-64 overflow-hidden rounded-2xl border border-stone-200 bg-[#FFFEF8] p-3 shadow-2xl shadow-emerald-950/15">

                                            <div className="mb-3 border-b border-stone-200 px-3 pb-4">
                                                <p className="font-bold text-emerald-950">
                                                    Rafsan Ahmed
                                                </p>
                                                <p className="mt-1 text-xs text-stone-500">
                                                    rafsan@example.com
                                                </p>
                                            </div>

                                            <div className="space-y-1">
                                                {profileLinks.map((link) => {
                                                    const Icon = link.icon;

                                                    return (
                                                        <Link
                                                            key={link.name}
                                                            href={link.href}
                                                            onClick={() => setProfileOpen(false)}
                                                            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                                                        >
                                                            <Icon size={18} />
                                                            {link.name}
                                                        </Link>
                                                    );
                                                })}
                                            </div>

                                            <div className="mt-2 border-t border-stone-200 pt-2">
                                                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50">
                                                    <LogOut size={18} />
                                                    Logout
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link
                                    href="/login"
                                    className="hidden rounded-full bg-emerald-800 px-7 py-3 font-semibold text-white transition hover:bg-emerald-900 md:block"
                                >
                                    Login
                                </Link>
                            )}

                            {/* Mobile Menu */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="rounded-full bg-emerald-100 p-3 text-emerald-900 lg:hidden"
                                aria-label="Toggle menu"
                            >
                                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Dropdown */}
                    {mobileOpen && (
                        <div className="mt-3 rounded-3xl border border-stone-200 bg-[#FFFEF8] p-5 shadow-xl lg:hidden">
                            <nav className="space-y-2">
                                {navLinks.map((link) => {
                                    const Icon = link.icon;

                                    return (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                                        >
                                            <Icon size={19} />
                                            {link.name}
                                        </Link>
                                    );
                                })}
                            </nav>

                            {isLoggedIn ? (
                                <div className="mt-4 border-t border-stone-200 pt-4">
                                    {profileLinks.map((link) => {
                                        const Icon = link.icon;

                                        return (
                                            <Link
                                                key={link.name}
                                                href={link.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 hover:bg-emerald-50"
                                            >
                                                <Icon size={18} />
                                                {link.name}
                                            </Link>
                                        );
                                    })}
                                </div>
                            ) : (
                                <Link
                                    href="/login"
                                    className="mt-4 block rounded-full bg-emerald-800 py-3 text-center font-semibold text-white"
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </header>
        </div>
    );
};

export default Header;