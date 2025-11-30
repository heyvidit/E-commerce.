"use client";

import PageTemplate from "@/components/layout/PageTemplate";

export default function TermsPage() {
  return (
    <PageTemplate title="Terms & Conditions">
      <p>
        Welcome to <strong>Shopify Lite</strong>. By accessing or using our website,
        you agree to comply with and be bound by the following Terms and Conditions.
        Please read them carefully before using our services.
      </p>

      <div className="mt-8 text-left space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-2">1. Use of Our Website</h2>
          <p>
            You agree to use this website only for lawful purposes. You must not
            misuse our site by knowingly introducing viruses, attempting unauthorized
            access, or using it for fraudulent activities.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">2. Product Information</h2>
          <p>
            We strive to display product details as accurately as possible. However,
            slight variations in color, size, or packaging may occur. Prices and
            availability are subject to change without notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">3. Orders & Payments</h2>
          <p>
            When you place an order, you agree that all information provided is
            accurate. We reserve the right to cancel any order due to payment issues
            or stock unavailability.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">4. Returns & Refunds</h2>
          <p>
            Please refer to our <a href="/returns" className="text-amber-500 hover:underline">Returns Policy</a> 
            for detailed information regarding returns, replacements, and refund timelines.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">5. Limitation of Liability</h2>
          <p>
            We are not responsible for indirect, incidental, or consequential damages
            arising from the use or inability to use our services or products.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">6. Privacy</h2>
          <p>
            Your use of our website is also governed by our{" "}
            <a href="/privacy" className="text-amber-500 hover:underline">Privacy Policy</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">7. Updates to These Terms</h2>
          <p>
            We may update these terms periodically. Continued use of the website
            after changes implies your acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">8. Contact Us</h2>
          <p>
            For questions regarding these terms, contact us at{" "}
            <strong>legal@shopifylite.com</strong>.
          </p>
        </section>
      </div>
    </PageTemplate>
  );
}
