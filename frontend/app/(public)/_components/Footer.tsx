import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-landing-cream px-6 py-8 md:px-12">
      <div className="mx-auto grid gap-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold">chuoms</h3>
          <p className="mt-2 text-sm text-landing-text/60">
            Discover. Hangout. Connect.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 max-w-sm">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-landing-text/40">
              Product
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-landing-text/60">
              <li>
                <Link href="#" className="hover:text-landing-text">
                  Discover
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-landing-text">
                  Hangouts
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-landing-text">
                  Shops
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-landing-text/40">
              Company
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-landing-text/60">
              <li>
                <Link href="/contact" className="hover:text-landing-text">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-landing-text">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-sm">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-landing-text/40">
            Newsletter
          </h4>
          <p className="mt-3 text-sm text-landing-text/60">
            Get updates on new hangouts and features.
          </p>

          <div className="mt-4 flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="border-landing-khaki/40 bg-white/70 text-sm"
            />
            <Button className="bg-landing-gold text-white hover:bg-landing-gold/90">
              Join
            </Button>
          </div>
        </div>
      </div>

      <p className="mt-12 text-center text-xs text-landing-text/30">
        © 2026 chuoms. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
