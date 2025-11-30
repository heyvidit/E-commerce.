"use client";

import PageTemplate from "@/components/layout/PageTemplate";

export default function ReturnsPage() {
  return (
    <PageTemplate title="Returns & Refunds">
      <p>
        Your satisfaction is our priority. If you’re not happy with your purchase, you can return it within <strong>7 days</strong> of delivery.
      </p>
      <ul className="mt-6 text-left space-y-3">
        <li>✔ Items must be unused and in original packaging.</li>
        <li>✔ Refunds are processed within 5–7 business days after inspection.</li>
        <li>✔ To initiate a return, contact us at <strong>support@shopifylite.com</strong>.</li>
      </ul>
    </PageTemplate>
  );
}
