"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const JoinEvent = ({ event }) => {
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    const [loading, setLoading] = useState(false);

    const handleJoin = async (_id) => {
        const user = session?.user;

        if (!user) {
            router.push("/login");
            return;
        }

        const joinData = {
            eventId: _id,
            title: event.title,
            thumbnail: event.thumbnail,
            eventDate: event.eventDate,
            location: event.location,
            name: user.name,
            email: user.email,
            joinedAt: new Date().toISOString(),
        };

        try {
            setLoading(true);

            // Get JWT token
            const { data: tokenData, error } = await authClient.token();

            if (error || !tokenData?.token) {
                throw new Error(error?.message || "Failed to get JWT token");
            }

            const token = tokenData.token;

            // Join event API
            const res = await fetch("https://hermione-server-peach.vercel.app/join", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(joinData),
            });

            // Safely read response
            const responseText = await res.text();

            const data = responseText
                ? JSON.parse(responseText)
                : {};

            if (res.status === 409) {
                alert("You have already joined this event!");
                return;
            }

            if (!res.ok) {
                throw new Error(data.message || `API Error: ${res.status}`);
            }

            alert("Successfully joined this event!");

            router.refresh();

        } catch (error) {
            console.error("Join Error:", error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button
                onClick={() => handleJoin(event._id)}
                disabled={loading || isPending}
                className="mt-11 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-4 font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <Users size={20} />

                {loading
                    ? "Joining..."
                    : isPending
                        ? "Checking..."
                        : "Join This Event"}
            </button>
        </div>
    );
};

export default JoinEvent;