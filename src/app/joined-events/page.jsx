import JoinedCard from "@/components/JoinedCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import React from "react";

export const dynamic = "force-dynamic";

const JoinedPage = async () => {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
        headers: requestHeaders,
    });

    if (!session?.user) {
        return <div>Please login first.</div>;
    }

    const email = session.user.email;

    let events = [];

    try {
        // Get JWT token
        const tokenResponse = await auth.api.getToken({
            headers: requestHeaders,
        });

        const token = tokenResponse?.token;

        if (!token) {
            throw new Error("Failed to get JWT token");
        }

        const res = await fetch("https://hermione-server-peach.vercel.app/join", {
            cache: "no-store",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            throw new Error("Failed to fetch joined events");
        }

        const allJoins = await res.json();

        events = allJoins.filter(
            (event) => event.email === email
        );

    } catch (error) {
        console.error("Failed to fetch joined events:", error);
    }

    return (
        <>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => (
                        <JoinedCard
                            key={event._id}
                            event={{
                                ...event,
                                _id: event._id.toString(),
                            }}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};

export default JoinedPage;