"use client";

import PageTemplate from "@/components/layout/PageTemplate";

export default function FAQPage() {
  return (
    <PageTemplate title="Frequently Asked Questions">
      <p>Here are some of the most common questions our customers ask:</p>
      <ul className="text-left mt-6 space-y-4">
        <li>
          <strong>Q:</strong> How long does delivery take?<br />
          <strong>A:</strong> Most orders arrive within 3–5 business days.
        </li>
        <li>
          <strong>Q:</strong> Can I track my order?<br />
          <strong>A:</strong> Yes, once shipped, you’ll receive a tracking link by email.
        </li>
        <li>
          <strong>Q:</strong> Do you offer international shipping?<br />
          <strong>A:</strong> Currently, we ship within India only.
        </li>
      </ul>
    </PageTemplate>
  );
}
