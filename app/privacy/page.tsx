"use client";

import PageTemplate from "@/components/layout/PageTemplate";

export default function PrivacyPolicyPage() {
  return (
    <PageTemplate title="Privacy Policy">
      <p>
        We value your privacy. Your personal information is securely handled and never shared with third parties without consent.
      </p>
      <ul className="mt-6 text-left space-y-3">
        <li>🔸 We use cookies only to improve your browsing experience.</li>
        <li>🔸 Payment information is encrypted and never stored.</li>
        <li>🔸 You can request data deletion anytime via support.</li>
      </ul>
      <p className="mt-6">For more details, email <strong>privacy@shopifylite.com</strong>.</p>
    </PageTemplate>
  );
}
