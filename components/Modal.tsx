"use client";

import Button from "./Button";

export default function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 40,
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(720px, 100%)",
          borderRadius: 18,
          border: "1px solid var(--border)",
          background: "rgba(15,23,42,0.98)",
          padding: 16,
        }}
      >
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div style={{ fontWeight: 900, fontSize: 16 }}>{title}</div>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </div>
        <hr className="hr" />
        {children}
      </div>
    </div>
  );
}
