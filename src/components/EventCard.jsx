import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    CalendarDays,
    MapPin,
    ArrowUpRight,
} from "lucide-react";

const EventCard = ({ event }) => {
    const {
        _id,
        title,
        description,
        thumbnail,
        location,
        eventDate,
        organization,
    } = event;

    const formattedDate = eventDate
        ? new Date(eventDate).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "Date not available";

    return (
        <div className="group overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

            {/* Event Image */}
            <div className="relative h-60 w-full overflow-hidden bg-emerald-50">
                {thumbnail ? (
                    <Image
                        src={thumbnail}
                        alt={title || "Community event"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-5xl">
                        🌱
                    </div>
                )}
            </div>

            {/* Event Information */}
            <div className="p-6">

                {/* Organization */}
                {organization && (
                    <p className="mb-2 text-sm font-semibold text-emerald-700">
                        {organization}
                    </p>
                )}

                {/* Title */}
                <h2 className="line-clamp-2 text-xl font-bold text-emerald-950 transition-colors group-hover:text-emerald-700">
                    {title}
                </h2>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-stone-600 line-clamp-3">
                    {description}
                </p>

                {/* Date */}
                <div className="mt-5 flex items-center gap-3 text-sm text-stone-600">
                    <CalendarDays
                        size={18}
                        className="shrink-0 text-emerald-700"
                    />
                    <span>{formattedDate}</span>
                </div>

                {/* Location */}
                <div className="mt-3 flex items-center gap-3 text-sm text-stone-600">
                    <MapPin
                        size={18}
                        className="shrink-0 text-emerald-700"
                    />
                    <span className="line-clamp-1">{location}</span>
                </div>

                {/* View Details Button */}
                <div className="mt-6 border-t border-emerald-100 pt-5">

                    <Link
                        href={`/events/${_id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
                    >
                        View Details

                        <ArrowUpRight
                            size={19}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default EventCard;