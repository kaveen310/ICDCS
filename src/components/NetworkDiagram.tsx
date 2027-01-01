"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Lightbulb, HardHat, Factory, Building2, Network, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const nodeIcons: Record<string, React.ReactNode> = {
  center: <Network className="w-7 h-7" />,
  individuals: <Users className="w-5 h-5" />,
  entrepreneurs: <Lightbulb className="w-5 h-5" />,
  construction: <HardHat className="w-5 h-5" />,
  industries: <Factory className="w-5 h-5" />,
  community: <Building2 className="w-5 h-5" />,
};

const nodeColors: Record<string, string> = {
  center: "bg-icdcs-navy text-white border-icdcs-gold",
  individuals: "bg-icdcs-green text-white border-white/30",
  entrepreneurs: "bg-icdcs-orange text-white border-white/30",
  construction: "bg-icdcs-burgundy text-white border-white/30",
  industries: "bg-icdcs-navy-light text-white border-white/30",
  community: "bg-icdcs-gold text-icdcs-navy border-white/30",
};

export function NetworkDiagram() {
  const { t } = useLanguage();
  const [activeNode, setActiveNode] = useState<string>("center");

  const centerNode = t.network.nodes.find((n) => n.id === "center");
  const outerNodes = t.network.nodes.filter((n) => n.id !== "center");
  const selectedObj = t.network.nodes.find((n) => n.id === activeNode) || centerNode;

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
      {/* Subtle decorative background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#0F294A 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative flex flex-col items-center">
        {/* Center Hub */}
        {centerNode && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveNode(centerNode.id)}
            className={`relative z-10 flex flex-col items-center justify-center p-6 rounded-2xl border-2 shadow-xl transition-all max-w-xs w-full text-center ${
              nodeColors.center
            } ${activeNode === centerNode.id ? "ring-4 ring-icdcs-gold/40" : ""}`}
          >
            <div className="p-3 rounded-full bg-white/10 mb-3">
              {nodeIcons.center}
            </div>
            <div className="font-bold text-lg">{centerNode.label}</div>
            <div className="text-xs text-slate-200 mt-1">{centerNode.role}</div>
          </motion.button>
        )}

        {/* Animated SVG Connector */}
        <svg
          className="w-full max-w-3xl h-10 hidden lg:block"
          viewBox="0 0 800 40"
          fill="none"
          aria-hidden="true"
        >
          <path d="M400 0V20M80 20H720M80 20V40M240 20V40M400 20V40M560 20V40M720 20V40" stroke="#CBD5E1" strokeWidth="2" />
          <motion.circle
            r="4"
            fill="#C99A2E"
            animate={{ cx: [80, 720, 80] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            cy="20"
          />
        </svg>
        <div className="w-0.5 h-8 bg-gradient-to-b from-icdcs-gold to-slate-300 lg:hidden" />

        {/* Outer Nodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
          {outerNodes.map((node, idx) => {
            const isSelected = activeNode === node.id;
            return (
              <motion.button
                key={node.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveNode(node.id)}
                className={`flex flex-col items-center text-center p-5 rounded-2xl border transition-all shadow-sm ${
                  isSelected
                    ? `${nodeColors[node.id]} shadow-lg ring-4 ring-icdcs-navy/10`
                    : "bg-white text-slate-800 border-slate-200 hover:border-icdcs-navy/40 hover:shadow-md"
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl mb-3 ${
                    isSelected ? "bg-white/20" : "bg-slate-100 text-icdcs-navy"
                  }`}
                >
                  {nodeIcons[node.id]}
                </div>
                <div className="font-semibold text-sm">{node.label}</div>
                <div
                  className={`text-xs mt-1 ${
                    isSelected ? "text-white/90" : "text-slate-500"
                  }`}
                >
                  {node.role}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Selected Node Detail Bar */}
        <AnimatePresence mode="wait">
          {selectedObj && (
            <motion.div
              key={selectedObj.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8 w-full max-w-2xl bg-icdcs-navy/5 border border-icdcs-navy/15 rounded-2xl px-6 py-4 flex items-center gap-4"
            >
              <div className="p-2.5 rounded-xl bg-icdcs-navy text-icdcs-gold shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-icdcs-navy">
                  {selectedObj.label}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {selectedObj.role}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-6 text-xs text-slate-500 text-center max-w-2xl">
          {t.network.disclaimer}
        </p>
      </div>
    </div>
  );
}
