export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-4 font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-black text-white hover:scale-105 hover:bg-neutral-800",

    secondary:
      "border border-black text-black hover:bg-black hover:text-white",

    gold:
      "bg-[#D8A84B] text-black hover:brightness-95",

    ghost:
      "text-black hover:bg-gray-100",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}