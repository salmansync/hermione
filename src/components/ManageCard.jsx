"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    CalendarDays,
    MapPin,
    Pencil,
    Trash2,
    X,
    Save,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const ManageCard = ({ event }) => {
    const router = useRouter();

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [formData, setFormData] = useState({
        title: event.title || "",
        description: event.description || "",
        category: event.category || "",
        thumbnail: event.thumbnail || "",
        location: event.location || "",
        eventDate: event.eventDate
            ? new Date(event.eventDate).toISOString().slice(0, 10)
            : "",
        organization: event.organization || "",
        contactEmail: event.contactEmail || "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // UPDATE EVENT
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            // Get JWT token
            const { data, error } = await authClient.token();

            if (error || !data?.token) {
                throw new Error(error?.message || "Failed to get JWT token");
            }

            const token = data.token;

            const res = await fetch(
                `https://hermione-server-peach.vercel.app/events/${event._id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(formData),
                }
            );

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Failed to update event");
            }

            alert("Event updated successfully!");

            setIsEditing(false);
            router.refresh();

        } catch (error) {
            console.error(error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    // DELETE EVENT
    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmDelete) return;

        try {
            setDeleting(true);

            // Get JWT token
            const { data, error } = await authClient.token();

            if (error || !data?.token) {
                throw new Error(error?.message || "Failed to get JWT token");
            }

            const token = data.token;

            const res = await fetch(
                `https://hermione-server-peach.vercel.app/${event._id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Failed to delete event");
            }

            alert("Event deleted successfully!");

            router.refresh();

        } catch (error) {
            console.error(error);
            alert(error.message);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg">

            {/* Event Image */}
            <div className="relative h-56 bg-gray-100">
                {event.thumbnail && (
                    <Image
                        src={event.thumbnail}
                        alt={event.title || "Event"}
                        fill
                        className="object-cover"
                    />
                )}
            </div>

            {/* Event Information */}
            <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    {event.title}
                </h2>

                <p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={17} />
                    {event.eventDate
                        ? new Date(event.eventDate).toLocaleDateString("en-GB")
                        : "Date not available"}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={17} />
                    {event.location}
                </p>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
                    {event.description}
                </p>

                {/* Action Buttons */}
                <div className="mt-6 flex gap-3">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                    >
                        <Trash2 size={16} />
                        {deleting ? "Deleting..." : "Delete"}
                    </button>
                </div>

                <Link
                    href={`/events/${event._id}`}
                    className="mt-4 block text-center text-sm font-semibold text-emerald-700 hover:underline"
                >
                    View Event
                </Link>
            </div>

            {/* Edit Form */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
                    <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl sm:p-8">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-900">
                                Update Event
                            </h2>

                            <button
                                onClick={() => setIsEditing(false)}
                                className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                                aria-label="Close edit form"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-4">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Event Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="cleanup">Cleanup</option>
                                        <option value="plantation">Plantation</option>
                                        <option value="donation">Donation</option>
                                        <option value="education">Education</option>
                                        <option value="community">Community</option>
                                        <option value="awareness">Awareness</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Event Date
                                    </label>
                                    <input
                                        type="date"
                                        name="eventDate"
                                        value={formData.eventDate}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Thumbnail URL
                                </label>
                                <input
                                    type="url"
                                    name="thumbnail"
                                    value={formData.thumbnail}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Organization
                                    </label>
                                    <input
                                        type="text"
                                        name="organization"
                                        value={formData.organization}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Contact Email
                                </label>
                                <input
                                    type="email"
                                    name="contactEmail"
                                    value={formData.contactEmail}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600"
                                />
                            </div>

                            <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="rounded-lg border border-gray-200 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                                >
                                    <Save size={17} />
                                    {loading ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageCard;