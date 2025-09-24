export default function ManualCallout({
  label = "Observez",
  tone = "yellow",    // "yellow" | "grey" | "pink"
  className = "",
}) {
  const tones = {
    yellow: "bg-[#fff3cd] text-[#7a5d00] border-[#ffe08a]",
    grey:   "bg-[#eef0f2] text-[#3b3f45] border-[#dadee2]",
    pink:   "bg-[#ffe3e6] text-[#8d3a4b] border-[#ffc0c9]",
  };
  return (
    <span
      className={`inline-block px-3 py-1 text-[11px] font-semibold uppercase rounded border ${tones[tone]} ${className}`}
    >
      {label}
    </span>
  );
}
