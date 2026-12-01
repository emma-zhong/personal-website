'use client'

import { useEffect, useState } from 'react'
import localFont from 'next/font/local'

const windSong = localFont({
  src: '../fonts/WindSong-Medium.ttf',
  weight: '500',
  display: 'swap',
})

export function SignatureName() {
  const [isDrawing, setIsDrawing] = useState(false)

  useEffect(() => {
    let isCancelled = false
    let animationFrame: number | undefined

    document.fonts.ready.then(() => {
      if (isCancelled) return

      animationFrame = requestAnimationFrame(() => {
        setIsDrawing(true)
      })
    })

    return () => {
      isCancelled = true
      if (animationFrame !== undefined) cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <svg
      className={`${windSong.className} signature-name mb-8${isDrawing ? ' is-drawing' : ''}`}
      aria-label="emma zhong"
      role="img"
      viewBox="0 0 520 160"
    >
      <text x="0" y="110">
        emma zhong
      </text>
    </svg>
  )
}
