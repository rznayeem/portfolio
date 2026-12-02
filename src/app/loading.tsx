export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-white/15 border-t-emerald-400 animate-spin" />
        <span className="text-xs font-mono tracking-widest text-gray-500 uppercase">
          Loading portfolio
        </span>
      </div>
    </div>
  );
}
