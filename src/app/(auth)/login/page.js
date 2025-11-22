'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import styles from './login.module.css'
import HeroAnimation from '@/components/HeroAnimation'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const router = useRouter()

    const handleGoogleLogin = async () => {
        console.log('Initiating Google login')
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: { redirectTo: `${window.location.origin}/auth/callback` },
            })
            if (error) {
                console.error('Google login error:', error)
                throw error
            }
            console.log('Google login request sent successfully')
        } catch (err) {
            console.error('Exception during Google login:', err)
            setError(err.message)
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            // Check role to redirect
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', data.user.id)
                .single()

            if (profile?.role === 'admin') {
                router.push('/dashboard/admin')
            } else {
                router.push('/dashboard/student')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        // Check for error query param from callback
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search)
            const err = params.get('error')
            if (err) setError('Authentication error: ' + err)
        }
    }, [])
    return (
        <div className={styles.container}>
            {/* Left Side - Visual */}
            <div className={styles.visualSide}>
                <HeroAnimation />
                <div className={styles.glassCard}>
                    <h1>Welcome Back!</h1>
                    <p>
                        Access thousands of engineering notes, question banks, and study materials.
                        Join the community of top achievers today.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className={styles.formSide}>
                <div className={styles.formCard}>
                    <div className={styles.header}>
                        <div className={styles.logo}>🎓</div>
                        <h2 className={styles.title}>Sign In</h2>
                        <p className={styles.subtitle}>Enter your credentials to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className={styles.form}>
                        {error && <div className={styles.error}>{error}</div>}

                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="student@college.edu"
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button type="submit" className={styles.button} disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                        <div className={styles.divider}>
                            <span>OR CONTINUE WITH</span>
                        </div>

                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className={styles.googleButton}
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width={24} height={24} />
                            Google
                        </button>
                    </form>

                    <p className={styles.footer}>
                        Don't have an account? <Link href="/register">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
