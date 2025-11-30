"use client";

import PageTemplate from "@/components/layout/PageTemplate";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <PageTemplate title="Contact Us">
      <p>We’d love to hear from you! Reach out anytime via email or our contact form below.</p>

      <form className="max-w-lg mx-auto mt-8 space-y-4 text-left">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg p-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg p-3"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg p-3 h-32"
        />
        <Button className="w-full bg-amber-500 text-white hover:bg-amber-600">
          Send Message
        </Button>
      </form>
    </PageTemplate>
  );
}
