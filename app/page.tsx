'use client'

import { useState } from 'react'
import Confetti from 'react-confetti'

export default function Home() {
  const [yesClicked, setYesClicked] = useState(false)

  const message =
    'Aigerim, My Moon 🌙\nWill you be my Valentine? 💘'

  const moveNo = (e: any) => {
    const btn = e.target
    btn.style.position = 'absolute'
    btn.style.left = Math.random() * 60 + 'vw'
    btn.style.top = Math.random() * 70 + 'vh'
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-100 px-4 overflow-hidden">
      {yesClicked && <Confetti />}

      <div className="w-full max-w-md text-center relative">
        <h1
          className="
            text-3xl sm:text-3xl md:text-3xl
            font-bold mb-10
            text-pink-700
            whitespace-pre-line
            leading-tight
          "
        >
          {yesClicked
            ? 'Yaaay! 💖\nSee you on February 14 😘'
            : message}
        </h1>

        {!yesClicked && (
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setYesClicked(true)}
              className="
                w-full
                px-6 py-4
                bg-pink-500 text-white
                rounded-2xl text-xl
                shadow-lg
                animate-pulse
                active:scale-95
                transition
              "
            >
              Yes 💖
            </button>

            <button
              onMouseEnter={moveNo}
              onTouchStart={moveNo}
              className="
                w-full
                px-6 py-4
                bg-gray-300
                rounded-2xl text-xl
                shadow
                transition
              "
            >
              No 🙃
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
