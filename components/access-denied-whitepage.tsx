"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Target,
  Rocket,
  Shield,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import ConfettiEffect from "@/components/confetti";

const CHECKOUT_URL = "https://pay.hotmart.com/M104904895L?off=ydose27t";

export default function AccessDenied() {
  const features = [
    {
      icon: Sparkles,
      title: "Generate Content Ideas with AI",
      description:
        "Use AI tools to find great video ideas consistently — no brainstorming, no creative blocks",
    },
    {
      icon: Zap,
      title: "Write Scripts in Minutes",
      description:
        "Turn your ideas into ready-to-use scripts using AI — fast, simple, and structured for engagement",
    },
    {
      icon: Rocket,
      title: "Turn Scripts into Videos",
      description:
        "Learn how to produce complete videos from your scripts using simple, beginner-friendly tools",
    },
    {
      icon: Shield,
      title: "Add Professional Voiceovers",
      description:
        "Apply clear, natural-sounding voiceovers to your videos without recording your own voice",
    },
    {
      icon: Target,
      title: "Design Thumbnails That Get Clicks",
      description:
        "Create attractive thumbnails quickly using straightforward design tools — no design skills needed",
    },
    {
      icon: TrendingUp,
      title: "Optimize for Better Visibility",
      description:
        "Apply simple SEO and optimization steps to help your videos get found by the right audience",
    },
  ];

  const benefits = [
    "Follow a clear step-by-step workflow from idea to published video",
    "Generate content ideas consistently using AI — never run out of topics",
    "Write engaging scripts in minutes without starting from a blank page",
    "Produce complete YouTube videos using simple, accessible tools",
    "Add professional-quality voiceovers without recording your own voice",
    "Design thumbnails that attract clicks — even with zero design experience",
    "Optimize your titles, descriptions, and tags for better search visibility",
    "Build a structured publishing routine you can repeat for every video",
    "Use AI from ideation to script to final video — all in one workflow",
    "Create content without advanced technical skills or complex software",
    "Produce and upload videos consistently with a reliable, efficient system",
    "Learn at your own pace with practical, hands-on lessons",
    "Apply the exact process shown in each lesson — no guessing involved",
    "Start creating content without expensive equipment or a big team",
    "Understand how to structure videos that keep viewers watching",
    "Build confidence in your workflow by following a proven step-by-step method",
  ];

  return (
    <div
      className="w-full h-svh text-white relative overflow-x-hidden overflow-y-auto"
      style={{ backgroundColor: "#030F18" }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(6,182,212,0.15) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(6,182,212,0.15) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Radial glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(6,182,212,0.25) 0%, transparent 70%)",
        }}
      />

      {/* Gold accent line (top of page) */}
      <div
        className="absolute top-0 left-0 w-full h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, #06B6D4, #0891B2, #06B6D4, transparent)",
        }}
      />

      <main className="relative z-10 w-full">
        {/* HERO SECTION */}
        <section className="relative w-full">
          <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm"
                style={{
                  border: "1px solid rgba(6,182,212,0.5)",
                  backgroundColor: "rgba(6,182,212,0.1)",
                }}
              >
                <span
                  className="h-2 w-2 rounded-full animate-pulse"
                  style={{ backgroundColor: "#06B6D4" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: "#67E8F9" }}
                >
                  YOUTUBE SIMPLE ONLINE WORKFLOW
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-black tracking-tight">
                <span className="text-white">CREATE YOUTUBE VIDEOS</span>
                <br />
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #06B6D4 0%, #67E8F9 40%, #0891B2 100%)",
                  }}
                >
                  THE SIMPLE WAY
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
                A step-by-step workflow to produce and publish YouTube videos using simple tools and AI —{" "}
                <span className="font-semibold" style={{ color: "#06B6D4" }}>
                  no advanced skills, no complex setup.
                </span>
              </p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-6"
              >
                <button
                  onClick={() => window.open(CHECKOUT_URL, "_blank")}
                  className="group relative inline-flex items-center gap-3 px-8 py-4 font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)",
                    color: "#030F18",
                    boxShadow: "0 0 40px rgba(6,182,212,0.4)",
                  }}
                >
                  <span>GET INSTANT ACCESS</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <div
                    className="absolute inset-0 rounded-lg opacity-50 group-hover:opacity-75 transition-opacity -z-10 blur-xl"
                    style={{ backgroundColor: "#06B6D4" }}
                  />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section
          className="relative z-10 w-full py-20"
          style={{ borderTop: "1px solid rgba(6,182,212,0.2)" }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                What You&apos;ll{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #06B6D4, #67E8F9)",
                  }}
                >
                  Learn
                </span>
              </h2>
              <p className="text-slate-400 text-lg">
                The complete workflow — from idea to published video — using simple tools and AI
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative p-6 rounded-xl transition-all duration-300"
                    style={{
                      border: "1px solid rgba(6,182,212,0.2)",
                      background:
                        "linear-gradient(135deg, rgba(6,182,212,0.05) 0%, rgba(3,15,24,0.8) 100%)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.border =
                        "1px solid rgba(6,182,212,0.5)";
                      (e.currentTarget as HTMLDivElement).style.background =
                        "linear-gradient(135deg, rgba(6,182,212,0.08) 0%, rgba(3,15,24,0.9) 100%)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.border =
                        "1px solid rgba(6,182,212,0.2)";
                      (e.currentTarget as HTMLDivElement).style.background =
                        "linear-gradient(135deg, rgba(6,182,212,0.05) 0%, rgba(3,15,24,0.8) 100%)";
                    }}
                  >
                    <div className="relative z-10">
                      <div
                        className="inline-flex p-3 rounded-lg mb-4"
                        style={{
                          backgroundColor: "rgba(6,182,212,0.15)",
                          border: "1px solid rgba(6,182,212,0.3)",
                        }}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{ color: "#06B6D4" }}
                        />
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-white">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BENEFITS LIST */}
        <section
          className="relative z-10 w-full py-20"
          style={{ borderTop: "1px solid rgba(6,182,212,0.2)" }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Everything{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #06B6D4, #67E8F9)",
                  }}
                >
                  Inside the Program
                </span>
              </h2>
              <p className="text-slate-400 text-lg">
                Every skill you need to create and publish YouTube videos consistently
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-4 p-4 rounded-lg transition-all duration-300"
                  style={{
                    border: "1px solid rgba(6,182,212,0.15)",
                    backgroundColor: "rgba(6,182,212,0.04)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.border =
                      "1px solid rgba(6,182,212,0.4)";
                    (e.currentTarget as HTMLDivElement).style.backgroundColor =
                      "rgba(6,182,212,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.border =
                      "1px solid rgba(6,182,212,0.15)";
                    (e.currentTarget as HTMLDivElement).style.backgroundColor =
                      "rgba(6,182,212,0.04)";
                  }}
                >
                  <CheckCircle2
                    className="flex-shrink-0 w-5 h-5 mt-0.5"
                    style={{ color: "#06B6D4" }}
                  />
                  <p className="text-slate-300 leading-relaxed">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          className="relative z-10 w-full py-20"
          style={{ borderTop: "1px solid rgba(6,182,212,0.2)" }}
        >
          {/* Purple glow behind CTA */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(6,182,212,0.15) 0%, transparent 70%)",
            }}
          />
          <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-6xl font-black">
                Simple Workflow.{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #06B6D4 0%, #67E8F9 50%, #0891B2 100%)",
                  }}
                >
                  Real Results.
                </span>
                <br />
                Start Creating Today.
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Beginners are already using this step-by-step workflow to produce and publish
                YouTube videos consistently — without advanced skills or complex setups.
              </p>

              <div className="pt-8">
                <button
                  onClick={() => window.open(CHECKOUT_URL, "_blank")}
                  className="group relative inline-flex items-center gap-3 px-10 py-5 font-bold text-xl rounded-xl transition-all duration-300 transform hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #06B6D4 0%, #FBBF24 50%, #0891B2 100%)",
                    color: "#030F18",
                    boxShadow:
                      "0 0 60px rgba(6,182,212,0.5), 0 20px 40px rgba(6,182,212,0.2)",
                  }}
                >
                  <span>START THE WORKFLOW NOW</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  <div
                    className="absolute inset-0 rounded-xl opacity-60 group-hover:opacity-80 transition-opacity -z-10 blur-2xl"
                    style={{ backgroundColor: "#06B6D4" }}
                  />
                </button>
              </div>

              <p className="text-sm text-slate-500 pt-4">
                Limited spots available — lock in your access now
              </p>
            </motion.div>
          </div>
        </section>

        <ConfettiEffect />
      </main>

      <footer
        className="relative z-10 w-full py-8 px-4"
        style={{ backgroundColor: "#020810" }}
      >
        {/* Gold divider line (footer boundary) */}
        <div
          className="absolute top-0 left-0 w-full h-[1px] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(6,182,212,0.6), transparent)",
          }}
        />
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-white/60">
            <Link
              href="/#"
              className="hover:text-white hover:underline transition-colors"
            >
              Contact
            </Link>
            <span className="text-white/30" aria-hidden>
              |
            </span>
            <Link
              href="/#"
              className="hover:text-white hover:underline transition-colors"
            >
              Terms of Use
            </Link>
            <span className="text-white/30" aria-hidden>
              |
            </span>
            <Link
              href="/#"
              className="hover:text-white hover:underline transition-colors"
            >
              Disclaimer
            </Link>
            <span className="text-white/30" aria-hidden>
              |
            </span>
            <Link
              href="/#"
              className="hover:text-white hover:underline transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/30" aria-hidden>
              |
            </span>
            <Link
              href="/#"
              className="hover:text-white hover:underline transition-colors"
            >
              Refund Policy
            </Link>
          </nav>
          <p className="text-xs text-white/40">
            © 2025 by All rights reserved.
            <br />
            <br />
            This site has no affiliation with Hotmart or Hotmart Company. It is
            also neither sponsored nor endorsed by Hotmart in any way. HOTMART
            is a registered trademark of Hotmart Company.
          </p>
        </div>
      </footer>
    </div>
  );
}
