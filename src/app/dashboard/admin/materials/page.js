'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Upload, FileText, Video, Trash2 } from 'lucide-react'
import styles from './materials.module.css'

export default function Materials() {
    const [materials, setMaterials] = useState([])
    const [years, setYears] = useState([])
    const [branches, setBranches] = useState([])
    const [subjects, setSubjects] = useState([])

    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)

    // Form state
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [type, setType] = useState('pdf')
    const [category, setCategory] = useState('notes')
    const [yearId, setYearId] = useState('')
    const [branchId, setBranchId] = useState('')
    const [subjectId, setSubjectId] = useState('')
    const [file, setFile] = useState(null)
    const [youtubeUrl, setYoutubeUrl] = useState('')

    useEffect(() => {
        fetchMetadata()
        fetchMaterials()
    }, [])

    const fetchMetadata = async () => {
        const { data: y } = await supabase.from('years').select('*')
        const { data: b } = await supabase.from('branches').select('*')
        const { data: s } = await supabase.from('subjects').select('*')
        if (y) setYears(y)
        if (b) setBranches(b)
        if (s) setSubjects(s)
    }

    const fetchMaterials = async () => {
        const { data } = await supabase
            .from('materials')
            .select('*, subjects(name)')
            .order('created_at', { ascending: false })
        if (data) setMaterials(data)
    }

    const handleUpload = async (e) => {
        e.preventDefault()
        setUploading(true)
        try {
            let fileUrl = null
            if (file) {
                const fileExt = file.name.split('.').pop()
                const fileName = `${Math.random()}.${fileExt}`
                const folder = type === 'resume' ? 'resume_templates' : 'materials'
                const { data: uploadData, error: uploadError } = await supabase.storage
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
                    subject_id: subjectId ? parseInt(subjectId) : null,
                    file_url: fileUrl,
                    youtube_url: youtubeUrl,
                },
            ])
            if (dbError) throw dbError
            // Reset form
            setTitle('')
            setDescription('')
            setFile(null)
            setYoutubeUrl('')
            fetchMaterials()
            alert('Material uploaded successfully!')
        } catch (error) {
            alert('Error uploading: ' + error.message)
        } finally {
            setUploading(false)
        }
    }

    const deleteMaterial = async (id) => {
        if (!confirm('Delete this material?')) return
        await supabase.from('materials').delete().eq('id', id)
        fetchMaterials()
    }

    // Filter subjects based on selected year/branch
    const filteredSubjects = subjects.filter(s =>
        (!yearId || s.year_id === parseInt(yearId)) &&
        (!branchId || s.branch_id === parseInt(branchId))
    )

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Manage Materials</h1>
            <div className={styles.grid}>
                {/* Upload Form */}
                <div className={styles.card}>
                    <h2>Upload New Material</h2>
                    <form onSubmit={handleUpload} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label>Title</label>
                            <input
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                required
                                placeholder="e.g. Chapter 1 Notes"
                            />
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
                        <div className={styles.row}>
                            <div className={styles.formGroup}>
                                <label>Year</label>
                                <select value={yearId} onChange={e => setYearId(e.target.value)}>
                                    <option value="">Select Year</option>
                                    {years.map(y => (
                                        <option key={y.id} value={y.id}>
                                            {y.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className={styles.formGroup}>
                                <label>Branch</label>
                                <select value={branchId} onChange={e => setBranchId(e.target.value)}>
                                    <option value="">Select Branch</option>
                                    {branches.map(b => (
                                        <option key={b.id} value={b.id}>
                                            {b.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Subject</label>
                            <select
                                value={subjectId}
                                onChange={e => setSubjectId(e.target.value)}
                                required
                            >
                                <option value="">Select Subject</option>
                                {filteredSubjects.map(s => (
                                    <option key={s.id} value={s.id}>
                                        {s.name}
                                    </option>
                                ))}
                            </select>
                        </div>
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
                                    <input
                                        type="file"
                                        onChange={e => setFile(e.target.files[0])}
                                        required
                                    />
                                    <Upload size={20} />
                                    <span>{file ? file.name : 'Choose file'}</span>
                                </div>
                            </div>
                        )}
                        <button type="submit" className={styles.submitBtn} disabled={uploading}>
                            {uploading ? 'Uploading...' : 'Upload Material'}
                        </button>
                    </form>
                </div>
                {/* Recent Uploads List */}
                <div className={styles.card}>
                    <h2>Recent Uploads</h2>
                    <div className={styles.materialsList}>
                        {materials.map(m => (
                            <div key={m.id} className={styles.materialItem}>
                                <div className={styles.materialIcon}>
                                    {m.type === 'video' ? <Video size={20} /> : <FileText size={20} />}
                                </div>
                                <div className={styles.materialInfo}>
                                    <h3>{m.title}</h3>
                                    <p>{m.subjects?.name} • {m.category}</p>
                                </div>
                                <button onClick={() => deleteMaterial(m.id)} className={styles.deleteBtn}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                        {materials.length === 0 && (
                            <p className={styles.empty}>No materials uploaded yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
