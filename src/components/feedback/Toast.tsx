"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from "lucide-react";

export type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastProps {
  message: string;
  variant?: ToastVariant;
  duration?: number;
  onClose?: () => void;
  visible?: boolean;
}

const variantConfig: Record<ToastVariant, { icon: React.ReactNode; color: string; borderColor: string }> = {
  success: {
    icon: <CheckCircle size={18} />,
    color: "var(--color-success)",
    borderColor: "var(--color-success)",
  },
  error: {
    icon: <AlertCircle size={18} />,
    color: "var(--color-error)",
    borderColor: "var(--color-error)",
  },
  warning: {
    icon: <AlertTriangle size={18} />,
    color: "var(--color-warning)",
    borderColor: "var(--color-warning)",
  },
  info: {
    icon: <Info size={18} />,
    color: "var(--color-info)",
    borderColor: "var(--color-info)",
  },
};

export function Toast({
  message,
  variant = "info",
  duration = 4000,
  onClose,
  visible = true,
}: ToastProps) {
  const [show, setShow] = useState(visible);
  const config = variantConfig[variant];

  useEffect(() => {
    setShow(visible);
  }, [visible]);

  useEffect(() => {
    if (!show || !duration) return;
    const timer = setTimeout(() => {
      setShow(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        padding: "var(--space-3) var(--space-4)",
        background: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderLeft: `4px solid ${config.borderColor}`,
        borderRadius: "var(--border-radius)",
        boxShadow: "var(--shadow)",
        minWidth: "300px",
        maxWidth: "480px",
        animation: "fadeSlideIn 0.3s ease forwards",
      }}
    >
      <span style={{ color: config.color, flexShrink: 0, display: "flex" }}>
        {config.icon}
      </span>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--text-md)",
          color: "var(--color-text)",
          flex: 1,
          margin: 0,
        }}
      >
        {message}
      </p>
      {onClose && (
        <button
          onClick={() => { setShow(false); onClose(); }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--color-text-secondary)",
            padding: "2px",
            display: "flex",
            flexShrink: 0,
          }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
