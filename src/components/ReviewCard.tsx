import { FaStar } from "react-icons/fa";

interface ReviewCardProps {
  name: string;
  rating: number;
  review: string;
  date: string;
  avatar?: string;
}

export default function ReviewCard({
  name,
  rating,
  review,
  date,
  avatar,
}: ReviewCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-cream/50 h-full flex flex-col">
      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar
            key={i}
            className={
              i < rating ? "text-gold" : "text-cream/80"
            }
            size={15}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-coffee/70 text-sm leading-relaxed mb-5 flex-1 italic">
        &ldquo;{review}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-cream/50">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-full bg-cover bg-center shrink-0 bg-coffee/10 flex items-center justify-center"
          style={
            avatar
              ? { backgroundImage: `url('${avatar}')` }
              : undefined
          }
        >
          {!avatar && (
            <span className="text-coffee/40 text-sm font-heading font-bold">
              {name.charAt(0)}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-coffee text-sm font-heading font-bold truncate">
            {name}
          </p>
          <p className="text-coffee/40 text-xs">{date}</p>
        </div>
      </div>
    </div>
  );
}
