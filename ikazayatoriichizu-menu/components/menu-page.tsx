"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function MenuBooklet() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState<"forward" | "backward">("forward")

  // Images: header.png (0), then 1.png through 12.png (1-12)
  const images = [
    "/head.png",
    "/2.png",
    "/3.png",
    "/4.png",
    "/5.png",
    "/6.png",
    "/7.png",
    "/8.png",
    "/9.png",
    "/10.png",
    "/11.png",
    "/12.png",
  ]

  const handlePrevious = () => {
    setFlipDirection("backward")
    setIsFlipping(true)
    setTimeout(() => {
      setCurrentPage((prev) => (prev === 0 ? images.length - 1 : prev - 1))
      setIsFlipping(false)
    }, 700)
  }

  const handleNext = () => {
    setFlipDirection("forward")
    setIsFlipping(true)
    setTimeout(() => {
      setCurrentPage((prev) => (prev === images.length - 1 ? 0 : prev + 1))
      setIsFlipping(false)
    }, 700)
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <style>{`
        @keyframes pageFlipForward {
          0% {
            transform: rotateY(0deg);
            opacity: 1;
            box-shadow: -15px 0 50px rgba(0, 0, 0, 0.4), inset 2px 0 5px rgba(0, 0, 0, 0.1);
          }
          45% {
            transform: rotateY(85deg);
            opacity: 0.4;
            box-shadow: 0 0 80px rgba(0, 0, 0, 0.7), inset -5px 0 10px rgba(0, 0, 0, 0.3);
          }
          55% {
            transform: rotateY(95deg);
            opacity: 0.3;
            box-shadow: 0 0 80px rgba(0, 0, 0, 0.7), inset -5px 0 10px rgba(0, 0, 0, 0.3);
          }
          100% {
            transform: rotateY(180deg);
            opacity: 1;
            box-shadow: 15px 0 50px rgba(0, 0, 0, 0.4), inset -2px 0 5px rgba(0, 0, 0, 0.1);
          }
        }

        @keyframes pageFlipBackward {
          0% {
            transform: rotateY(180deg);
            opacity: 1;
            box-shadow: 15px 0 50px rgba(0, 0, 0, 0.4), inset -2px 0 5px rgba(0, 0, 0, 0.1);
          }
          45% {
            transform: rotateY(95deg);
            opacity: 0.4;
            box-shadow: 0 0 80px rgba(0, 0, 0, 0.7), inset 5px 0 10px rgba(0, 0, 0, 0.3);
          }
          55% {
            transform: rotateY(85deg);
            opacity: 0.3;
            box-shadow: 0 0 80px rgba(0, 0, 0, 0.7), inset 5px 0 10px rgba(0, 0, 0, 0.3);
          }
          100% {
            transform: rotateY(0deg);
            opacity: 1;
            box-shadow: -15px 0 50px rgba(0, 0, 0, 0.4), inset 2px 0 5px rgba(0, 0, 0, 0.1);
          }
        }
        
        .page-flip-forward {
          animation: pageFlipForward 0.7s ease-in-out forwards;
          perspective: 1500px;
          transform-style: preserve-3d;
          transform-origin: center;
        }

        .page-flip-backward {
          animation: pageFlipBackward 0.7s ease-in-out forwards;
          perspective: 1500px;
          transform-style: preserve-3d;
          transform-origin: center;
        }
      `}</style>

      <div className="w-full flex flex-col items-center gap-8">
        <div
          className={`relative bg-white rounded-lg overflow-hidden transition-all ${
            isFlipping ? (flipDirection === "forward" ? "page-flip-forward" : "page-flip-backward") : ""
          }`}
          style={{
            width: "100%",
            maxWidth: "600px",
            aspectRatio: "210/297",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
          }}
        >
          <img
            src={images[currentPage] || "/placeholder.svg"}
            alt={`Menu page ${currentPage}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between gap-4 w-full max-w-md">
          <Button
            onClick={handlePrevious}
            disabled={isFlipping}
            variant="outline"
            size="lg"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border-slate-600 text-white hover:text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </Button>

          {/* Page Indicator */}
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-300">
              Page {currentPage + 1} of {images.length}
            </p>
          </div>

          <Button
            onClick={handleNext}
            disabled={isFlipping}
            variant="outline"
            size="lg"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border-slate-600 text-white hover:text-white"
          >
            Next
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>

        {/* Page Navigation Dots */}
        <div className="flex gap-2 justify-center flex-wrap">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setFlipDirection(index > currentPage ? "forward" : "backward")
                setIsFlipping(true)
                setTimeout(() => {
                  setCurrentPage(index)
                  setIsFlipping(false)
                }, 700)
              }}
              disabled={isFlipping}
              className={`w-3 h-3 rounded-full transition-all ${
                currentPage === index ? "bg-orange-500 w-8" : "bg-slate-600 hover:bg-slate-500"
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
