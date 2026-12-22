export default function SplitHeading({
  text,
  accent,
  className = "",
}: {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
}) {
  return (
    <h2 className={className}>
      {text}{" "}
      {accent && (
        <span className={accent.className || "text-[#0ea5e9]"}>{accent.text}</span>
      )}
    </h2>
  );
}
