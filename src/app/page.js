'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useTheme } from '@/context/ThemeContext'
import CursorAnimation from '@/components/CursorAnimation'
import HeroAnimation from '@/components/HeroAnimation'
import styles from './page.module.css'

export default function Home() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const { theme, toggleTheme } = useTheme()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
            setLoading(false)
        }
        checkUser()
    }, [])

    return (
        <div className={styles.container}>
            <CursorAnimation />
            <nav className={styles.nav}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>🎓</span> CollegeHub
                </div>
                <div className={styles.links}>
                    <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                    {loading ? (
                        <span>Loading...</span>
                    ) : user ? (
                        <Link href="/dashboard/student" className={styles.cta}>Go to Dashboard</Link>
                    ) : (
                        <>
                            <Link href="/login" className={styles.link}>Login</Link>
                            <Link href="/register" className={styles.cta}>Get Started</Link>
                        </>
                    )}
                </div>
            </nav>

            <main className={styles.main}>
                <div className={styles.hero}>
                    <HeroAnimation />
                    <h1 className={styles.title}>
                        Your Ultimate <span className={styles.highlight}>Study Companion</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Access notes, past papers, video lectures, and more. Everything you need to ace your exams in one place.
                    </p>
                    <div className={styles.actions}>
                        {loading ? null : user ? (
                            <Link href="/dashboard/student" className={styles.primaryBtn}>Go to Dashboard</Link>
                        ) : (
                            <>
                                <Link href="/register" className={styles.primaryBtn}>Start Learning</Link>
                                <Link href="/login" className={styles.secondaryBtn}>Student Login</Link>
                            </>
                        )}
                    </div>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>How It Works</h2>
                    <div className={styles.steps}>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>1</div>
                            <h3>Sign Up</h3>
                            <p>Create your free account to get started.</p>
                        </div>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>2</div>
                            <h3>Select Subjects</h3>
                            <p>Choose your engineering branch and year.</p>
                        </div>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>3</div>
                            <h3>Start Learning</h3>
                            <p>Access notes, videos, and past papers instantly.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Community Stats</h2>
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>50+</div>
                            <div className={styles.statLabel}>Subjects Covered</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>1000+</div>
                            <div className={styles.statLabel}>Active Students</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>500+</div>
                            <div className={styles.statLabel}>Study Materials</div>
                        </div>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>About Us</h2>
                    <p className={styles.sectionText}>
                        CollegeHub is dedicated to democratizing education for engineering students.
                        Our mission is to provide a centralized platform where knowledge flows freely
                        between seniors and juniors, ensuring everyone has access to high-quality study materials.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Why Choose Us?</h2>
                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <div className={styles.icon}>🚀</div>
                            <h3>Centralized Hub</h3>
                            <p>No more scattering through WhatsApp groups. Find everything in one place.</p>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.icon}>🤝</div>
                            <h3>Community Driven</h3>
                            <p>Built by students, for students. Share your knowledge and help others grow.</p>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.icon}>⚡</div>
                            <h3>Fast & Easy</h3>
                            <p>Download notes and papers instantly without any ads or paywalls.</p>
                        </div>
                    </div>
                </div>

                <footer className={styles.footer}>
                    <div className={styles.footerContent}>
                        <h3>CollegeHub</h3>
                        <p>Empowering Engineers.</p>
                        <div className={styles.contact}>
                            <p>Contact us: support@collegehub.edu</p>
                            <p>© 2024 CollegeHub. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    )
}
