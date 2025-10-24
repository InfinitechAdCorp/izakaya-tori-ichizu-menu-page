"use client"

import { useState } from "react"
import Image from "next/image"

interface MenuCardProps {
  item: {
    id: number
    name: string
    description: string
    price: string
    image: string
  }
}

export function MenuCard({ item }: MenuCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group cursor-pointer h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-lg bg-card shadow-md transition-all duration-300 hover:shadow-xl h-full flex flex-col">
        {/* Image Container */}
        <div className="relative h-48 w-full overflow-hidden bg-muted flex-shrink-0">
          <Image
            src={item.image || "/placeholder.svg"}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {/* Price Badge */}
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            {item.price}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-1">{item.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.description}</p>

          {/* Add to Order Button */}
          {/* <button
            className={`w-full py-2 px-3 rounded-lg font-semibold transition-all duration-300 mt-auto ${
              isHovered
                ? "bg-accent text-accent-foreground shadow-md"
                : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            Add to Order
          </button> */}
        </div>
      </div>
    </div>
  )
}