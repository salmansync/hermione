import React from "react";
import Link from "next/link";
import {
    Mail,
    MapPin,
    Phone,
    Clock,
    Send,
    MessageCircle,
    ArrowRight,
    Globe,
    Share2,
} from "lucide-react";

const ContactPage = () => {
    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            value: "hello@uddog.org",
            description: "Send us your questions anytime.",
        },
        {
            icon: Phone,
            title: "Call Us",
            value: "+880 1XXX-XXXXXX",
            description: "Available for general inquiries.",
        },
        {
            icon: MapPin,
            title: "Our Location",
            value: "Dhaka, Bangladesh",
            description: "Connecting communities across Bangladesh.",
        },
        {
            icon: Clock,
            title: "Working Hours",
            value: "Saturday – Thursday",
            description: "9:00 AM – 6:00 PM",
        },
    ];

    const faqs = [
        {
            question: "How can I join a community event?",
            answer:
                "Create an account, explore upcoming events and click the Join This Event button.",
        },
        {
            question: "Can I organize my own event?",
            answer:
                "Yes! Log in to your account and use the Create Event option to publish your initiative.",
        },
        {
            question: "Is Uddog free to use?",
            answer:
                "Uddog is designed to help people discover and participate in community initiatives.",
        },
    ];

    return (
        <main className="bg-white">

            {/* Hero */}
            <section className="bg-[#f1f8f3] py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                    <p className="text-sm font-bold tracking-widest text-emerald-700">
                        GET IN TOUCH
                    </p>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-4">
                        Lets Start a
                        <span className="block text-emerald-700">
                            Conversation.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-gray-600 mt-6 text-lg leading-8">
                        Have a question, an idea or want to collaborate?
                        We would love to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Information */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {contactInfo.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-emerald-200 transition"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                                        <Icon size={23} className="text-emerald-700" />
                                    </div>

                                    <h3 className="font-bold text-lg text-gray-900 mt-5">
                                        {item.title}
                                    </h3>

                                    <p className="font-semibold text-emerald-700 mt-2">
                                        {item.value}
                                    </p>

                                    <p className="text-sm text-gray-500 mt-2 leading-6">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* Contact Form */}
            <section className="pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">

                    {/* Left Content */}
                    <div className="bg-emerald-800 rounded-3xl p-8 md:p-12 text-white flex flex-col justify-between">

                        <div>
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                                <MessageCircle size={27} />
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold mt-7 leading-tight">
                                We Would Love to Hear From You.
                            </h2>

                            <p className="text-emerald-100 mt-5 leading-8">
                                Whether you want to organize an event,
                                volunteer, partner with us or simply
                                share an idea, our community is always
                                open to new conversations.
                            </p>
                        </div>

                        <div className="mt-12 pt-8 border-t border-emerald-600">
                            <p className="text-emerald-100 text-sm">
                                Together We Make Impact
                            </p>

                            <div className="flex items-center gap-4 mt-5">
                                <Link
                                    href="/"
                                    aria-label="Community Page"
                                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                                >
                                    <Globe size={20} />
                                </Link>

                                <Link
                                    href="/"
                                    aria-label="Share"
                                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                                >
                                    <Share2 size={20} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Form UI */}
                    <div className="rounded-3xl border border-gray-100 shadow-sm p-7 md:p-10">

                        <h2 className="text-2xl font-bold text-gray-900">
                            Send Us a Message
                        </h2>

                        <p className="text-gray-500 mt-2 text-sm">
                            Fill in the details below and let us know
                            how we can help.
                        </p>

                        <form className="mt-8 space-y-5">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    required
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="What is this about?"
                                    required
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    rows={5}
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition"
                                />
                            </div>

                            <button
                                type="button"
                                className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-4 font-bold text-white hover:bg-emerald-800 transition"
                            >
                                Send Message
                                <Send size={18} />
                            </button>

                            <p className="text-xs text-gray-400 text-center">
                                Contact form UI preview. Connect a backend
                                endpoint to receive messages.
                            </p>
                        </form>

                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-[#f5f9f5]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center mb-12">
                        <p className="text-sm font-bold tracking-widest text-emerald-700">
                            NEED HELP?
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <details
                                key={faq.question}
                                className="group bg-white rounded-2xl border border-gray-100 p-6"
                            >
                                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-gray-900">
                                    <span>
                                        {index + 1}. {faq.question}
                                    </span>

                                    <span className="text-emerald-700 text-xl group-open:rotate-45 transition-transform">
                                        +
                                    </span>
                                </summary>

                                <p className="text-gray-500 leading-7 mt-4">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <p className="text-gray-500">
                            Still have questions?
                        </p>

                        <Link
                            href="/upcoming-events"
                            className="inline-flex items-center gap-2 mt-3 font-bold text-emerald-700 hover:gap-3 transition-all"
                        >
                            Explore Events
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                </div>
            </section>

        </main>
    );
};

export default ContactPage;