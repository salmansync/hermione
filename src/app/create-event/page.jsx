"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
    CalendarDays,
    MapPin,
    ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { authClient } from "@/lib/auth-client";

const categories = [
    { label: "Environmental Cleanup", value: "cleanup", emoji: "🌱" },
    { label: "Tree Plantation", value: "plantation", emoji: "🌳" },
    { label: "Clothes Donation", value: "donation", emoji: "🤝" },
    { label: "Food Distribution", value: "food", emoji: "🍱" },
    { label: "Blood Donation", value: "blood", emoji: "❤️" },
    { label: "Education Support", value: "education", emoji: "📚" },
    { label: "Community Awareness", value: "awareness", emoji: "📢" },
    { label: "Disaster Relief", value: "relief", emoji: "🫶" },
];

const CreateEvent = () => {
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [eventType, setEventType] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            alert("Please login first!");
            return;
        }


        setLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const eventData = Object.fromEntries(formData.entries());
            // Get JWT token
            const { data, error } = await authClient.token();

            if (error || !data?.token) {
                throw new Error(error?.message || "Failed to get JWT token");
            }

            const token = data.token;


            console.log(eventData)
            eventData.user = {
                name: user?.name,
                email: user?.email,
            };

            const res = await fetch("https://hermione-server-beryl.vercel.app/add-event", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(eventData),
            });

            if (!res.ok) {
                throw new Error("Failed to publish event");
            }

            const result = await res.json();

            if (result.insertedId) {
                router.push("/events");
                router.refresh();
            }
        } catch (error) {
            console.error("Event creation error:", error);
            // alert(error.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    if (isPending) {
        return <div className="pt-32 text-center">Loading...</div>;
    }

    return (
        <main className="min-h-screen bg-[#f7f8f4] px-4 py-10 pt-28 dark:bg-background sm:px-6">

            <section className="mx-auto max-w-4xl">

                <div className="rounded-2xl border bg-white p-5 shadow-xl shadow-black/5 sm:p-8 dark:bg-card">

                    <div className="mb-7">
                        <h1 className="text-2xl font-bold sm:text-3xl">
                            Create Your Event
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Share your idea and bring your community together.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div className="space-y-4">

                            <Field>
                                <FieldLabel htmlFor="title" className="font-bold">
                                    Event Title *
                                </FieldLabel>

                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="Enter your event title"
                                    maxLength={100}
                                    required
                                    className="h-11"
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="eventType" className="font-bold">
                                    Event Category *
                                </FieldLabel>

                                <Select
                                    value={eventType}
                                    onValueChange={setEventType}
                                >
                                    <SelectTrigger className="h-11 w-full">
                                        <SelectValue placeholder="Select event category" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {categories.map((category) => (
                                            <SelectItem
                                                key={category.value}
                                                value={category.value}
                                            >
                                                {category.emoji} {category.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <input
                                    type="hidden"
                                    name="eventType"
                                    value={eventType}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="description" className="font-bold">
                                    Description *
                                </FieldLabel>

                                <Textarea
                                    id="description"
                                    name="description"
                                    placeholder="Describe your event and its purpose..."
                                    className="min-h-20 resize-none"
                                    required
                                />
                            </Field>

                        </div>

                        <div className="border-t" />

                        <div className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">

                                <Field>
                                    <FieldLabel htmlFor="eventDate" className="font-bold">
                                        <CalendarDays size={15} />
                                        Event Date *
                                    </FieldLabel>

                                    <Input
                                        id="eventDate"
                                        name="eventDate"
                                        type="date"
                                        min={new Date().toISOString().split("T")[0]}
                                        required
                                        className="h-11"
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="location" className="font-bold">
                                        <MapPin size={15} />
                                        Location *
                                    </FieldLabel>

                                    <Input
                                        id="location"
                                        name="location"
                                        placeholder="e.g. Dhanmondi, Dhaka"
                                        required
                                        className="h-11"
                                    />
                                </Field>

                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">

                            <Field>
                                <FieldLabel htmlFor="organization" className="font-bold">
                                    Organization Name *
                                </FieldLabel>

                                <Input
                                    id="organization"
                                    name="organization"
                                    placeholder="Enter organization name"
                                    required
                                    className="h-11"
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="email" className="font-bold">
                                    Email Address *
                                </FieldLabel>

                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="example@email.com"
                                    required
                                    className="h-11"
                                />
                            </Field>

                        </div>

                        <div className="border-t" />

                        <div className="space-y-4">

                            <h2 className="text-base font-bold">
                                Event Cover Image
                            </h2>

                            <Field>
                                <Input
                                    id="thumbnail"
                                    name="thumbnail"
                                    type="url"
                                    placeholder="https://example.com/image.jpg"
                                    required
                                    className="h-11"
                                />
                            </Field>

                        </div>

                        <div className="border-t pt-5">

                            <Button
                                type="submit"
                                disabled={loading || !user}
                                className="h-11 w-full bg-emerald-700 px-7 text-white hover:bg-emerald-800"
                            >
                                {loading ? "Publishing..." : "Publish Event"}
                                {!loading && <ArrowRight size={17} />}
                            </Button>

                        </div>

                    </form>

                </div>

            </section>

        </main>
    );
};

export default CreateEvent;