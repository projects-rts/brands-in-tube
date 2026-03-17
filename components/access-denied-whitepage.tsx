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
      icon: Zap,
      title: "Automate Your Growth Engine",
      description:
        "Set up systems that publish, rank, and grow your audience consistently — without showing your face",
    },
    {
      icon: Target,
      title: "Build a Magnetic Channel Identity",
      description:
        "Craft a brand so compelling that viewers hit subscribe on their very first visit",
    },
    {
      icon: Rocket,
      title: "Create Pro Content in Minutes",
      description:
        "Master Canva workflows to produce scroll-stopping Shorts and Videos faster than ever",
    },
    {
      icon: TrendingUp,
      title: "Ride Every Trend Before It Peaks",
      description:
        "Spot viral sounds and concepts early and ride waves of millions of views",
    },
    {
      icon: Sparkles,
      title: "Engineer Virality on Demand",
      description:
        "Apply the exact frameworks that turn ordinary videos into viral hits with thousands of views",
    },
    {
      icon: Shield,
      title: "Protect Your Channel's Future",
      description:
        "Avoid the hidden mistakes that get channels banned, penalized, or permanently shadowbanned",
    },
  ];

  const benefits = [
    "Build a fully automated faceless YouTube channel from scratch — zero filming required",
    "Craft a channel profile so compelling it converts casual viewers into loyal subscribers",
    "Produce unlimited Shorts and long-form videos using Canva in under 30 minutes",
    "Stay ahead of the algorithm with real-time trend intelligence and content signals",
    "Find and leverage trending audio and viral hooks before they saturate the platform",
    "Engineer videos built for millions of views using proven virality frameworks",
    "Build a bulletproof content calendar that keeps your channel growing consistently",
    "Design a complete Instagram brand kit — profile photos, banners, and highlight covers",
    "Use ChatGPT as your personal scriptwriter to produce engaging scripts in seconds",
    "Navigate every algorithm update without losing momentum or risking your account",
    "Crack the YouTube Home Feed algorithm and get your videos recommended at scale",
    "Access insider strategies that top 1% creators keep off public forums and communities",
    "Deploy advanced features and settings that give you a competitive edge overnight",
    "Dominate YouTube search results with proven SEO tactics that drive organic traffic",
    "Stand out in oversaturated niches using positioning strategies that cut through the noise",
    "Scale your Shorts strategy into a consistent top-of-funnel traffic machine",
    "Leverage AI tools end-to-end — from ideation to script to publish — in record time",
  ];

  return (
    <div
      className="w-full h-svh text-white relative overflow-x-hidden overflow-y-auto"
      style={{ backgroundColor: "#080C18" }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(139,92,246,0.15) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(139,92,246,0.15) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Radial glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(139,92,246,0.25) 0%, transparent 70%)",
        }}
      />

      {/* Gold accent line (top of page) */}
      <div
        className="absolute top-0 left-0 w-full h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, #F59E0B, #D97706, #F59E0B, transparent)",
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
                  border: "1px solid rgba(245,158,11,0.5)",
                  backgroundColor: "rgba(245,158,11,0.1)",
                }}
              >
                <span
                  className="h-2 w-2 rounded-full animate-pulse"
                  style={{ backgroundColor: "#F59E0B" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: "#FCD34D" }}
                >
                  ELITE CREATOR PROGRAM
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-black tracking-tight">
                <span className="text-white">BUILD YOUR</span>
                <br />
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #F59E0B 0%, #FCD34D 40%, #D97706 100%)",
                  }}
                >
                  FACELESS BRAND
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
                Build an audience that grows with consistency and strategy —{" "}
                <span className="font-semibold" style={{ color: "#F59E0B" }}>
                  without ever showing your face.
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
                      "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
                    color: "#0D0F1A",
                    boxShadow: "0 0 40px rgba(245,158,11,0.4)",
                  }}
                >
                  <span>CLAIM YOUR SPOT NOW</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <div
                    className="absolute inset-0 rounded-lg opacity-50 group-hover:opacity-75 transition-opacity -z-10 blur-xl"
                    style={{ backgroundColor: "#F59E0B" }}
                  />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section
          className="relative z-10 w-full py-20"
          style={{ borderTop: "1px solid rgba(139,92,246,0.2)" }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Everything You&apos;ll{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #F59E0B, #FCD34D)",
                  }}
                >
                  Unlock
                </span>
              </h2>
              <p className="text-slate-400 text-lg">
                The exact system top faceless creators use to scale to millions of views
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
                      border: "1px solid rgba(139,92,246,0.2)",
                      background:
                        "linear-gradient(135deg, rgba(139,92,246,0.05) 0%, rgba(8,12,24,0.8) 100%)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.border =
                        "1px solid rgba(245,158,11,0.5)";
                      (e.currentTarget as HTMLDivElement).style.background =
                        "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(8,12,24,0.9) 100%)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.border =
                        "1px solid rgba(139,92,246,0.2)";
                      (e.currentTarget as HTMLDivElement).style.background =
                        "linear-gradient(135deg, rgba(139,92,246,0.05) 0%, rgba(8,12,24,0.8) 100%)";
                    }}
                  >
                    <div className="relative z-10">
                      <div
                        className="inline-flex p-3 rounded-lg mb-4"
                        style={{
                          backgroundColor: "rgba(245,158,11,0.15)",
                          border: "1px solid rgba(245,158,11,0.3)",
                        }}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{ color: "#F59E0B" }}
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
          style={{ borderTop: "1px solid rgba(139,92,246,0.2)" }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Your Complete{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #F59E0B, #FCD34D)",
                  }}
                >
                  Growth Roadmap
                </span>
              </h2>
              <p className="text-slate-400 text-lg">
                Every skill and strategy you gain inside the program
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
                    border: "1px solid rgba(139,92,246,0.15)",
                    backgroundColor: "rgba(139,92,246,0.04)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.border =
                      "1px solid rgba(245,158,11,0.4)";
                    (e.currentTarget as HTMLDivElement).style.backgroundColor =
                      "rgba(245,158,11,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.border =
                      "1px solid rgba(139,92,246,0.15)";
                    (e.currentTarget as HTMLDivElement).style.backgroundColor =
                      "rgba(139,92,246,0.04)";
                  }}
                >
                  <CheckCircle2
                    className="flex-shrink-0 w-5 h-5 mt-0.5"
                    style={{ color: "#F59E0B" }}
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
          style={{ borderTop: "1px solid rgba(139,92,246,0.2)" }}
        >
          {/* Purple glow behind CTA */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)",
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
                Your Channel.{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #F59E0B 0%, #FCD34D 50%, #D97706 100%)",
                  }}
                >
                  Your Rules.
                </span>
                <br />
                Start Building Today.
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Thousands of creators have already built successful faceless channels
                with this exact system. Your turn starts now.
              </p>

              <div className="pt-8">
                <button
                  onClick={() => window.open(CHECKOUT_URL, "_blank")}
                  className="group relative inline-flex items-center gap-3 px-10 py-5 font-bold text-xl rounded-xl transition-all duration-300 transform hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #D97706 100%)",
                    color: "#0D0F1A",
                    boxShadow:
                      "0 0 60px rgba(245,158,11,0.5), 0 20px 40px rgba(245,158,11,0.2)",
                  }}
                >
                  <span>JOIN THE PROGRAM NOW</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  <div
                    className="absolute inset-0 rounded-xl opacity-60 group-hover:opacity-80 transition-opacity -z-10 blur-2xl"
                    style={{ backgroundColor: "#F59E0B" }}
                  />
                </button>
              </div>

              <p className="text-sm text-slate-500 pt-4">
                Spots are limited — secure yours before the price goes up
              </p>
            </motion.div>
          </div>
        </section>

        <ConfettiEffect />
      </main>

      <footer
        className="relative z-10 w-full py-8 px-4"
        style={{ backgroundColor: "#050709" }}
      >
        {/* Gold divider line (footer boundary) */}
        <div
          className="absolute top-0 left-0 w-full h-[1px] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(245,158,11,0.6), transparent)",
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
