'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { LogOut, Home } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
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

            // Verify admin role
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single()

            if (profile?.role !== 'admin') {
                router.push('/dashboard/student')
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage materials and students.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link href="/" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'white',
                        color: '#64748b',
                        border: '2px solid #e2e8f0',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '999px',
                        fontWeight: '600'
                    }}>
                        <Home size={20} /> Home
                    </Link>
                    <button onClick={handleLogout} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'white',
                        color: '#DC143C',
                        border: '2px solid #DC143C',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '999px',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </div>
            {/* Admin controls will go here */}
        </div>
    )
}
