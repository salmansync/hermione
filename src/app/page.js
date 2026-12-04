import Banner from '@/components/Banner';
import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  MapPin,
  Phone,
  Heart,
  TreePine,
  HeartHandshake,
  GraduationCap,
  HandHeart,
  Users,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
} from 'lucide-react';

const causes = [
  {
    title: 'Environmental Care',
    description:
      'Join hands to protect nature, plant trees, and keep our surroundings clean.',
    icon: TreePine,
  },
  {
    title: 'Community Support',
    description:
      'Support people in need and build a stronger, more caring community.',
    icon: HeartHandshake,
  },
  {
    title: 'Education for All',
    description:
      'Help create learning opportunities for children and underprivileged people.',
    icon: GraduationCap,
  },
  {
    title: 'Donation Drives',
    description:
      "Share what you can and make a meaningful difference in someone's life.",
    icon: HandHeart,
  },
];

const steps = [
  {
    number: '01',
    title: 'Discover an Event',
    description:
      'Explore upcoming community events and find a cause that inspires you.',
  },
  {
    number: '02',
    title: 'Join the Community',
    description:
      'Register for an event and connect with people who share your passion.',
  },
  {
    number: '03',
    title: 'Make an Impact',
    description:
      'Show up, contribute your time, and create positive change together.',
  },
];

const galleryImages = [
  'photo-1559027615-cd4628902d4a',
  'photo-1469571486292-0ba58a3f068b',
  'photo-1531206715517-5c0ba140b2b8',
];

async function getEvents() {
  try {
    const res = await fetch('https://hermione-server-beryl.vercel.app/events', {
      cache: 'no-store',
    });

    if (!res.ok) return [];

    const data = await res.json();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return data
      .filter((event) => new Date(event.eventDate) >= today)
      .sort(
        (a, b) =>
          new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
      )
      .slice(0, 3);
  } catch (error) {
    console.error('Failed to fetch events:', error);
    return [];
  }
}

export default async function Home() {
  const events = await getEvents();

  return (
    <>
      <Banner />

      {/* About / Introduction Section */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 lg:px-8">
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=900&q=80"
              alt="People working together"
              width={700}
              height={550}
              className="h-[380px] w-full rounded-3xl object-cover"
            />
            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-emerald-700 p-6 text-white shadow-xl md:right-5">
              <Users size={30} />
              <p className="mt-2 text-xl font-bold">Together</p>
              <p className="text-sm text-emerald-100">We make impact</p>
            </div>
          </div>

          <div>
            <p className="mb-3 font-semibold uppercase tracking-widest text-emerald-700">
              About Uddog
            </p>
            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
              Small Actions Can Create
              <span className="text-emerald-700"> Big Changes.</span>
            </h2>
            <p className="mt-6 leading-8 text-gray-600">
              Uddog is a community-driven platform that brings people together
              through meaningful events and social initiatives. We believe
              everyone has the power to make a difference.
            </p>
            <p className="mt-4 leading-8 text-gray-600">
              From tree plantation to donation drives, we make it easier for
              people to discover opportunities and contribute to their
              communities.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-7 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              Discover Our Story <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section className="bg-[#f5f8f3] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-emerald-700">
              What We Care About
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Explore Our Causes
            </h2>
            <p className="mt-4 text-gray-600">
              Find your passion and become part of something meaningful.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {causes.map((cause) => {
              const Icon = cause.icon;

              return (
                <div
                  key={cause.title}
                  className="rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {cause.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {cause.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-emerald-700">
              Simple Process
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How Uddog Works
            </h2>
            <p className="mt-4 text-gray-600">
              Three simple steps to start making a difference.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl bg-[#f5f8f3] p-8">
                <p className="text-5xl font-extrabold text-emerald-200">
                  {step.number}
                </p>
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-[#f5f8f3] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-semibold uppercase tracking-widest text-emerald-700">
                Get Involved
              </p>
              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                Upcoming Events
              </h2>
              <p className="mt-3 text-gray-600">
                Be part of the change happening around you.
              </p>
            </div>

            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-900"
            >
              Explore All Events <ArrowUpRight size={19} />
            </Link>
          </div>

          {events.length > 0 ? (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <div
                  key={event._id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-56">
                    {event.thumbnail && (
                      <Image
                        src={event.thumbnail}
                        alt={event.title || 'Community event'}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>

                  <div className="p-6">
                    <p className="flex items-center gap-2 text-sm text-emerald-700">
                      <CalendarDays size={16} />
                      {event.eventDate
                        ? new Date(event.eventDate).toLocaleDateString(
                            'en-GB',
                            {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            },
                          )
                        : 'Date not available'}
                    </p>

                    <h3 className="mt-3 text-xl font-bold text-gray-900">
                      {event.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={16} />
                      {event.location}
                    </p>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
                      {event.description}
                    </p>

                    <Link
                      href={`/events/${event._id}`}
                      className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-700 hover:gap-3"
                    >
                      View Details <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white px-6 py-14 text-center">
              <CalendarDays className="mx-auto text-emerald-700" size={40} />
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                No Upcoming Events
              </h3>
              <p className="mt-2 text-gray-600">
                New community events will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Community Gallery */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 text-center">
            <p className="font-semibold uppercase tracking-widest text-emerald-700">
              Our Community
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Moments That Matter
            </h2>
            <p className="mt-4 text-gray-600">
              Every helping hand creates a story worth sharing.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((photo, index) => (
              <div
                key={photo}
                className={`relative overflow-hidden rounded-2xl ${
                  index === 1 ? 'lg:mt-10' : ''
                }`}
              >
                <Image
                  src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=80`}
                  alt="Uddog community activity"
                  width={800}
                  height={600}
                  className="h-72 w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-emerald-800 px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <HandHeart className="mx-auto mb-5" size={48} />
          <h2 className="text-3xl font-bold md:text-5xl">
            Be the Reason Someone Smiles Today.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-emerald-100">
            Your time, kindness, and effort can create a better tomorrow. Join
            Uddog and start making an impact today.
          </p>
          <Link
            href="/events"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
          >
            Join an Event <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
