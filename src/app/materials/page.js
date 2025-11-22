'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { FileText, Video, File, BookOpen, Heart, Download, Eye, Briefcase } from 'lucide-react'
import styles from './materials-view.module.css'

function MaterialsContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const [materials, setMaterials] = useState([])
    const [loading, setLoading] = useState(true)
    const [favorites, setFavorites] = useState(new Set())
    const [userId, setUserId] = useState(null)

    const type = searchParams.get('type')
    const year = searchParams.get('year')
    const branch = searchParams.get('branch')
    const subject = searchParams.get('subject')
    const category = searchParams.get('category')

    useEffect(() => {
        const init = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                setUserId(user.id)
                fetchFavorites(user.id)
            }
            fetchMaterials()
        }
        init()
    }, [searchParams])

    const fetchMaterials = async () => {
        setLoading(true)
        console.log('Fetching materials with params:', { type, category, subject, year, branch })

        let query = supabase
            .from('materials')
            .select('*, subjects(name)')
            .order('created_at', { ascending: false })

        // Handle special cases where UI 'type' maps to DB 'category' or multiple types
        if (type === 'notes') {
            query = query.eq('category', 'notes')
        } else if (type === 'syllabus') {
            query = query.eq('category', 'syllabus')
        } else if (type === 'pdf') {
            query = query.in('type', ['pdf', 'ppt'])
        } else if (type) {
            query = query.eq('type', type)
        }

        if (category) query = query.eq('category', category)
        if (subject) query = query.eq('subject_id', parseInt(subject))

        // Note: year/branch filtering is implicit via subject, but if we had direct links we'd use them.
        // For now, we rely on subject selection being accurate to the year/branch in the flow.

        const { data, error } = await query
        console.log('Supabase response:', { data, error })

        if (error) {
            console.error('Error fetching materials:', error)
        }

        if (data) setMaterials(data)
        setLoading(false)
    }

    const fetchFavorites = async (uid) => {
        const { data } = await supabase.from('favorites').select('material_id').eq('user_id', uid)
        if (data) {
            setFavorites(new Set(data.map(f => f.material_id)))
        }
    }

    const toggleFavorite = async (materialId) => {
        if (!userId) return

        if (favorites.has(materialId)) {
            await supabase.from('favorites').delete().eq('user_id', userId).eq('material_id', materialId)
            const newFavs = new Set(favorites)
            newFavs.delete(materialId)
            setFavorites(newFavs)
        } else {
            await supabase.from('favorites').insert([{ user_id: userId, material_id: materialId }])
            const newFavs = new Set(favorites)
            newFavs.add(materialId)
            setFavorites(newFavs)
        }
    }

    const getIcon = (type) => {
        switch (type) {
            case 'video': return <Video size={24} />
            case 'pdf': return <File size={24} />
            case 'ppt': return <FileText size={24} />
            case 'resume': return <Briefcase size={24} />
            default: return <BookOpen size={24} />
        }
    }

    const handleView = (m) => {
        console.log('Attempting to view material:', m)
        if (m.type === 'video') {
            console.log('Opening YouTube URL:', m.youtube_url)
            window.open(m.youtube_url, '_blank')
        } else {
            console.log('Opening File URL:', m.file_url)
            window.open(m.file_url, '_blank')
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <button onClick={() => router.back()} className={styles.backBtn}>← Back</button>
                <h1>Study Materials</h1>
                <p className={styles.subtitle}>
                    {type && <span className={styles.badge}>{type.toUpperCase()}</span>}
                    {category && <span className={styles.badge}>{category.toUpperCase()}</span>}
                </p>
            </div>

            {loading ? (
                <div className={styles.loading}>Loading materials...</div>
            ) : (
                <div className={styles.grid}>
                    {materials.map(m => (
                        <div key={m.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div className={styles.iconWrapper}>
                                    {getIcon(m.type)}
                                </div>
                                <button
                                    className={`${styles.favBtn} ${favorites.has(m.id) ? styles.activeFav : ''}`}
                                    onClick={() => toggleFavorite(m.id)}
                                >
                                    <Heart size={20} fill={favorites.has(m.id) ? "currentColor" : "none"} />
                                </button>
                            </div>

                            <div className={styles.cardBody}>
                                <h3 className={styles.title}>{m.title}</h3>
                                <p className={styles.subject}>Subject: {m.subjects?.name}</p>
                                <div className={styles.meta}>
                                    <span>{m.category}</span>
                                    <span>•</span>
                                    <span>{new Date(m.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div className={styles.cardFooter}>
                                <button onClick={() => handleView(m)} className={styles.viewBtn}>
                                    <Eye size={18} /> View
                                </button>
                                {m.file_url && (
                                    <a href={m.file_url} download className={styles.downloadBtn}>
                                        <Download size={18} /> Download
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                    {materials.length === 0 && (
                        <div className={styles.empty}>
                            No materials found for this selection.
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default function MaterialsView() {
    return (
        <Suspense fallback={<div className={styles.loading}>Loading...</div>}>
            <MaterialsContent />
        </Suspense>
    )
}
