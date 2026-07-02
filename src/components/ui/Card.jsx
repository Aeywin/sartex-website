export default function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white border border-[#ECE9E3] rounded-[32px] shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}