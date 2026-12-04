import EventCard from "@/components/EventCard";

const EventsPage = async () => {
    const res = await fetch("http://localhost:8000/events", {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch events");
    }

    const events = await res.json();

    return (
        <main className="min-h-screen bg-[#FAFAF5]">
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

                {/* Page Heading */}
                <div className="mb-12 text-center">
                    <p className="text-sm font-bold uppercase tracking-[3px] text-emerald-700">
                        UDDOG COMMUNITY
                    </p>

                    <h1 className="mt-4 text-4xl font-extrabold text-emerald-950 sm:text-5xl">
                        All Events
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-stone-600">
                        Explore all community events and discover opportunities
                        to make a positive impact together.
                    </p>

                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-emerald-700" />
                </div>

                {/* Event Count */}
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-emerald-950">
                        Community Events
                    </h2>

                    <span className="rounded-full bg-emerald-100 px-5 py-2 text-base font-bold text-emerald-800">
                        {events.length} Events
                    </span>
                </div>

                {/* All Events */}
                {events.length > 0 ? (
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => (
                            <EventCard
                                key={event._id}
                                event={event}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-emerald-200 bg-white px-6 py-20 text-center">
                        <div className="text-5xl">🌱</div>

                        <h3 className="mt-5 text-2xl font-bold text-emerald-950">
                            No Events Available
                        </h3>

                        <p className="mt-3 text-base text-stone-500">
                            There are no events to show right now.
                        </p>
                    </div>
                )}
            </section>
        </main>
    );
};

export default EventsPage;