"use client";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "danger";
};

export default function Button({ variant = "primary", style, ...props }: Props) {
  const base: React.CSSProperties = {
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid var(--border)",
    cursor: "pointer",
    fontWeight: 700,
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: { background: "rgba(124,58,237,0.85)" },
    ghost: { background: "rgba(255,255,255,0.03)" },
    danger: { background: "rgba(239,68,68,0.85)" },
  };

  return <button {...props} style={{ ...base, ...variants[variant], ...style }} />;
}
