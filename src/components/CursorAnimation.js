'use client'
import { useEffect, useRef } from 'react'

export default function CursorAnimation() {
    const canvasRef = useRef(null)
    const starsRef = useRef([])
    const mouseRef = useRef({ x: 0, y: 0 })

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animationFrameId

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        window.addEventListener('resize', resizeCanvas)
        resizeCanvas()

        const handleMouseMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY }
            // Add a new star on move
            starsRef.current.push({
                x: e.clientX,
                y: e.clientY,
                size: Math.random() * 4 + 2, // Random size 2-6px
                opacity: 1,
                speedX: (Math.random() - 0.5) * 1,
                speedY: (Math.random() - 0.5) * 1,
                color: `hsl(${Math.random() * 360}, 100%, 70%)` // Random pastel color
            })
        }

        window.addEventListener('mousemove', handleMouseMove)

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Update and draw stars
            starsRef.current.forEach((star, index) => {
                star.x += star.speedX
                star.y += star.speedY
                star.opacity -= 0.02 // Fade out
                star.size -= 0.05 // Shrink

                if (star.opacity <= 0 || star.size <= 0) {
                    starsRef.current.splice(index, 1)
                } else {
                    ctx.beginPath()
                    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
                    ctx.fillStyle = star.color
                    ctx.globalAlpha = star.opacity
                    ctx.fill()
                }
            })

            animationFrameId = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            window.removeEventListener('mousemove', handleMouseMove)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 9999,
                width: '100%',
                height: '100%'
            }}
        />
    )
}
