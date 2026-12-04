import EventCard from "@/components/EventCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import React from "react";

export const dynamic = "force-dynamic";

const EventsPage = async () => {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
        headers: requestHeaders,
    });

    if (!session?.user) {
        return (
            <div className="py-24 text-center">
                Please login first.
            </div>
        );
    }

    let events = [];

    try {
        const tokenResponse = await auth.api.getToken({
            headers: requestHeaders,
        });

        const token = tokenResponse?.token;

        if (!token) {
            throw new Error("Failed to get JWT token");
        }

        const res = await fetch("https://hermione-server-peach.vercel.app/events", {
            cache: "no-store",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            const errorData = await res.text();
            throw new Error(`API Error ${res.status}: ${errorData}`);
        }

        events = await res.json();

    } catch (error) {
        console.error("Failed to fetch events:", error);

        return (
            <div className="py-24 text-center">
                <h2 className="text-2xl font-bold">
                    Failed to load events
                </h2>
                <p className="mt-2 text-red-500">
                    {error.message}
                </p>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto">
            {/* তোমার existing Events UI এখানে রাখবে */}
            <div className="grid grid-cols-3">
                {events.map(event => <EventCard key={event._id} event={event}></EventCard>)}

            </div>

        </main>
    );
};

export default EventsPage;