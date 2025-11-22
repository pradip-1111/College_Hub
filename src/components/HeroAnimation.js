'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './hero-animation.module.css'

const icons = [
    '/icons/book.png',
    '/icons/pencil.png',
    '/icons/atom.png',
    '/icons/grad_cap.png'
]

export default function HeroAnimation() {
    const [floatingIcons, setFloatingIcons] = useState([])

    useEffect(() => {
        // Generate random icons with random positions and delays
        const newIcons = Array.from({ length: 12 }).map((_, i) => ({
            id: i,
            src: icons[Math.floor(Math.random() * icons.length)],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 15 + 15}s`, // Slower: 15-30s
            animationDelay: `-${Math.random() * 20}s`, // Start at random times
            size: Math.random() * 40 + 40, // 40-80px size
        }))
        setFloatingIcons(newIcons)
    }, [])

    return (
        <div className={styles.container}>
            {floatingIcons.map((item) => (
                <div
                    key={item.id}
                    className={styles.iconWrapper}
                    style={{
                        left: item.left,
                        top: item.top,
                        animationDuration: item.animationDuration,
                        animationDelay: item.animationDelay,
                        width: item.size,
                        height: item.size,
                    }}
                >
                    <Image
                        src={item.src}
                        alt="Education Icon"
                        width={80}
                        height={80}
                        className={styles.iconImage}
                    />
                </div>
            ))}
        </div>
    )
}
