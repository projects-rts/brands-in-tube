"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function White() {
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

      {/* Success Banner */}
      <div className="relative z-10 w-full bg-green-600 text-white">
        <div className="mx-auto px-4 sm:px-6 py-4 font-medium">
          <div className="text-sm font-semibold text-center">
            Your purchase has been completed successfully!
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-2xl gap-6 px-5 py-8 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full relative rounded-2xl p-6 md:p-8 backdrop-blur-sm"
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
          <div className="relative z-10 flex flex-col gap-5 text-base font-medium text-slate-300 leading-relaxed">
            <span className="text-2xl font-semibold text-center text-white block">
              Welcome aboard!
            </span>
            <p>Your access has already been released!</p>
            <p>
              The next step is to{" "}
              <u className="text-green-400">
                check the inbox of the email used for your purchase.
              </u>
            </p>
            <p>
              You will receive an email with the subject line: <br />
              <strong className="text-white">
                &quot;Your access has been released&quot;
              </strong>
              .
            </p>
            <p>
              Don&apos;t forget to check your spam or junk folder — some emails
              may end up there by mistake.
            </p>
            <p>
              If you have any questions or need help accessing the platform,{" "}
              <u className="text-green-400">reach out to our support team</u>:
            </p>
            <p>
              —{" "}
              <strong className="text-green-400 hover:underline">
                <Link href="mailto:supportreviewmarket@gmail.com">
                  supportreviewmarket@gmail.com
                </Link>
              </strong>
            </p>
            <p>We will get back to you right away and guide you through everything.</p>
            <p className="text-white">
              See you on the platform — let&apos;s get started!
            </p>
            <div
              className="flex flex-col gap-4 rounded-2xl text-sm text-center mt-4 p-6"
              style={{
                border: "2px dashed rgba(34,197,94,0.5)",
                backgroundColor: "rgba(20,83,45,0.2)",
              }}
            >
              <p className="text-slate-300">
                Want to go straight to your members area? Click the link below.
              </p>
              <p className="text-slate-300">
                Log in with the <strong className="text-white">email you used for your purchase</strong> and the default password:{" "}
                <strong className="text-green-400">123456</strong>.
              </p>
              <Link
                href="https://reviewmarket.xmembers.com/"
                className="bg-green-600 hover:bg-green-700 text-white text-sm text-center font-extrabold rounded-lg mt-3 p-3 transition-colors"
              >
                ✅ Click here to access the members area now!
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center my-6"
        />
      </div>
    </div>
  );
}
