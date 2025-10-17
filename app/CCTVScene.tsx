'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function CCTVScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x1a1a1a, 20, 50)

    // Camera - low angle, wide FOV for CCTV effect
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(0, 1.5, -15)
    camera.lookAt(0, 0, 5)

    // Renderer with post-processing for gritty look
    const renderer = new THREE.WebGLRenderer({ antialias: false })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x0a0a0a)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    containerRef.current.appendChild(renderer.domElement)

    // Road
    const roadGeometry = new THREE.PlaneGeometry(10, 60)
    const roadMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      roughness: 0.9,
      metalness: 0.1,
    })
    const road = new THREE.Mesh(roadGeometry, roadMaterial)
    road.rotation.x = -Math.PI / 2
    road.receiveShadow = true
    scene.add(road)

    // Road markings
    const markingGeometry = new THREE.PlaneGeometry(0.3, 2)
    const markingMaterial = new THREE.MeshStandardMaterial({
      color: 0x4a4a3a,
      roughness: 0.8,
    })
    for (let i = -25; i < 25; i += 5) {
      const marking = new THREE.Mesh(markingGeometry, markingMaterial)
      marking.rotation.x = -Math.PI / 2
      marking.position.set(0, 0.01, i)
      scene.add(marking)
    }

    // Streetlights - harsh overhead lighting
    const streetLight1 = new THREE.SpotLight(0xffaa66, 2, 30, Math.PI / 4, 0.5, 2)
    streetLight1.position.set(-6, 8, 0)
    streetLight1.target.position.set(-3, 0, 0)
    streetLight1.castShadow = true
    streetLight1.shadow.mapSize.width = 1024
    streetLight1.shadow.mapSize.height = 1024
    scene.add(streetLight1)
    scene.add(streetLight1.target)

    const streetLight2 = new THREE.SpotLight(0xffaa66, 2, 30, Math.PI / 4, 0.5, 2)
    streetLight2.position.set(6, 8, 5)
    streetLight2.target.position.set(3, 0, 5)
    streetLight2.castShadow = true
    streetLight2.shadow.mapSize.width = 1024
    streetLight2.shadow.mapSize.height = 1024
    scene.add(streetLight2)
    scene.add(streetLight2.target)

    // Ambient light - very dim
    const ambientLight = new THREE.AmbientLight(0x222222, 0.3)
    scene.add(ambientLight)

    // Tiger - left side
    const tigerGroup = new THREE.Group()

    // Tiger body
    const tigerBodyGeometry = new THREE.CapsuleGeometry(0.5, 1.5, 8, 16)
    const tigerMaterial = new THREE.MeshStandardMaterial({
      color: 0xd67a3a,
      roughness: 0.7,
      metalness: 0.1,
    })
    const tigerBody = new THREE.Mesh(tigerBodyGeometry, tigerMaterial)
    tigerBody.rotation.z = Math.PI / 2
    tigerBody.castShadow = true
    tigerGroup.add(tigerBody)

    // Tiger head
    const tigerHeadGeometry = new THREE.SphereGeometry(0.4, 16, 16)
    const tigerHead = new THREE.Mesh(tigerHeadGeometry, tigerMaterial)
    tigerHead.position.set(1, 0.1, 0)
    tigerHead.scale.set(1, 0.9, 0.9)
    tigerHead.castShadow = true
    tigerGroup.add(tigerHead)

    // Tiger stripes
    const stripeGeometry = new THREE.BoxGeometry(0.1, 0.3, 0.3)
    const stripeMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a })
    for (let i = 0; i < 4; i++) {
      const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial)
      stripe.position.set(-0.3 + i * 0.4, 0.3, 0)
      tigerGroup.add(stripe)
    }

    // Tiger legs
    const legGeometry = new THREE.CylinderGeometry(0.12, 0.1, 0.8, 8)
    const positions = [
      [-0.5, -0.7, 0.3],
      [-0.5, -0.7, -0.3],
      [0.5, -0.7, 0.3],
      [0.5, -0.7, -0.3],
    ]
    positions.forEach(pos => {
      const leg = new THREE.Mesh(legGeometry, tigerMaterial)
      leg.position.set(pos[0], pos[1], pos[2])
      leg.castShadow = true
      tigerGroup.add(leg)
    })

    // Tiger tail
    const tailGeometry = new THREE.CylinderGeometry(0.08, 0.05, 1, 8)
    const tail = new THREE.Mesh(tailGeometry, tigerMaterial)
    tail.position.set(-1, 0.2, 0)
    tail.rotation.z = Math.PI / 6
    tail.castShadow = true
    tigerGroup.add(tail)

    tigerGroup.position.set(-3, 0.6, 2)
    tigerGroup.rotation.y = Math.PI / 6
    scene.add(tigerGroup)

    // Dog - right side
    const dogGroup = new THREE.Group()

    // Dog body
    const dogBodyGeometry = new THREE.CapsuleGeometry(0.3, 0.9, 8, 16)
    const dogMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b6f47,
      roughness: 0.8,
      metalness: 0.1,
    })
    const dogBody = new THREE.Mesh(dogBodyGeometry, dogMaterial)
    dogBody.rotation.z = Math.PI / 2
    dogBody.castShadow = true
    dogGroup.add(dogBody)

    // Dog head
    const dogHeadGeometry = new THREE.BoxGeometry(0.4, 0.35, 0.35)
    const dogHead = new THREE.Mesh(dogHeadGeometry, dogMaterial)
    dogHead.position.set(0.6, 0.05, 0)
    dogHead.castShadow = true
    dogGroup.add(dogHead)

    // Dog snout
    const snoutGeometry = new THREE.BoxGeometry(0.25, 0.2, 0.25)
    const snout = new THREE.Mesh(snoutGeometry, dogMaterial)
    snout.position.set(0.85, -0.05, 0)
    dogGroup.add(snout)

    // Dog ears
    const earGeometry = new THREE.ConeGeometry(0.12, 0.3, 8)
    const leftEar = new THREE.Mesh(earGeometry, dogMaterial)
    leftEar.position.set(0.5, 0.3, 0.15)
    leftEar.rotation.z = Math.PI / 6
    dogGroup.add(leftEar)
    const rightEar = new THREE.Mesh(earGeometry, dogMaterial)
    rightEar.position.set(0.5, 0.3, -0.15)
    rightEar.rotation.z = Math.PI / 6
    dogGroup.add(rightEar)

    // Dog legs
    const dogLegGeometry = new THREE.CylinderGeometry(0.08, 0.07, 0.5, 8)
    const dogLegPositions = [
      [-0.3, -0.45, 0.2],
      [-0.3, -0.45, -0.2],
      [0.3, -0.45, 0.2],
      [0.3, -0.45, -0.2],
    ]
    dogLegPositions.forEach(pos => {
      const leg = new THREE.Mesh(dogLegGeometry, dogMaterial)
      leg.position.set(pos[0], pos[1], pos[2])
      leg.castShadow = true
      dogGroup.add(leg)
    })

    // Dog tail - raised in alert
    const dogTailGeometry = new THREE.CylinderGeometry(0.06, 0.04, 0.5, 8)
    const dogTail = new THREE.Mesh(dogTailGeometry, dogMaterial)
    dogTail.position.set(-0.6, 0.3, 0)
    dogTail.rotation.z = -Math.PI / 3
    dogTail.castShadow = true
    dogGroup.add(dogTail)

    dogGroup.position.set(2.5, 0.4, 3)
    dogGroup.rotation.y = -Math.PI / 4
    scene.add(dogGroup)

    // Buildings/walls for environment
    const buildingGeometry = new THREE.BoxGeometry(3, 4, 8)
    const buildingMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.9,
    })

    const building1 = new THREE.Mesh(buildingGeometry, buildingMaterial)
    building1.position.set(-8, 2, 5)
    building1.castShadow = true
    scene.add(building1)

    const building2 = new THREE.Mesh(buildingGeometry, buildingMaterial)
    building2.position.set(8, 2, 0)
    building2.castShadow = true
    scene.add(building2)

    // Audio setup
    const setupAudio = () => {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext
      audioContextRef.current = new AudioContext()
      const ctx = audioContextRef.current

      // Ambient city hum
      const ambientOsc = ctx.createOscillator()
      const ambientGain = ctx.createGain()
      ambientOsc.type = 'sine'
      ambientOsc.frequency.value = 60
      ambientGain.gain.value = 0.02
      ambientOsc.connect(ambientGain)
      ambientGain.connect(ctx.destination)
      ambientOsc.start()

      // Occasional growl (tiger)
      const playGrowl = () => {
        const growlOsc = ctx.createOscillator()
        const growlGain = ctx.createGain()
        growlOsc.type = 'sawtooth'
        growlOsc.frequency.value = 80
        growlGain.gain.setValueAtTime(0, ctx.currentTime)
        growlGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1)
        growlGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6)
        growlOsc.connect(growlGain)
        growlGain.connect(ctx.destination)
        growlOsc.start(ctx.currentTime)
        growlOsc.stop(ctx.currentTime + 0.6)
      }

      // Dog bark
      const playBark = () => {
        const barkOsc = ctx.createOscillator()
        const barkGain = ctx.createGain()
        barkOsc.type = 'square'
        barkOsc.frequency.value = 200
        barkGain.gain.setValueAtTime(0, ctx.currentTime)
        barkGain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05)
        barkGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15)
        barkOsc.connect(barkGain)
        barkGain.connect(ctx.destination)
        barkOsc.start(ctx.currentTime)
        barkOsc.stop(ctx.currentTime + 0.15)
      }

      // Random growls and barks
      const soundInterval = setInterval(() => {
        if (Math.random() > 0.5) {
          playGrowl()
        } else {
          playBark()
        }
      }, 2000 + Math.random() * 2000)

      setTimeout(() => clearInterval(soundInterval), 10000)
    }

    // Start audio on first user interaction
    const startAudio = () => {
      setupAudio()
      document.removeEventListener('click', startAudio)
      document.removeEventListener('keydown', startAudio)
    }
    document.addEventListener('click', startAudio)
    document.addEventListener('keydown', startAudio)

    // Subtle animation - breathing, slight movements
    let time = 0
    const animate = () => {
      requestAnimationFrame(animate)
      time += 0.016

      // Tiger breathing
      tigerBody.scale.y = 1 + Math.sin(time * 2) * 0.03

      // Dog slight fidget
      dogGroup.rotation.y = -Math.PI / 4 + Math.sin(time * 1.5) * 0.05

      // Tail movements
      tail.rotation.z = Math.PI / 6 + Math.sin(time * 3) * 0.1
      dogTail.rotation.z = -Math.PI / 3 + Math.sin(time * 4) * 0.15

      // Camera subtle shake for CCTV effect
      camera.position.x = Math.sin(time * 0.5) * 0.02
      camera.position.y = 1.5 + Math.cos(time * 0.7) * 0.02

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('click', startAudio)
      document.removeEventListener('keydown', startAudio)
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
}
