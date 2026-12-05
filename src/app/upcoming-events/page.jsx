import React from "react";
import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import {
    CalendarDays,
    MapPin,
    ArrowUpRight,
    CalendarCheck,
    Users,
} from "lucide-react";

const UpcomingPage = async () => {

    // Get request headers
    const requestHeaders = await headers();

    // Get JWT token
    const tokenResponse = await auth.api.getToken({
        headers: requestHeaders,
    });

    const token = tokenResponse?.token;

    if (!token) {
        throw new Error("JWT token not found. Please login again. ");
    }

    // Fetch all events with JWT
    const res = await fetch("https://hermione-server-peach.vercel.app/events", {
        cache: "no-store",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        const errorData = await res.text();

        console.error("Upcoming Events API Error:", res.status, errorData);

        throw new Error(
            `API Error ${res.status}: ${errorData}`
        );
    }

    const allEvents = await res.json();

    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Filter upcoming events
    const upcomingEvents = allEvents
        .filter((event) => {
            const eventDate = new Date(event.eventDate);
            return !isNaN(eventDate.getTime()) && eventDate >= today;
        })
        .sort(
            (a, b) =>
                new Date(a.eventDate) - new Date(b.eventDate)
        );

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-3">
                    <CalendarCheck size={18} />
                    UPCOMING COMMUNITY ACTIVITIES
                </div>

                <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                    Upcoming Events
                </h1>

                <p className="mt-4 text-gray-500 max-w-2xl leading-7">
                    Discover upcoming community events, connect with
                    volunteers, and become part of something meaningful.
                    Every small contribution creates a big impact.
                </p>
            </div>

            {/* Event Count */}
            <div className="flex items-center justify-between mb-7">
                <div className="flex items-center gap-2 text-gray-600">
                    <Users size={19} className="text-emerald-600" />
                    <span>
                        <strong>{upcomingEvents.length}</strong> Upcoming Events
                    </span>
                </div>
            </div>

            {/* Empty State */}
            {upcomingEvents.length === 0 ? (
                <div className="border border-dashed rounded-2xl py-20 text-center">
                    <CalendarDays
                        size={48}
                        className="mx-auto text-gray-400 mb-4"
                    />

                    <h2 className="text-2xl font-bold text-gray-800">
                        No Upcoming Events
                    </h2>

                    <p className="text-gray-500 mt-3">
                        There are no upcoming events at the moment.
                    </p>

                    <Link
                        href="/events"
                        className="inline-flex mt-6 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        Explore All Events
                    </Link>
                </div>
            ) : (

                /* Events Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {upcomingEvents.map((event) => (
                        <div
                            key={event._id}
                            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300"
                        >

                            {/* Image */}
                            <div className="relative h-56 overflow-hidden bg-gray-100">
                                {event.thumbnail && (
                                    <Image
                                        src={event.thumbnail}
                                        alt={event.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                )}

                                <div className="absolute top-4 left-4 bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-full">
                                    Upcoming
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 space-y-4">

                                <p className="text-sm font-semibold text-emerald-600">
                                    {event.organization}
                                </p>

                                <h2 className="text-xl font-bold text-gray-900 line-clamp-1">
                                    {event.title}
                                </h2>

                                <p className="text-sm leading-6 text-gray-500 line-clamp-3">
                                    {event.description}
                                </p>

                                {/* Event Information */}
                                <div className="space-y-3 text-sm text-gray-600">

                                    <div className="flex items-center gap-2">
                                        <CalendarDays
                                            size={17}
                                            className="text-emerald-600 shrink-0"
                                        />
                                        <span>
                                            {new Date(event.eventDate).toLocaleDateString(
                                                "en-US",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <MapPin
                                            size={17}
                                            className="text-emerald-600 shrink-0"
                                        />
                                        <span className="line-clamp-1">
                                            {event.location}
                                        </span>
                                    </div>

                                </div>

                                {/* View Details */}
                                <div className="border-t border-gray-100 pt-4">
                                    <Link
                                        href={`/events/${event._id}`}
                                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-700 px-4 py-3 font-semibold text-white hover:bg-emerald-800 transition-colors"
                                    >
                                        View Details
                                        <ArrowUpRight size={18} />
                                    </Link>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
};

export default UpcomingPage;