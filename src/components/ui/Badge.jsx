export default function Badge({ children }) {
  return (
    <span className="uppercase tracking-[5px] text-xs text-gray-500">
      {children}
    </span>
  );
}