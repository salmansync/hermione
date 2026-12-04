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

    const [eventType, setEventType] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const eventData = Object.fromEntries(formData.entries());

        console.log('get event data', eventData);
            const res = await fetch("http://localhost:8000/add-event", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(eventData),
            });

            const result = await res.json();
            console.log('event complete', result);
            if (result.insertedId) {
                router.push("/events");
            }
    };

    return (
        <main className="min-h-screen bg-[#f7f8f4] px-4 py-10 pt-28 dark:bg-background sm:px-6">

            <section className="mx-auto max-w-4xl">

                <div className="rounded-2xl border bg-white p-5 shadow-xl shadow-black/5 sm:p-8 dark:bg-card">

                    {/* Header */}
                    <div className="mb-7">
                        <h1 className="text-2xl font-bold sm:text-3xl">
                            Create Your Event
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Share your idea and bring your community together.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Organizer Information */}
                        <div className="space-y-4">


                        </div>

                        {/* Basic Information */}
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
                                <div className="flex items-center justify-between">
                                    <FieldLabel htmlFor="description" className="font-bold">
                                        Description *
                                    </FieldLabel>
                                </div>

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


                        {/* Date & Location */}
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


                        {/* Cover Image */}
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


                        {/* Submit */}
                        <div className="border-t pt-5">

                            <Button
                                type="submit"
                                className="h-11 w-full bg-emerald-700 px-7 text-white hover:bg-emerald-800"
                            >
                                Publish Event
                                <ArrowRight size={17} />
                            </Button>

                        </div>

                    </form>

                </div>

            </section>

        </main>
    );
};

export default CreateEvent;