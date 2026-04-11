export default function Label({ htmlFor, children, className = "", ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`mb-1.5 block text-sm font-medium text-zinc-700 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}
