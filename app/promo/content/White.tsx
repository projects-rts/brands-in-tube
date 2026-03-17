"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shield, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useLayer } from "@/context/layer-provider";
import Progress from "@/components/progress";
import Button from "@/components/button";
import { CheckCheck, Loader2 } from "lucide-react";

const CHECKOUT_LINK = "https://pay.hotmart.com/M104904895L?off=hkic9tvp";

export default function White() {
  const { promoLink } = useLayer();
  const checkoutLink = CHECKOUT_LINK || promoLink;
  const [active, setActive] = useState<boolean>(false);

  const handleClick = () => {
    setActive(true);
    setTimeout(() => setActive(false), 750);
  };

  const benefits = [
    "Full Access, Forever: Every current module plus all future updates included at no additional cost.",
    "Dedicated Support: Continuous access to our private community and ongoing mentorship.",
    "Price Lock Guarantee: Secure today's rate and never be affected by future price increases.",
  ];

  return (
    <div
      className="min-h-svh w-full text-white relative overflow-x-hidden overflow-y-auto"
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

      {/* Gold accent line (top) */}
      <div
        className="absolute top-0 left-0 w-full h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, #F59E0B, #D97706, #F59E0B, transparent)",
        }}
      />

      {/* Warning Banner */}
      <div
        className="relative z-10 w-full text-white"
        style={{ backgroundColor: "rgba(245,158,11,0.15)", borderBottom: "1px solid rgba(245,158,11,0.3)" }}
      >
        <div className="mx-auto px-4 sm:px-6 py-4 font-medium">
          <div className="text-sm font-semibold text-center" style={{ color: "#FCD34D" }}>
            Stay on this page — we have a special offer reserved just for you.
          </div>
        </div>
      </div>

      {/* Checkout Button - Top */}
      <div className="relative z-10 w-full max-w-xl px-5 pt-6">
        <a href={checkoutLink} className="w-full block">
          <Button
            onClick={handleClick}
            disabled={active}
            className="w-full pulse p-5 bg-gradient-to-b from-green-500 to-green-600 hover:from-green-400 hover:to-green-500"
          >
            {active ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <CheckCheck className="size-5" />
            )}
            <span>YES, UPGRADE MY ACCESS</span>
          </Button>
        </a>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl gap-8 px-5 py-8 mx-auto">
        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-3 text-center w-full"
        >
          <span className="text-sm italic text-slate-400">Almost there — we are finalizing your access…</span>
          <Progress progress={67} />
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
              border: "1px solid rgba(139,92,246,0.25)",
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.07) 0%, rgba(8,12,24,0.9) 100%)",
            }}
          >
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top left, rgba(245,158,11,0.06) 0%, transparent 60%)",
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
                    border: "1px solid rgba(245,158,11,0.5)",
                    backgroundColor: "rgba(245,158,11,0.1)",
                  }}
                >
                  <Zap className="w-4 h-4" style={{ color: "#F59E0B" }} />
                  <span className="text-sm font-medium" style={{ color: "#FCD34D" }}>
                    LIMITED ACCESS UPGRADE
                  </span>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-black">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #F59E0B 0%, #FCD34D 40%, #D97706 100%)",
                    }}
                  >
                    Own It Forever
                  </span>
                </h2>

                <p className="text-xl md:text-2xl text-slate-300 font-light">
                  One decision. Lifetime access. No recurring fees.
                </p>
              </div>

              {/* Main Offer Text */}
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p className="text-lg">
                  Upgrade to{" "}
                  <span className="font-semibold" style={{ color: "#F59E0B" }}>
                    Faceless Channels — Lifetime Access
                  </span>{" "}
                  today and never worry about renewals again. With a single one-time enrollment, you get:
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
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{ color: "#F59E0B" }}
                      />
                      <p className="text-slate-300">{benefit}</p>
                    </motion.div>
                  ))}
                </div>

                <p className="text-lg font-medium text-white pt-2">
                  Join once. Learn at your own pace. Grow without limits.
                </p>
              </div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap items-center justify-center gap-4 pt-4"
                style={{ borderTop: "1px solid rgba(139,92,246,0.2)" }}
              >
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Shield className="w-4 h-4" style={{ color: "#F59E0B" }} />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <TrendingUp className="w-4 h-4" style={{ color: "#F59E0B" }} />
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
