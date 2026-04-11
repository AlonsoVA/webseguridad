export default function Card({
  children,
  className = "",
  padding = true,
  ...props
}) {
  return (
    <div
      className={`rounded-2xl border border-zinc-200/80 bg-white shadow-sm shadow-zinc-950/5 ${
        padding ? "p-6 sm:p-8" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
