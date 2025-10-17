'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

const CCTVScene = dynamic(() => import('./CCTVScene'), { ssr: false })

export default function Home() {
  const [timestamp, setTimestamp] = useState('')
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const updateTimestamp = () => {
      const now = new Date()
      const year = now.getFullYear()
      const month = String(now.getMonth() + 1).padStart(2, '0')
      const day = String(now.getDate()).padStart(2, '0')
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      setTimestamp(`${year}-${month}-${day} ${hours}:${minutes}:${seconds}`)
    }

    updateTimestamp()
    const interval = setInterval(updateTimestamp, 1000)

    // Fade to black after 10 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true)
    }, 10000)

    return () => {
      clearInterval(interval)
      clearTimeout(fadeTimer)
    }
  }, [])

  return (
    <div id="scene-container">
      <CCTVScene />

      <div className="cctv-overlay">
        <div className="cctv-timestamp">{timestamp}</div>
        <div className="cctv-label">CAM-03 • SECTOR B</div>
        <div className="rec-indicator">● REC</div>
        <div className="scan-lines"></div>
        <div className="noise"></div>
      </div>

      <div className={`fade-to-black ${fadeOut ? 'active' : ''}`}></div>
    </div>
  )
}
