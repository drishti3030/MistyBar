import { FaCoffee } from "react-icons/fa";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream/20">
      <div className="text-center">
        <FaCoffee className="text-gold text-5xl mx-auto mb-4 animate-bounce" />
        <div className="flex items-center justify-center gap-1.5 mb-3">
          <div className="w-3 h-3 rounded-full bg-coffee animate-pulse" />
          <div className="w-3 h-3 rounded-full bg-coffee animate-pulse [animation-delay:0.2s]" />
          <div className="w-3 h-3 rounded-full bg-coffee animate-pulse [animation-delay:0.4s]" />
        </div>
        <p className="text-coffee/60 text-sm font-body animate-pulse">
          Brewing something great...
        </p>
      </div>
    </div>
  );
}
