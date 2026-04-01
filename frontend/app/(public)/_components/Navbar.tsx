"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = ["Discover", "Hangouts", "Shops"];

  return (
    <>
      <nav className="sticky top-0 z-50 flex h-18 items-center justify-between bg-background/95 px-6 backdrop-blur-md md:px-12">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          chuoms
        </Link>

        <div className="hidden gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l}
              href="#"
              className="text-sm font-medium text-landing-text/70 transition-colors hover:text-landing-text"
            >
              {l}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="#"
            className="text-sm font-medium text-landing-text/70 hover:text-landing-text"
          >
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="#">
            <Button className="rounded-full text-white text-sm font-semibold px-6">
              Sign Up
            </Button>
          </Link>
        </div>

        {/* mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* mobile menu */}
      {mobileOpen && (
        <div className="inset-x-0 sticky top-16 z-40 bg-background/95a px-6 py-4 md:hidden">
          {navLinks.map((l) => (
            <Link
              key={l}
              href="#"
              className="block py-2 text-sm font-medium text-landing-text/70"
              onClick={() => setMobileOpen(false)}
            >
              {l}
            </Link>
          ))}
          <div className="mt-8 flex items-center gap-4 text-center">
            <Link href="#">
              <Button className="w-full rounded-full bg-landing-gold text-sm font-semibold text-white hover:bg-landing-gold/90">
                Sign Up
              </Button>
            </Link>
            <Link href="#" className="text-sm font-medium text-landing-text/70">
              Login
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
