export default function WealthManagementProofStrip() {
  const items = [
    "Boutique Boston advisory firm",
    "Personalized investment management",
    "Comprehensive financial planning",
  ];

  return (
    <section
      id="advisory-at-a-glance"
      aria-labelledby="advisory-at-a-glance-heading"
      className="bg-[#faf7f0] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="advisory-at-a-glance-heading" className="sr-only">
          Meridian at a Glance
        </h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0">
          {items.map((item, i) => (
            <li
              key={item}
              className={
                "flex items-start gap-3 py-1 " +
                (i > 0
                  ? "border-t border-[#dcd5c4] pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-1"
                  : "")
              }
            >
              <span
                aria-hidden="true"
                className="mt-[0.55rem] inline-block h-2 w-2 shrink-0 rounded-full bg-[#6e1f2a]"
              />
              <span className="font-dm-sans text-base font-medium text-[#1a1a18]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
