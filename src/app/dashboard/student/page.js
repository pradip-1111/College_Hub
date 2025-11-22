'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

import Link from 'next/link'
import { Upload, LogOut, Home } from 'lucide-react'
import FlowSelector from '@/components/FlowSelector'

export default function StudentDashboard() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user }, error } = await supabase.auth.getUser()
            if (error || !user) {
                router.push('/login')
                return
            }
            setUser(user)
            setLoading(false)
        }
        checkUser()
    }, [router])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push('/login')
    }

    if (loading) return <div className="container">Loading...</div>

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Welcome, Student</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Select your content type to get started.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link href="/" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'var(--surface)',
                        color: 'var(--text-secondary)',
                        border: '2px solid var(--border)',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '999px',
                        fontWeight: '600'
                    }}>
                        <Home size={20} /> Home
                    </Link>
                    <Link href="/dashboard/student/upload" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '999px',
                        fontWeight: '600'
                    }}>
                        <Upload size={20} /> Upload Material
                    </Link>
                    <button onClick={handleLogout} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'var(--surface)',
                        color: 'var(--primary)',
                        border: '2px solid var(--primary)',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '999px',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </div>
            <FlowSelector />
        </div>
    )
}
