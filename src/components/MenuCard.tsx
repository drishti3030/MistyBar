"use client";

import { useState } from "react";
import { HiHeart, HiOutlineHeart } from "react-icons/hi";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

export default function MenuCard({
  name,
  description,
  price,
  category,
  image,
}: MenuCardProps) {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
          style={{ backgroundImage: `url('${image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee/30 to-transparent" />

        {/* Price Badge */}
        <span className="absolute top-3 right-3 bg-gold text-coffee text-sm font-bold px-3 py-1 rounded-full shadow-md">
          {price}
        </span>

        {/* Category Tag */}
        <span className="absolute top-3 left-3 bg-coffee/80 text-cream/90 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-heading font-bold text-coffee mb-1.5">
          {name}
        </h3>
        <p className="text-coffee/60 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Add to Favourites */}
        <button
          onClick={() => setIsFavourite(!isFavourite)}
          className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
            isFavourite
              ? "bg-red-50 text-red-500 hover:bg-red-100"
              : "bg-cream/50 text-coffee/70 hover:bg-cream hover:text-coffee"
          }`}
        >
          {isFavourite ? (
            <>
              <HiHeart className="text-lg" />
              <span>Favourited</span>
            </>
          ) : (
            <>
              <HiOutlineHeart className="text-lg" />
              <span>Add to Favourites</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
