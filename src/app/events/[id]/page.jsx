import React from "react";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import {
    CalendarDays,
    MapPin,
    Clock,
    ArrowLeft,
    Users,
    Heart,
    Leaf,
    Building2,
} from "lucide-react";

import JoinEvent from "@/components/JoinEvent";

const EventDetailPage = async ({ params }) => {
    const { id } = await params;

    // Get request headers
    const requestHeaders = await headers();

    // Get JWT token
    const tokenResponse = await auth.api.getToken({
        headers: requestHeaders,
    });

    const token = tokenResponse?.token;

    if (!token) {
        throw new Error("JWT token not found. Please login again.");
    }

    // Fetch event with JWT
    const res = await fetch(`https://hermione-server-peach.vercel.app/events/${id}`, {
        cache: "no-store",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    const responseText = await res.text();

    console.log("Event API Status:", res.status);
    console.log("Event API Response:", responseText);

    if (!res.ok) {
        throw new Error(
            `API Error ${res.status}: ${responseText || "Empty response"}`
        );
    }

    if (!responseText) {
        throw new Error("Backend returned an empty event response");
    }

    const event = JSON.parse(responseText);

    if (!event) {
        throw new Error("Event not found");
    }
    const formattedDate = event.eventDate
        ? new Date(event.eventDate).toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "Date not available";

    const categoryNames = {
        cleanup: "Community Cleanup",
        plantation: "Tree Plantation",
        donation: "Donation",
        food: "Food Distribution",
        blood: "Blood Donation",
        education: "Education",
        awareness: "Awareness",
        relief: "Relief",
    };

    const category =
        categoryNames[event.eventType] || event.eventType || "Community Event";

    return (
        <main className="min-h-screen bg-[#FAFAF5]">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Back Button */}
                <Link
                    href="/events"
                    className="mb-8 inline-flex items-center gap-2 font-semibold text-emerald-800 transition hover:text-emerald-600"
                >
                    <ArrowLeft size={19} />
                    Back to Events
                </Link>

                {/* Event Banner */}
                <div className="relative h-70 overflow-hidden rounded-3xl bg-emerald-100 sm:h-100 lg:h-120">
                    {event.thumbnail ? (
                        <Image
                            src={event.thumbnail}
                            alt={event.title || "Event image"}
                            fill
                            priority
                            sizes="100vw"
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-7xl">
                            🌱
                        </div>
                    )}

                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10">
                        <span className="inline-block rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white">
                            {category}
                        </span>

                        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                            {event.title}
                        </h1>

                        {event.organization && (
                            <p className="mt-3 flex items-center gap-2 text-base font-medium text-white/90">
                                <Building2 size={19} />
                                Organized by {event.organization}
                            </p>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">

                    {/* Description */}
                    <section className="lg:col-span-2">
                        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-9">

                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                                    <Heart size={23} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
                                        Make an Impact
                                    </p>
                                    <h2 className="text-2xl font-extrabold text-emerald-950">
                                        About This Event
                                    </h2>
                                </div>
                            </div>

                            <p className="mt-7 whitespace-pre-line text-base leading-8 text-stone-600">
                                {event.description}
                            </p>

                            <div className="mt-9 border-t border-emerald-100 pt-7">
                                <h3 className="text-xl font-bold text-emerald-950">
                                    Why Join This Event?
                                </h3>

                                <p className="mt-3 leading-8 text-stone-600">
                                    Your participation can make a meaningful
                                    difference. Join the community, work
                                    together with others, and contribute to
                                    creating a better future.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Event Information Sidebar */}
                    <aside>
                        <div className="sticky top-28 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">

                            <h2 className="text-2xl font-extrabold text-emerald-950">
                                Event Information
                            </h2>

                            {/* Date */}
                            <div className="mt-7 flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                    <CalendarDays size={22} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-stone-500">
                                        Event Date
                                    </p>
                                    <p className="mt-1 font-bold text-emerald-950">
                                        {formattedDate}
                                    </p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="mt-6 flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                    <MapPin size={22} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-stone-500">
                                        Location
                                    </p>
                                    <p className="mt-1 font-bold text-emerald-950">
                                        {event.location || "Location not specified"}
                                    </p>
                                </div>
                            </div>

                            {/* Category */}
                            <div className="mt-6 flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                    <Leaf size={22} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-stone-500">
                                        Event Category
                                    </p>
                                    <p className="mt-1 font-bold text-emerald-950">
                                        {category}
                                    </p>
                                </div>
                            </div>

                            {/* Join Event */}
                            <JoinEvent event={event}></JoinEvent>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default EventDetailPage;