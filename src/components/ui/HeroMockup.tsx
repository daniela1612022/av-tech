"use client";

import { motion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { RadialProgress } from "@/components/ui/RadialProgress";

const codeLines: { text: string; color: string }[] = [
  { text: "const agent = createAgent({", color: "text-slate-400" },
  { text: "  model: 'av-tech-llm',", color: "text-accent-soft" },
  { text: "  tools: [crm, billing, docs],", color: "text-accent-soft" },
  { text: "  autopilot: true,", color: "text-emerald-300" },
  { text: "});", color: "text-slate-400" },
];

const bars = [42, 70, 55, 92, 65, 78];

const badges: { label: string; icon: IconName; className: string; delay: number }[] = [
  {
    label: "IA generativa",
    icon: "brain",
    className: "-left-6 top-8 sm:-left-10",
    delay: 0,
  },
  {
    label: "Automatización",
    icon: "workflow",
    className: "-right-4 top-1/3 sm:-right-10",
    delay: 0.6,
  },
  {
    label: "Cloud escalable",
    icon: "layers",
    className: "-bottom-6 left-8",
    delay: 1.2,
  },
];

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md pb-8 pl-8 pr-2 pt-2 lg:mx-0">
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="relative rounded-2xl border border-white/10 bg-surface/90 shadow-2xl shadow-accent/10 backdrop-blur"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-xs text-slate-500">agent.ts</span>
        </div>

        <div className="space-y-2 px-5 py-5 font-mono text-[13px] leading-relaxed">
          {codeLines.map((line, i) => (
            <motion.p
              key={line.text}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
              className={line.color}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

        <div className="border-t border-white/10 px-5 py-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              Automatización activa
            </span>
            <span className="text-emerald-400">+18% esta semana</span>
          </div>
          <div className="mt-4 flex items-end gap-5">
            <RadialProgress value={82} size={64} strokeWidth={6} />
            <div className="flex h-16 flex-1 items-end justify-center gap-2">
              {bars.map((height, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ delay: 0.9 + i * 0.08, duration: 0.6, ease: "easeOut" }}
                  className="w-5 rounded-t bg-gradient-to-t from-accent/40 to-accent-soft/70"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {badges.map((badge) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { delay: 1.4 + badge.delay, duration: 0.5 },
            scale: { delay: 1.4 + badge.delay, duration: 0.5 },
            y: {
              delay: 1.6 + badge.delay,
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className={`absolute hidden items-center gap-2 rounded-xl border border-white/10 bg-surface/95 px-3 py-2 text-xs font-semibold text-slate-200 shadow-lg sm:flex ${badge.className}`}
        >
          <Icon name={badge.icon} className="h-4 w-4 text-accent-soft" />
          {badge.label}
        </motion.div>
      ))}
    </div>
  );
}
