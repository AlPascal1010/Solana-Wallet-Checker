"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  value: string | null;
  type?: "error" | "success" | "default";
}

export default function WalletCard({ title, value, type = "default" }: Props) {
  const color =
    type === "error"
      ? "border-red-500 text-red-400"
      : type === "success"
      ? "border-green-500 text-green-400"
      : "border-zinc-700 text-white";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-5 rounded-2xl bg-zinc-900 border ${color}`}
    >
      <p className="text-sm opacity-70">{title}</p>
      <p className="mt-1 font-mono break-all">{value ?? "—"}</p>
    </motion.div>
  );
}
