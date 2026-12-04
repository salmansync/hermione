import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    CalendarDays,
    MapPin,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";

const JoinedCard = ({ event }) => {
    return (
        <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300">

            {/* Event Image */}
            <div className="relative h-56 overflow-hidden bg-gray-100">
                {event.thumbnail && (
                    <Image
                        src={event.thumbnail}
                        alt={event.title || "Event image"}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                )}
            </div>

            {/* Card Content */}
            <div className="p-5 space-y-4">

                {/* Joined Badge */}
                <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-emerald-600">
                        {event.organization || "Community Event"}
                    </span>

                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                        <CheckCircle2 size={14} />
                        Joined
                    </span>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 line-clamp-1">
                    {event.title}
                </h2>

                {/* Description (optional) */}
                {event.description && (
                    <p className="text-sm leading-6 text-gray-500 line-clamp-3">
                        {event.description}
                    </p>
                )}

                {/* Event Information */}
                <div className="space-y-3 text-sm text-gray-600">

                    <div className="flex items-center gap-2">
                        <CalendarDays
                            size={17}
                            className="text-emerald-600 shrink-0"
                        />
                        <span>{event.eventDate}</span>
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
                        href={`/events/${event.eventId}`}
                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-700 px-4 py-3 font-semibold text-white hover:bg-emerald-800 transition-colors"
                    >
                        View Details
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default JoinedCard;