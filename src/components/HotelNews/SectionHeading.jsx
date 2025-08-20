export default function SectionHeading({ badge, title }) {
  return (
    <div className="text-center mb-12">
      <span className="bg-[#FFFFFF] text-[#48A385] px-4 py-1 rounded-md text-sm font-medium">
        {badge}
      </span>
      <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-800">
        {title}
      </h2>
    </div>
  );
}
