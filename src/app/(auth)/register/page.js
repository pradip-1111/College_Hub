'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import styles from '../login/login.module.css' // Reuse login styles
import HeroAnimation from '@/components/HeroAnimation'

export default function Register() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [fullName, setFullName] = useState('')
    const [yearId, setYearId] = useState('')
    const [branchId, setBranchId] = useState('')

    const [years, setYears] = useState([])
    const [branches, setBranches] = useState([])

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const router = useRouter()

    useEffect(() => {
        const fetchData = async () => {
            const { data: yearsData } = await supabase.from('years').select('*')
            const { data: branchesData } = await supabase.from('branches').select('*')
            if (yearsData) setYears(yearsData)
            if (branchesData) setBranches(branchesData)
        }
        fetchData()
    }, [])

    const handleGoogleLogin = async () => {
        console.log('Initiating Google login from Register page')
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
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

    const handleRegister = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            // 1. Sign up
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email,
                password,
            })

            if (authError) throw authError

            // 2. Create profile
            if (authData.user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert([
                        {
                            id: authData.user.id,
                            full_name: fullName,
                            year_id: yearId ? parseInt(yearId) : null,
                            branch_id: branchId ? parseInt(branchId) : null,
                            role: 'student' // Default role
                        }
                    ])

                if (profileError) throw profileError

                router.push('/dashboard/student')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.container}>
            {/* Left Side - Visual */}
            <div className={styles.visualSide}>
                <HeroAnimation />
                <div className={styles.glassCard}>
                    <h1>Join the Community</h1>
                    <p>
                        Start your journey with CollegeHub.
                        Upload materials, share knowledge, and excel in your engineering studies.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className={styles.formSide}>
                <div className={styles.formCard}>
                    <div className={styles.header}>
                        <div className={styles.logo}>🎓</div>
                        <h2 className={styles.title}>Create Account</h2>
                        <p className={styles.subtitle}>Fill in your details to get started</p>
                    </div>

                    <form onSubmit={handleRegister} className={styles.form}>
                        {error && <div className={styles.error}>{error}</div>}

                        <div className={styles.inputGroup}>
                            <label htmlFor="fullName">Full Name</label>
                            <input
                                type="text"
                                id="fullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="John Doe"
                                required
                            />
                        </div>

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

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className={styles.inputGroup}>
                                <label htmlFor="year">Year</label>
                                <select
                                    id="year"
                                    value={yearId}
                                    onChange={(e) => setYearId(e.target.value)}
                                    className={styles.select}
                                    required
                                >
                                    <option value="">Select Year</option>
                                    {years.map(y => <option key={y.id} value={y.id}>{y.name}</option>)}
                                </select>
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="branch">Branch</label>
                                <select
                                    id="branch"
                                    value={branchId}
                                    onChange={(e) => setBranchId(e.target.value)}
                                    className={styles.select}
                                    required
                                >
                                    <option value="">Select Branch</option>
                                    {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                                </select>
                            </div>
                        </div>

                        <button type="submit" className={styles.button} disabled={loading}>
                            {loading ? 'Creating Account...' : 'Sign Up'}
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
                        Already have an account? <Link href="/login">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
