"use client";

import data from "../data/data.json";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaInstagram, FaFacebook } from "react-icons/fa";

export default function Home() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

  // Categories
  const categories = ["All", ...new Set(data.projects.map(p => p.category))];

  // Filter logic
  const filteredProjects =
    activeFilter === "All"
      ? data.projects
      : data.projects.filter(p => p.category === activeFilter);

  return (
    <main className="bg-black text-white py-24 md:py-32 px-4 sm:px-6 md:px-20 lg:px-28">

      {/* ================= HERO ================= */}
      <section className="relative h-screen flex items-center justify-center text-center">

        <motion.img
          src="/images/hero.jpeg"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 px-4">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold"
          >
            {data.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-base sm:text-lg md:text-xl text-gray-300"
          >
            {data.tagline}
          </motion.p>

        </div>

      </section>


      {/* ================= GALLERY ================= */}
      <section className="py-20 px-4 sm:px-6 md:px-16">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10"
        >
          My Work
        </motion.h2>


        {/* ================= FILTER BUTTONS ================= */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">

          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-sm border rounded-full transition 
                ${activeFilter === cat
                  ? "bg-white text-black"
                  : "border-white text-white hover:bg-white hover:text-black"
                }`}
            >
              {cat}
            </button>
          ))}

        </div>


        {/* ================= GRID ================= */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >

          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{
                  opacity: 0,
                  y: 50,
                  x: index % 2 === 0 ? -20 : 20   // 👈 subtle left/right
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: index * 0.05
                }}
                viewport={{ once: false, amount: 0.2 }}
                onClick={() => router.push(`/project/${project.slug}`)}
                className="group relative overflow-hidden rounded-xl cursor-pointer"
              >

                {/* IMAGE */}
                <img
                  src={project.cover}
                  className="w-full h-[220px] sm:h-[260px] md:h-[300px] object-cover group-hover:scale-110 transition duration-500"
                />

                {/* MOBILE (auto visible after reveal) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: false }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center sm:hidden"
                >
                  <p className="text-sm font-semibold px-2 text-center">
                    {project.title}
                  </p>
                </motion.div>

                {/* DESKTOP (hover only) */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition hidden sm:flex items-center justify-center">
                  <p className="text-lg font-semibold text-center px-2">
                    {project.title}
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>

        </motion.div>

      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24 md:py-32 px-4 sm:px-6 md:px-20 lg:px-28">

        <div className="max-w-6xl mx-auto text-center">

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className={"text-3xl sm:text-4xl md:text-5xl font-semibold mb-16"}
          >
            Services
          </motion.h2>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            {[
              {
                title: "Wedding Films",
                desc: "Cinematic storytelling capturing your most special moments with emotion and elegance."
              },
              {
                title: "Pre-Wedding Shoots",
                desc: "Creative and romantic visuals designed to reflect your unique story."
              },
              {
                title: "Event Coverage",
                desc: "Professional photography & videography for events, functions, and celebrations."
              },
              {
                title: "Maternity Shoots",
                desc: "Graceful and heartfelt maternity sessions that celebrate motherhood with timeless and artistic visuals."
              },
              {
                title: "Modelling Shoots",
                desc: "High-end portraits and creative shoots designed to highlight personality, style, and professional presence."
              },
              {
                title: "Instagram Reels Creation",
                desc: "Short-form cinematic videos crafted to boost engagement, storytelling, and visual impact for social media."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: false }}
                className="p-6 rounded-2xl border border-white/10 hover:border-white/30 transition backdrop-blur-sm"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-24 md:py-32 px-4 sm:px-6 md:px-20 lg:px-28">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src="/images/hero.jpeg"  // 👉 replace with your photo
              className="w-full object-cover rounded-2xl"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
          >

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6">
              About Me
            </h2>

            <p className="text-gray-300 leading-relaxed mb-4">
              I am a passionate photographer and cinematographer focused on creating
              cinematic visuals that tell meaningful stories. My work is driven by
              emotion, creativity, and attention to detail.
            </p>

            <p className="text-gray-300 leading-relaxed mb-4">
              From weddings and events to creative shoots and reels, I aim to capture
              moments in a way that feels natural, timeless, and visually stunning.
            </p>

            <p className="text-gray-400 text-sm">
              Based in India • Available for bookings
            </p>

          </motion.div>

        </div>

      </section>

      {/* ================= BOOKING FORM ================= */}
      <section className="py-24 md:py-32 px-4 sm:px-6 md:px-20 lg:px-28 bg-black">

        <div className="max-w-4xl mx-auto">

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center mb-12"
          >
            Book a Shoot
          </motion.h2>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.target;

              const name = form.name.value;
              const phone = form.phone.value;
              const email = form.email.value;
              const event = form.event.value;
              const date = form.date.value;
              const budget = form.budget.value;
              const message = form.message.value;

              const text = `Hello, I want to book a shoot:

Name: ${name}
Phone: ${phone}
Email: ${email}
Event: ${event}
Date: ${date}
Budget: ${budget}
Message: ${message}`;

              const whatsappUrl = `https://wa.me/8391037376?text=${encodeURIComponent(text)}`;
              form.reset();
              window.open(whatsappUrl, "_blank");
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            {/* Name */}
            <input
              name="name"
              required
              placeholder="Full Name"
              className="p-3 bg-transparent border border-white/20 rounded-lg focus:outline-none"
            />

            {/* Phone */}
            <input
              name="phone"
              required
              placeholder="Phone Number"
              className="p-3 bg-transparent border border-white/20 rounded-lg focus:outline-none"
            />

            {/* Email */}
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              className="p-3 bg-transparent border border-white/20 rounded-lg focus:outline-none"
            />

            {/* Event Type */}
            <select
              name="event"
              className="p-3 bg-black border border-white/20 rounded-lg"
            >
              <option>Wedding</option>
              <option>Pre-Wedding</option>
              <option>Maternity</option>
              <option>Modelling</option>
              <option>Event</option>
              <option>Instagram Reels</option>
            </select>

            {/* Date */}
            <input
              name="date"
              type="date"
              className="p-3 bg-transparent border border-white/20 rounded-lg"
            />

            {/* Budget */}
            <input
              name="budget"
              placeholder="Budget (optional)"
              className="p-3 bg-transparent border border-white/20 rounded-lg"
            />

            {/* Message */}
            <textarea
              name="message"
              placeholder="Tell me about your shoot..."
              className="p-3 bg-transparent border border-white/20 rounded-lg md:col-span-2 h-28"
            />

            {/* Submit */}
            <button
              type="submit"
              className="md:col-span-2 py-3 bg-white text-black rounded-lg font-semibold hover:opacity-90 transition"
            >
              Send Booking Request
            </button>

          </form>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black border-t border-white/10 py-12 px-4 sm:px-6 md:px-20 lg:px-28">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

          {/* LEFT */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold">
              {data.name}
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Cinematic Photography & Videography
            </p>
          </div>

          {/* RIGHT - ICONS */}
          <div className="flex gap-6 text-gray-400">

            <a href="tel:8391037376" className="hover:text-white transition hover:scale-110">
              <FiPhone size={20} />
            </a>

            <a href="mailto:subhadipgorai.official@gmail.com" className="hover:text-white transition hover:scale-110">
              <FiMail size={20} />
            </a>

            <a href="https://instagram.com/_myself_subhadip_" target="_blank" className="hover:text-white transition hover:scale-110">
              <FaInstagram size={20} />
            </a>

            <a href="https://facebook.com/subhadip.gorai.311" target="_blank" className="hover:text-white transition hover:scale-110">
              <FaFacebook size={20} />
            </a>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-gray-500 text-xs mt-10">
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </div>

      </footer>
    </main>
  );
}