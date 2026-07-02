export default function SectionTitle({
  badge,
  title,
  subtitle,
}) {
  return (
    <div className="text-center max-w-3xl mx-auto">

      {badge && (
        <p className="uppercase tracking-[6px] text-gray-500 mb-5">
          {badge}
        </p>
      )}

      <h2 className="text-6xl lg:text-7xl font-black leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-8 text-xl leading-9 text-gray-600">
          {subtitle}
        </p>
      )}

    </div>
  );
}