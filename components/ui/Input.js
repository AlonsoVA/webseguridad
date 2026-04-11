import { forwardRef } from "react";

const Input = forwardRef(function Input(
  {
    id,
    name,
    type = "text",
    error,
    touched,
    className = "",
    ...props
  },
  ref
) {
  const showError = Boolean(error && touched);

  return (
    <div className="w-full">
      <input
        ref={ref}
        id={id}
        name={name}
        type={type}
        aria-invalid={showError}
        aria-describedby={showError ? `${id}-error` : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-zinc-900 shadow-sm transition placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 ${
          showError ? "border-red-500" : "border-zinc-200"
        } ${className}`}
        {...props}
      />
      {showError && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
