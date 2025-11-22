'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Upload, ArrowLeft, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './upload.module.css'

export default function StudentUpload() {
    const router = useRouter()
    const [years, setYears] = useState([])
    const [branches, setBranches] = useState([])
    const [subjects, setSubjects] = useState([])

    const [uploading, setUploading] = useState(false)

    // Form State
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [type, setType] = useState('pdf')
    const [category, setCategory] = useState('notes')
    const [yearId, setYearId] = useState('')
    const [branchId, setBranchId] = useState('')
    const [subjectId, setSubjectId] = useState('')
    const [customSubject, setCustomSubject] = useState('')
    const [isCustomSubject, setIsCustomSubject] = useState(false)
    const [file, setFile] = useState(null)
    const [youtubeUrl, setYoutubeUrl] = useState('')

    useEffect(() => {
        fetchMetadata()
    }, [])

    const fetchMetadata = async () => {
        const { data: y } = await supabase.from('years').select('*')
        const { data: b } = await supabase.from('branches').select('*')
        const { data: s } = await supabase.from('subjects').select('*')
        if (y) setYears(y)
        if (b) setBranches(b)
        if (s) setSubjects(s)
    }

    const handleUpload = async (e) => {
        e.preventDefault()
        setUploading(true)

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            // Handle Custom Subject Creation
            let finalSubjectId = subjectId
            if (type !== 'resume' && isCustomSubject && customSubject) {
                // Check if subject already exists (case insensitive)
                const existing = subjects.find(s => s.name.toLowerCase() === customSubject.toLowerCase())
                if (existing) {
                    finalSubjectId = existing.id
                } else {
                    // Create new subject
                    const { data: newSubject, error: subError } = await supabase
                        .from('subjects')
                        .insert([{
                            name: customSubject,
                            year_id: yearId ? parseInt(yearId) : null,
                            branch_id: branchId ? parseInt(branchId) : null
                        }])
                        .select()
                        .single()

                    if (subError) throw subError
                    finalSubjectId = newSubject.id
                }
            }

            let fileUrl = null

            if (file) {
                const fileExt = file.name.split('.').pop()
                const fileName = `${Math.random()}.${fileExt}`
                const folder = type === 'resume' ? 'resume_templates' : 'materials'
                const { data, error: uploadError } = await supabase.storage
                    .from('materials')
                    .upload(`${folder}/${fileName}`, file)

                if (uploadError) throw uploadError

                const { data: { publicUrl } } = supabase.storage
                    .from('materials')
                    .getPublicUrl(`${folder}/${fileName}`)

                fileUrl = publicUrl
            }

            const { error: dbError } = await supabase.from('materials').insert([
                {
                    title,
                    description,
                    type,
                    category,
                    subject_id: (type === 'resume') ? null : (finalSubjectId ? parseInt(finalSubjectId) : null),
                    file_url: fileUrl,
                    youtube_url: youtubeUrl,
                    uploaded_by: user.id
                }
            ])

            if (dbError) throw dbError

            alert('Material uploaded successfully! Thank you for contributing.')
            router.push('/dashboard/student')
        } catch (error) {
            console.error(error)
            alert('Error uploading: ' + error.message)
        } finally {
            setUploading(false)
        }
    }

    const filteredSubjects = subjects.filter(s =>
        (!yearId || s.year_id === parseInt(yearId)) &&
        (!branchId || s.branch_id === parseInt(branchId))
    )

    return (
        <div className={styles.container}>
            <button onClick={() => router.back()} className={styles.backBtn}>
                <ArrowLeft size={20} /> Back to Dashboard
            </button>

            <div className={styles.card}>
                <h1 className={styles.title}>Contribute Material</h1>
                <p className={styles.subtitle}>Share notes, question banks, or videos with your peers.</p>

                <form onSubmit={handleUpload} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label>Title</label>
                        <input value={title} onChange={e => setTitle(e.target.value)} required placeholder="e.g. Thermodynamics Unit 1 Notes" />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label>Type</label>
                            <select value={type} onChange={e => setType(e.target.value)}>
                                <option value="pdf">PDF Document</option>
                                <option value="ppt">PowerPoint (PPT)</option>
                                <option value="video">Video</option>
                                <option value="question_bank">Question Bank</option>
                                <option value="resume">Resume Template</option>
                            </select>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Category</label>
                            <select value={category} onChange={e => setCategory(e.target.value)}>
                                <option value="notes">Notes</option>
                                <option value="midsem">Midsem</option>
                                <option value="endsem">Endsem</option>
                                <option value="mcq">MCQ</option>
                                <option value="syllabus">Syllabus</option>
                                <option value="general">General</option>
                            </select>
                        </div>
                    </div>

                    {/* Hide Year/Branch/Subject for Resumes */}
                    {type !== 'resume' && (
                        <>
                            <div className={styles.row}>
                                <div className={styles.formGroup}>
                                    <label>Year</label>
                                    <select value={yearId} onChange={e => setYearId(e.target.value)}>
                                        <option value="">Select Year</option>
                                        {years.map(y => <option key={y.id} value={y.id}>{y.name}</option>)}
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Branch</label>
                                    <select value={branchId} onChange={e => setBranchId(e.target.value)}>
                                        <option value="">Select Branch</option>
                                        {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label>Subject</label>
                                {!isCustomSubject ? (
                                    <select
                                        value={subjectId}
                                        onChange={e => {
                                            if (e.target.value === 'custom') {
                                                setIsCustomSubject(true)
                                                setSubjectId('')
                                            } else {
                                                setSubjectId(e.target.value)
                                            }
                                        }}
                                        required={!isCustomSubject}
                                    >
                                        <option value="">Select Subject</option>
                                        {filteredSubjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                        <option value="custom" style={{ fontWeight: 'bold', color: 'var(--primary)' }}>+ Add New Subject</option>
                                    </select>
                                ) : (
                                    <div className={styles.customSubjectInput}>
                                        <input
                                            value={customSubject}
                                            onChange={e => setCustomSubject(e.target.value)}
                                            placeholder="Enter new subject name..."
                                            required={isCustomSubject}
                                            autoFocus
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setIsCustomSubject(false)}
                                            className={styles.cancelBtn}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {type === 'video' ? (
                        <div className={styles.formGroup}>
                            <label>YouTube URL</label>
                            <input
                                value={youtubeUrl}
                                onChange={e => setYoutubeUrl(e.target.value)}
                                placeholder="https://youtube.com/watch?v=..."
                                required
                            />
                        </div>
                    ) : (
                        <div className={styles.formGroup}>
                            <label>File Upload</label>
                            <div className={styles.fileInput}>
                                <input type="file" onChange={e => setFile(e.target.files[0])} required />
                                <Upload size={20} />
                                <span className={styles.fileName}>{file ? file.name : 'Choose file'}</span>
                            </div>
                        </div>
                    )}

                    <button type="submit" className={styles.submitBtn} disabled={uploading}>
                        {uploading ? 'Uploading...' : 'Upload Material'}
                    </button>
                </form>
            </div>
        </div>
    )
}
