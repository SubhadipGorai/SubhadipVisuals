"use client";

import data from "@/data/data.json";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useRef } from "react";


// ================= PARALLAX IMAGE COMPONENT =================
function ParallaxImage({ img }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // 🎬 Parallax movement (balanced)
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
      className="overflow-hidden rounded-xl"
    >
      <motion.img
        src={img}
        style={{ y }}
        className="w-full object-cover rounded-xl"
      />
    </motion.div>
  );
}


// ================= MAIN PAGE =================
export default function ProjectPage() {
  const { slug } = useParams();
  const router = useRouter();

  const project = data.projects.find((p) => p.slug === slug);

  // 🔥 Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (!project) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        Project not found
      </div>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen">

      {/* ================= SCROLL PROGRESS BAR ================= */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-white/70 origin-left z-[100]"
      />

      {/* ================= TOP BAR ================= */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 md:px-10 py-4">

          <button
            onClick={() => router.back()}
            className="text-white text-sm md:text-base hover:opacity-70 transition"
          >
            ← Back
          </button>

          <span className="text-sm md:text-base opacity-70">
            {project.title}
          </span>

        </div>
      </div>

      {/* ================= TITLE ================= */}
      <div className="pt-24 pb-16 text-center px-4">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold"
        >
          {project.title}
        </motion.h1>

      </div>

      {/* ================= IMAGES ================= */}
      <div className="px-4 sm:px-6 md:px-20 pb-20 space-y-16 md:space-y-24">

        {project.images.map((img, index) => (
          <ParallaxImage key={index} img={img} />
        ))}

      </div>

    </main>
  );
}