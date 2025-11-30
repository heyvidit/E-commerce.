"use client";

import PageTemplate from "@/components/layout/PageTemplate";

export default function BeautyHacksPage() {
  return (
    <PageTemplate title="Beauty Hacks You’ll Love">
      <p>
        Discover quick, effective beauty hacks to elevate your daily routine — 
        from skincare shortcuts to smart makeup tips that actually work!
      </p>

      <div className="mt-8 space-y-6 text-left">
        <section>
          <h2 className="text-xl font-semibold mb-2">1. Ice Cubes for Glowing Skin</h2>
          <p>
            Rubbing ice cubes on your face for 2 minutes improves circulation and
            gives your skin a fresh, natural glow instantly.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">2. Lip Balm as Highlighter</h2>
          <p>
            Dab a small amount of lip balm on your cheekbones for a dewy finish
            — perfect for that effortless, natural look.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">3. DIY Hair Mask</h2>
          <p>
            Mix banana, honey, and coconut oil for a nourishing hair mask that
            brings instant shine and smoothness.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">4. Cold Spoon Trick</h2>
          <p>
            Store two spoons in the freezer and use them under your eyes to reduce
            puffiness and dark circles within minutes.
          </p>
        </section>

        <p className="mt-8">
          ✨ <strong>Bonus Tip:</strong> Drink plenty of water and get enough sleep —
          no hack beats good hydration and rest for great skin!
        </p>
      </div>
    </PageTemplate>
  );
}
