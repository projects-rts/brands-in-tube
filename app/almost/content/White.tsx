"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shield, TrendingUp } from "lucide-react";
import Progress from "@/components/progress";
import HotmartUpsell from "@/components/hotmart-upsell";

export default function White() {
  const benefits = [
    "AI Tools in Practice: Practical tutorials on ChatGPT, Gemini, AI image generators, video creation platforms, automation extensions, and more.",
    "Simple & Scalable Systems: Real-world workflows to create content faster, automate repetitive tasks, and build scalable systems without unnecessary complexity.",
  ];

  return (
    <div
      className="min-h-svh w-full text-white relative overflow-x-hidden overflow-y-auto"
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

      {/* Gold accent line (top) */}
      <div
        className="absolute top-0 left-0 w-full h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, #06B6D4, #0891B2, #06B6D4, transparent)",
        }}
      />

      {/* Warning Banner */}
      <div
        className="relative z-10 w-full text-white"
        style={{
          backgroundColor: "rgba(6,182,212,0.15)",
          borderBottom: "1px solid rgba(6,182,212,0.3)",
        }}
      >
        <div className="mx-auto px-4 sm:px-6 py-4 font-medium">
          <div
            className="text-sm font-semibold text-center"
            style={{ color: "#67E8F9" }}
          >
            Wait! Before you go — this offer disappears the moment you leave this page.
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl gap-8 px-5 py-8 mx-auto">
        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-3 text-center w-full"
        >
          <span className="text-sm italic text-slate-400">
            Your order is confirmed — one last step before we set you up…
          </span>
          <Progress progress={68} />
        </motion.div>

        {/* Upsell Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full"
        >
          <div
            className="relative rounded-2xl p-6 md:p-8 backdrop-blur-sm"
            style={{
              border: "1px solid rgba(6,182,212,0.25)",
              background:
                "linear-gradient(135deg, rgba(6,182,212,0.07) 0%, rgba(3,15,24,0.9) 100%)",
            }}
          >
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top left, rgba(6,182,212,0.06) 0%, transparent 60%)",
              }}
            />

            <div className="relative z-10 space-y-6">
              {/* Header */}
              <div className="text-center space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm"
                  style={{
                    border: "1px solid rgba(6,182,212,0.5)",
                    backgroundColor: "rgba(6,182,212,0.1)",
                  }}
                >
                  <Zap className="w-4 h-4" style={{ color: "#06B6D4" }} />
                  <span
                    className="text-sm font-medium"
                    style={{ color: "#67E8F9" }}
                  >
                    ONE-TIME EXCLUSIVE OFFER
                  </span>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-black">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #06B6D4 0%, #67E8F9 40%, #0891B2 100%)",
                    }}
                  >
                    Growth Tools
                  </span>
                </h2>

                <p className="text-xl md:text-2xl text-slate-300 font-light">
                  AI tools and workflows to simplify content creation and scale your online presence.
                </p>
              </div>

              {/* Main Offer Text */}
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p className="text-lg">
                  Get access to a{" "}
                  <span className="font-semibold" style={{ color: "#06B6D4" }}>
                    curated toolkit for creators and digital entrepreneurs
                  </span>{" "}
                  — practical tutorials on the most powerful AI tools available today. Whether you&apos;re starting from scratch or optimizing your current process, with a single one-time enrollment you get:
                </p>

                {/* Benefits List */}
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-3 p-4 rounded-lg transition-all duration-300"
                      style={{
                        border: "1px solid rgba(6,182,212,0.15)",
                        backgroundColor: "rgba(6,182,212,0.04)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.border =
                          "1px solid rgba(6,182,212,0.4)";
                        (
                          e.currentTarget as HTMLDivElement
                        ).style.backgroundColor = "rgba(6,182,212,0.05)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.border =
                          "1px solid rgba(6,182,212,0.15)";
                        (
                          e.currentTarget as HTMLDivElement
                        ).style.backgroundColor = "rgba(6,182,212,0.04)";
                      }}
                    >
                      <CheckCircle2
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{ color: "#06B6D4" }}
                      />
                      <p className="text-slate-300">{benefit}</p>
                    </motion.div>
                  ))}
                </div>

                <p className="text-lg font-medium text-white pt-2">
                  The right AI tools change how fast you create, automate, and scale — get them now.
                </p>
              </div>

              {/* Hotmart Upsell Component */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="pt-4"
              >
                <HotmartUpsell black={false} />
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap items-center justify-center gap-4 pt-4"
                style={{ borderTop: "1px solid rgba(6,182,212,0.2)" }}
              >
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Shield className="w-4 h-4" style={{ color: "#06B6D4" }} />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <TrendingUp
                    className="w-4 h-4"
                    style={{ color: "#06B6D4" }}
                  />
                  <span>One-Time Enrollment</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
