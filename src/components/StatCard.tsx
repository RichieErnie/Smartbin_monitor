import React from "react";

interface StatCardProps {
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  value: string;
  subtext: string;
  valueColor?: string; // optional colour for the value text
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  valueColor,
}: StatCardProps) {
  return (
    <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-2 md:mb-4">
        <p className="text-muted text-xs font-semibold uppercase tracking-widest leading-tight">
          {label}
        </p>
        <Icon size={14} className="text-muted shrink-0" />
      </div>
      <p
        className="text-2xl md:text-3xl font-bold mb-0.5 md:mb-1"
        style={{ color: valueColor ?? "var(--text-primary)" }}
      >
        {value}
      </p>
      <p className="text-muted text-xs leading-tight">{subtext}</p>
    </div>
  );
}
