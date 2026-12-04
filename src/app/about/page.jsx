import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    HeartHandshake,
    Target,
    Eye,
    Leaf,
    Users,
    HandHeart,
    ArrowRight,
    Sparkles,
} from "lucide-react";

const AboutPage = () => {
    const values = [
        {
            icon: HeartHandshake,
            title: "Compassion",
            description:
                "We believe in kindness, empathy and helping people who need support.",
        },
        {
            icon: Users,
            title: "Community",
            description:
                "We bring people together to build stronger and more connected communities.",
        },
        {
            icon: Leaf,
            title: "Sustainability",
            description:
                "We encourage responsible actions that create a better future for everyone.",
        },
        {
            icon: HandHeart,
            title: "Participation",
            description:
                "We believe everyone has something valuable to contribute.",
        },
    ];

    return (
        <main className="bg-white">

            {/* Hero */}
            <section className="bg-[#f1f8f3] py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                        <Sparkles size={16} />
                        ABOUT Hermione
                    </span>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-7">
                        Together We Make
                        <span className="block text-emerald-700">
                            Impact.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-gray-600 mt-6 leading-8 text-lg">
                        We believe that meaningful change starts when
                        ordinary people come together with extraordinary
                        intentions.
                    </p>

                    <Link
                        href="/upcoming-events"
                        className="inline-flex items-center gap-2 mt-8 rounded-xl bg-emerald-700 px-7 py-4 font-bold text-white hover:bg-emerald-800 transition"
                    >
                        Explore Events
                        <ArrowRight size={19} />
                    </Link>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">

                    <div className="relative h-87.5 md:h-117.5 rounded-3xl overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85"
                            alt="Community volunteers working together"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <p className="text-sm font-bold tracking-widest text-emerald-700">
                            OUR STORY
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 leading-tight">
                            A Small Initiative Can Create a Big Difference.
                        </h2>

                        <p className="text-gray-500 mt-6 leading-8">
                            Hermione is a community-focused platform designed
                            to connect people with meaningful social
                            initiatives. We want to make it easier for
                            everyone to discover events, participate in
                            activities and contribute to positive change.
                        </p>

                        <p className="text-gray-500 mt-4 leading-8">
                            Whether it is planting trees, distributing
                            food, supporting education or helping people
                            in need, we believe every good initiative
                            deserves attention and participation.
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-emerald-700 font-bold">
                            <HeartHandshake size={24} />
                            Together, we can do more.
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-[#f5f9f5]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-7">

                    <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100">
                        <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
                            <Target size={28} className="text-emerald-700" />
                        </div>

                        <h2 className="text-2xl font-bold mt-6 text-gray-900">
                            Our Mission
                        </h2>

                        <p className="text-gray-500 leading-8 mt-4">
                            To connect passionate individuals with
                            community initiatives and make volunteering
                            accessible, meaningful and impactful for
                            everyone.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100">
                        <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
                            <Eye size={28} className="text-emerald-700" />
                        </div>

                        <h2 className="text-2xl font-bold mt-6 text-gray-900">
                            Our Vision
                        </h2>

                        <p className="text-gray-500 leading-8 mt-4">
                            To build a world where communities support
                            one another, people actively participate in
                            social development and every small effort
                            creates lasting change.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <p className="text-sm font-bold tracking-widest text-emerald-700">
                            WHAT WE BELIEVE
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            The Values That Guide Us
                        </h2>

                        <p className="text-gray-500 mt-4 leading-7">
                            Our values inspire every initiative and
                            every connection we make.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="rounded-2xl border border-gray-100 p-7 hover:shadow-lg hover:border-emerald-200 transition"
                                >
                                    <div className="w-13 h-13 rounded-xl bg-emerald-100 flex items-center justify-center">
                                        <Icon size={25} className="text-emerald-700" />
                                    </div>

                                    <h3 className="text-xl font-bold mt-5 text-gray-900">
                                        {value.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-7 mt-3">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl bg-emerald-800 p-9 md:p-16 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">
                            Be Part of Something Meaningful.
                        </h2>

                        <p className="text-emerald-100 mt-4 max-w-xl mx-auto leading-7">
                            Discover a cause, join an event and start
                            making a difference in your community.
                        </p>

                        <Link
                            href="/upcoming-events"
                            className="inline-flex items-center gap-2 mt-8 bg-white text-emerald-800 rounded-xl px-7 py-4 font-bold hover:bg-emerald-50 transition"
                        >
                            Find an Event
                            <ArrowRight size={19} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default AboutPage;