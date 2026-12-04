import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    HandHeart,
    Users,
    Heart,
    Leaf,
    MapPin,
} from "lucide-react";

const Banner = () => {
    return (
        <div>
            <section className="relative min-h-170 overflow-hidden bg-[#064E3B]">

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=90&w=2000')",
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-[#022C22]/95 via-[#064E3B]/75 to-[#064E3B]/20" />

                {/* Decorative Elements */}
                <div className="absolute -left-32 top-20 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -left-20 top-32 h-72 w-72 rounded-full border border-white/10" />

                {/* Main Content */}
                <div className="relative mx-auto flex min-h-170 max-w-7xl flex-col justify-center px-6 py-24 lg:px-10">

                    <div className="max-w-3xl">

                        {/* Badge */}
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-100/10 px-4 py-2 backdrop-blur-md">
                            <HandHeart size={17} className="text-emerald-300" />
                            <span className="text-xs font-semibold tracking-wide text-emerald-100 sm:text-sm">
                                COMMUNITY • SERVICE • CHANGE
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
                            Together for
                            <br />
                            a{" "}
                            <span className="relative inline-block text-emerald-300">
                                Better Tomorrow.
                                <svg
                                    className="absolute -bottom-3 left-0 w-full"
                                    viewBox="0 0 400 20"
                                    fill="none"
                                >
                                    <path
                                        d="M5 14 Q190 -5 395 10"
                                        stroke="#6EE7B7"
                                        strokeWidth="5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-9 max-w-xl text-base leading-8 text-emerald-50/80 sm:text-lg">
                            Small actions can create extraordinary changes.
                            Join hands with your community, support those in need,
                            and build a better world together.
                        </p>

                        {/* Buttons */}
                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/events"
                                className="group inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-950/20 transition-all hover:-translate-y-1 hover:bg-emerald-400"
                            >
                                Explore Events
                                <ArrowRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/create-event"
                                className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white hover:text-emerald-900"
                            >
                                Create Event
                                <ArrowUpRight size={18} />
                            </Link>
                        </div>

                    </div>

                    {/* Floating Impact Card */}
                    <div className="absolute bottom-10 right-8 hidden w-85 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl xl:block">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-emerald-100">
                                    Our Community Impact
                                </p>
                                <h3 className="mt-1 text-xl font-black text-white">
                                    Together we grow.
                                </h3>
                            </div>
                            <div className="rounded-2xl bg-emerald-400/20 p-3">
                                <Leaf className="text-emerald-300" size={25} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-white/10 p-4">
                                <Users size={20} className="text-emerald-300" />
                                <h4 className="mt-3 text-2xl font-black text-white">
                                    Community
                                </h4>
                                <p className="mt-1 text-xs text-emerald-100/70">
                                    Starts with you
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/10 p-4">
                                <Heart size={20} className="text-emerald-300" />
                                <h4 className="mt-3 text-2xl font-black text-white">
                                    Kindness
                                </h4>
                                <p className="mt-1 text-xs text-emerald-100/70">
                                    Creates change
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-100/80">
                            <MapPin size={15} />
                            Making an impact, locally.
                        </div>
                    </div>
                </div>

                {/* Bottom Curve */}
                <div className="absolute bottom-0 left-0 h-5 w-full rounded-t-[50%] bg-[#FAFAF5]" />
            </section>
        </div>
    );
};

export default Banner;