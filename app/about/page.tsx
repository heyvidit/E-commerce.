"use client";
import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { motion, Variants } from "framer-motion";

export default function AboutPage() {
  const { theme } = useTheme();

  const mainBg = theme === "dark" ? "bg-neutral-950" : "bg-white";
  const mainText = theme === "dark" ? "text-white" : "text-gray-900";
  const headingColor = theme === "dark" ? "text-yellow-400" : "text-orange-500";
  const subTextColor = theme === "dark" ? "text-gray-300" : "text-gray-700";
  const accentColor = theme === "dark" ? "text-yellow-400" : "text-orange-500";
  const teamNameColor = theme === "dark" ? "text-white" : "text-gray-900";
  const teamRoleColor = theme === "dark" ? "text-gray-400" : "text-gray-600";

  const features = [
    {
      title: "Seamless Shopping Experience",
      description:
        "Our platform ensures fast and intuitive navigation, making online shopping effortless for customers.",
      image:
        "https://cdn.prod.website-files.com/634e928d7acf0e5b9297c41b/66d6c3c373413c27493e69bb_63b43e0b49547412d4514231_Customer%2520Experience%2520Journey-min.jpeg",
    },
    {
      title: "Secure Payments",
      description:
        "Shop confidently with our fully encrypted and trusted payment gateways for maximum peace of mind.",
      image:
        "https://www.shutterstock.com/image-illustration/secure-payment-design-260nw-589663346.jpg",
    },
    {
      title: "Real-time Inventory",
      description:
        "Keep track of products and availability in real time with minimal latency and maximum accuracy.",
      image:
        "https://www.crossml.com/wp-content/uploads/2024/12/real-time-inventory-tracking.jpg",
    },
  ];

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Lead Developer & Architect",
      description:
        "Alex specializes in building scalable React applications and loves clean, performant code.",
      image:
        "https://winatalent.com/blog/wp-content/uploads/2024/03/Lead-Developer-vs.-Senior-Developer.jpg",
    },
    {
      name: "Jamie Lee",
      role: "UI/UX Designer",
      description:
        "Jamie crafts intuitive and beautiful user experiences with a keen eye for detail.",
      image:
        "https://media.licdn.com/dms/image/v2/D4E03AQHgK4Yw7cjc9A/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1679429055370?e=2147483647&v=beta&t=tqs6mWEldV6CKZFv2U13aUic6f1tGx4yPaWyikoBDxc",
    },
    {
      name: "Morgan Smith",
      role: "Marketing Lead",
      description:
        "Morgan drives brand awareness and customer engagement strategies across multiple channels.",
      image:
        "https://www.friedfrank.com/uploads/images/6fa5b009f6705f3d6dbc0d97d15a7e6b.png",
    },
  ];

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  };

  return (
    <>
      <Navbar />
      <main
        className={cn(
          "max-w-full mx-auto p-8 min-h-screen transition-colors duration-500 ease-in-out",
          mainBg,
          mainText
        )}
      >
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1
            className={cn(
              "text-5xl font-extrabold mb-4 tracking-tight",
              headingColor
            )}
          >
            About Shopify
          </h1>
          <p className={cn("text-lg max-w-2xl mx-auto", subTextColor)}>
            Shopify is a modern e-commerce platform designed to empower
            businesses to sell online effortlessly. We combine sleek design,
            powerful technology, and unmatched usability to create the ultimate
            shopping experience.
          </p>
        </motion.section>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-5xl mx-auto text-center"
        >
          <h2 className={cn("text-3xl font-semibold mb-6", headingColor)}>
            Our Mission
          </h2>
          <p className={cn("text-lg leading-relaxed", subTextColor)}>
            Our mission is to make e-commerce accessible, reliable, and
            enjoyable for everyone. We believe that great technology should
            simplify your business, not complicate it.
          </p>
        </motion.section>

        {/* Why Shopify Section — Redesigned */}
        <section className="mb-24 max-w-6xl mx-auto">
          <h2
            className={cn(
              "text-3xl font-semibold mb-12 text-center",
              headingColor
            )}
          >
            Why Shopify?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={cn(
                  "relative group rounded-2xl overflow-hidden",
                  "border border-gray-200 dark:border-neutral-800",
                  "bg-white/80 dark:bg-neutral-900/70 backdrop-blur-sm",
                  "shadow-md hover:shadow-xl transition-all duration-500"
                )}
              >
                <div className="relative w-full h-48 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                </div>

                <div className="p-6 text-center">
                  <h3
                    className={cn(
                      "text-xl font-semibold mb-3 tracking-tight",
                      headingColor
                    )}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={cn(
                      "text-sm leading-relaxed",
                      "text-gray-600 dark:text-gray-300"
                    )}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-6xl mx-auto"
        >
          <h2
            className={cn("text-3xl font-semibold mb-8 text-center", headingColor)}
          >
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-500 bg-white dark:bg-neutral-900"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 rounded-full mb-4 object-cover border-2 border-yellow-400 dark:border-yellow-500"
                />
                <h3 className={cn("text-xl font-bold", teamNameColor)}>
                  {member.name}
                </h3>
                <p className={cn(teamRoleColor)}>{member.role}</p>
                <p
                  className={cn("mt-2 text-gray-600 dark:text-gray-300 text-sm")}
                >
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl mx-auto text-center"
        >
          <h2 className={cn("text-3xl font-semibold mb-4", headingColor)}>
            Get in Touch
          </h2>
          <p className={cn("text-lg leading-relaxed mb-4", subTextColor)}>
            Have questions or feedback? Reach out to our support team anytime.
          </p>
          <a
            href="mailto:support@shopify.com"
            className={cn(
              "inline-block px-6 py-3 rounded-full font-semibold border-2 border-transparent hover:border-orange-500 transition-colors duration-300",
              accentColor
            )}
          >
            support@shopify.com
          </a>
        </motion.section>
      </main>

      <Footer />
    </>
  );
}
