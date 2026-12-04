import React from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import ManageCard from "@/components/ManageCard";

export const dynamic = "force-dynamic";

const ManageEventsPage = async () => {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
        headers: requestHeaders,
    });

    if (!session?.user) {
        return (
            <div className="px-5 py-24 text-center">
                <h2 className="text-2xl font-bold">Please Login First</h2>
            </div>
        );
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

        const res = await fetch(
            `https://hermione-server-peach.vercel.app/my-events/${encodeURIComponent(email)}`,
            {
                cache: "no-store",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!res.ok) {
            throw new Error("Failed to fetch events");
        }

        events = await res.json();

    } catch (error) {
        console.error("Failed to fetch events:", error);
    }

    return (
        <section className="min-h-screen bg-[#f5f8f3] px-5 py-16">
            <div className="mx-auto max-w-7xl">

                <div className="mb-10">
                    <p className="font-semibold uppercase tracking-widest text-emerald-700">
                        Dashboard
                    </p>

                    <h1 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                        Manage Your Events
                    </h1>

                    <p className="mt-3 text-gray-600">
                        Edit or delete the events you have created.
                    </p>
                </div>

                {events.length > 0 ? (
                    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => (
                            <ManageCard
                                key={event._id}
                                event={{
                                    ...event,
                                    _id: event._id.toString(),
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl bg-white px-5 py-16 text-center">
                        <h2 className="text-xl font-bold text-gray-900">
                            No Events Found
                        </h2>

                        <p className="mt-3 text-gray-500">
                            You havent created any events yet.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ManageEventsPage;