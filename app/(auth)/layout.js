export default function AuthLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-4 py-12 sm:px-6">
      {children}
    </div>
  );
}
