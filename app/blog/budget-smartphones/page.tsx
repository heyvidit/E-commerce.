"use client";

import PageTemplate from "@/components/layout/PageTemplate";

export default function BudgetSmartphonesPage() {
  return (
    <PageTemplate title="Top 5 Budget Smartphones in 2025">
      <p>
        Looking for a smartphone that doesn’t break the bank? In 2025, affordable
        doesn’t mean compromising on performance. Here are the top 5 budget-friendly
        smartphones that deliver amazing value for money.
      </p>

      <div className="mt-8 space-y-6 text-left">
        <section>
          <h2 className="text-xl font-semibold mb-2">1. Samsung Galaxy A16</h2>
          <p>
            Samsung’s latest A-series model offers a crisp AMOLED display, excellent
            battery life, and a powerful chipset at an affordable price point.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">2. Xiaomi Redmi Note 14</h2>
          <p>
            A favorite among power users, featuring a 108MP camera, fast charging,
            and MIUI optimization that makes it snappy and efficient.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">3. Realme Narzo X</h2>
          <p>
            Perfect for gamers and multitaskers with its high-refresh display and
            MediaTek G-series processor.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">4. Motorola G75 5G</h2>
          <p>
            Clean Android experience, reliable 5G performance, and great design —
            all under a competitive price tag.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">5. Infinix Note 13 Pro</h2>
          <p>
            An underdog in the budget segment with excellent specs, ideal for those
            who want a premium feel without the premium price.
          </p>
        </section>

        <p className="mt-8">
          💡 <strong>Pro Tip:</strong> Always look for models that offer at least
          90Hz displays and 5000mAh batteries — they make the biggest difference
          in daily usability.
        </p>
      </div>
    </PageTemplate>
  );
}
