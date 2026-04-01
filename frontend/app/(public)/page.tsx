"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Star,
  Search,
  CalendarPlus,
  Handshake,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import gsap from "gsap";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";

const steps = [
  {
    icon: Search,
    title: "Discover Shops",
    desc: "Browse popular places around your location.",
  },
  {
    icon: CalendarPlus,
    title: "Create or Join Hangouts",
    desc: "Start a meetup or join an existing one.",
  },
  {
    icon: Handshake,
    title: "Meet People",
    desc: "Connect with others in real life.",
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }, (_, i) => (
      <Star key={i} className="h-4 w-4 fill-landing-gold text-landing-gold" />
    ))}
  </div>
);

const Landing = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-title", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap.from(".hero-sub", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: "power3.out",
      });
      gsap.from(".hero-btns", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.3,
        ease: "power3.out",
      });
      gsap.from(".float-card", {
        scale: 0.85,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        delay: 0.5,
        ease: "back.out(1.4)",
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-background text-landing-text font-geist"
    >
      <Hero />

      <About />

      <section className="relative px-6 py-24 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            How it Works
          </h2>
          <p className="mx-auto mt-3 max-w-md text-landing-text/60">
            Discover places, connect with people, and create experiences in just
            a few steps.
          </p>
        </div>

        <div className="relative mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="absolute -top-5 text-xs font-bold tracking-widest text-landing-gold/70">
                {`0${i + 1}`}
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-landing-gold/15 shadow-md transition group-hover:scale-105 group-hover:shadow-lg">
                <Icon className="h-7 w-7 text-landing-gold transition group-hover:rotate-6" />
              </div>

              <h3 className="mt-6 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-landing-text/60">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Landing;

const Hero = () => {
  const floatingReviews = [
    {
      text: '"Found the coziest coffee shop around the corner!"',
      author: "Jordan",
      stars: 5,
    },
    {
      text: '"Joined a study hangout — made 3 new friends."',
      author: "Priya",
      stars: 5,
    },
    {
      text: '"Love the community vibe. Feels safe and fun."',
      author: "Daniel",
      stars: 4,
    },
    {
      text: '"Perfect for discovering hidden gems in the city."',
      author: "Sofia",
      stars: 5,
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden flex justify-center">
      <div className="relative flex-1 px-6 pb-24 pt-20 md:px-12 md:pt-32">
        <div className="relative mx-auto max-w-3xl my-32 text-center z-10">
          <h1 className="hero-title text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
            Discover places.
            <br />
            Meet people nearby.
          </h1>
          <p className="hero-sub mx-auto mt-5 max-w-lg text-base text-landing-text/60 md:text-lg">
            Find shops, create hangouts, and connect with people in your area.
          </p>
          <div className="hero-btns mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/hangouts">
              <Button className="rounded-full bg-landing-gold px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-landing-gold/20 hover:bg-landing-gold/90">
                Explore Hangouts <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/signup">
              <Button
                variant="outline"
                className="rounded-full border-landing-gold/30 px-8 py-3 text-sm font-semibold text-landing-text hover:text-landing-text hover:bg-landing-gold/5"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        <LandingReviewCard
          className="absolute -left-30 bottom-32 w-56 -rotate-12 md:left-0 lg:left-12"
          floatingReviews={floatingReviews[0]}
        />

        <LandingReviewCard
          className="absolute -left-30 top-0 w-52 rotate-6 md:left-0 md:top-18 lg:left-16"
          floatingReviews={floatingReviews[1]}
        />

        <LandingReviewCard
          className="absolute -right-30 top-0 w-52 -rotate-12 md:right-0 md:top-18 lg:right-32"
          floatingReviews={floatingReviews[2]}
        />

        <LandingReviewCard
          className="absolute -right-30 bottom-32 w-56 rotate-6 md:right-0 lg:right-20"
          floatingReviews={floatingReviews[3]}
        />
      </div>
    </section>
  );
};

const LandingReviewCard = ({
  floatingReviews,
  className,
}: {
  floatingReviews: { text: string; author: string; stars: number };
  className: string;
}) => {
  return (
    <div
      className={cn(
        "float-card absolute w-56 rounded-2xl bg-white/80 p-4 shadow-xl backdrop-blur-sm z-0 opacity-80 lg:opacity-100 lg:z-20",
        className,
      )}
    >
      <Stars count={floatingReviews.stars} />
      <p className="mt-2 text-xs leading-relaxed text-landing-text/80">
        {floatingReviews.text}
      </p>
      <p className="mt-1 text-[11px] font-medium text-landing-text/50">
        ~ {floatingReviews.author}
      </p>
    </div>
  );
};

const About = () => {
  const safetyPoints = [
    {
      icon: ShieldCheck,
      title: "Verified Profiles",
      desc: "Every user goes through identity verification.",
      color: "#228B22",
    },
    {
      icon: MapPin,
      title: "Location-aware Hangouts",
      desc: "Meetups are geo-tagged for transparency.",
      color: "#0080FE",
    },
    {
      icon: Star,
      title: "Community Reviews",
      desc: "Rate and review to build trust together.",
      color: "#FFD700",
    },
  ];
  return (
    <section className="px-6 py-6 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/about.jpg"
                width={400}
                height={350}
                alt="People connecting"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-landing-gold/10 blur-2xl" />
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Connect, explore, and belong
            </h2>

            <p className="mt-4 text-landing-text/70">
              Our platform helps you discover local places, create meaningful
              hangouts, and connect with people around you — all in a simple,
              intuitive way.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Discover nearby shops and hidden gems",
                "Create and join local hangouts",
                "Meet people with shared interests",
                "Explore your city in a new way",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-landing-gold" />
                  <span className="text-sm text-landing-text/80">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-6">
              {safetyPoints.map(({ icon: Icon, title, color }, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2 rounded-xl max-w-32"
                >
                  <div className="flex h-10 w-10 items-center justify-center">
                    <Icon
                      className="h-5 w-5 text-landing-text/70"
                      color={color}
                    />
                  </div>
                  <span className="text-sm font-medium text-center">
                    {title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
