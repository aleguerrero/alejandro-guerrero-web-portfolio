"use client";

interface LoaderProps {
  onFinish: () => void;
}

export default function Loader({ onFinish }: LoaderProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center bg-black"
      style={{ paddingLeft: "10vw" }}
    >
      <span
        style={{
          fontSize: "clamp(80px, 18vw, 220px)",
          fontWeight: 700,
          color: "#8b0000",
          letterSpacing: "-0.02em",
          lineHeight: 1,
          animation: "ag-blink 1.1s ease-in-out infinite",
        }}
      >
        AG
      </span>

      <style>{`
        @keyframes ag-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.15; }
        }
      `}</style>
    </div>
  );
}
