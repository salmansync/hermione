import Link from "next/link";
import {
    Mail,
    MapPin,
    Phone,
    Heart,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#102c22] text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

                {/* Brand */}
                <div>
                    <Link href="/" className="text-3xl font-extrabold tracking-tight">
                        Hermione<span className="text-emerald-400">.</span>
                    </Link>

                    <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300">
                        Together We Make Impact. Bringing people together to build a
                        stronger, kinder, and better community.
                    </p>

                    {/* Social Links */}
                    <div className="mt-6 flex gap-3">
                        <Link
                            href="/"
                            aria-label="Facebook"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 font-bold transition hover:bg-emerald-600"
                        >
                            f
                        </Link>

                        <Link
                            href="/"
                            aria-label="Instagram"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 font-bold transition hover:bg-emerald-600"
                        >
                            ig
                        </Link>

                        <Link
                            href="/"
                            aria-label="LinkedIn"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 font-bold transition hover:bg-emerald-600"
                        >
                            in
                        </Link>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-bold">Quick Links</h3>

                    <ul className="mt-6 space-y-4 text-sm text-gray-300">
                        <li>
                            <Link href="/" className="transition hover:text-emerald-400">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="transition hover:text-emerald-400">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link href="/events" className="transition hover:text-emerald-400">
                                All Events
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/upcoming-events"
                                className="transition hover:text-emerald-400"
                            >
                                Upcoming Events
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="transition hover:text-emerald-400">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Causes */}
                <div>
                    <h3 className="text-lg font-bold">Our Causes</h3>

                    <ul className="mt-6 space-y-4 text-sm text-gray-300">
                        <li>Environmental Care</li>
                        <li>Community Support</li>
                        <li>Education</li>
                        <li>Donation Drives</li>
                        <li>Social Awareness</li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-bold">Get In Touch</h3>

                    <div className="mt-6 space-y-5 text-sm text-gray-300">
                        <p className="flex items-start gap-3">
                            <MapPin size={19} className="shrink-0 text-emerald-400" />
                            Bangladesh
                        </p>

                        <p className="flex items-center gap-3">
                            <Mail size={19} className="shrink-0 text-emerald-400" />
                            hello@uddog.org
                        </p>

                        <p className="flex items-center gap-3">
                            <Phone size={19} className="shrink-0 text-emerald-400" />
                            +880 1XXX-XXXXXX
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center text-sm text-gray-400 sm:flex-row lg:px-8">
                    <p>
                        © {new Date().getFullYear()} Hermione. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1">
                        Made with
                        <Heart
                            size={15}
                            className="fill-red-500 text-red-500"
                        />
                        for a better community.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;