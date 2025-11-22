'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { BookOpen, Video, FileText, File, GraduationCap, Briefcase } from 'lucide-react'
import styles from './flow.module.css'

export default function FlowSelector() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [selection, setSelection] = useState({
        type: '',
        year: '',
        branch: '',
        subject: '',
        examType: ''
    })

    const [years, setYears] = useState([])
    const [branches, setBranches] = useState([])
    const [subjects, setSubjects] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const { data: y } = await supabase.from('years').select('*').order('id')
            const { data: b } = await supabase.from('branches').select('*').order('id')
            const { data: s } = await supabase.from('subjects').select('*').order('id')
            if (y) setYears(y)
            if (b) setBranches(b)
            if (s) setSubjects(s)
        }
        fetchData()
    }, [])

    const contentTypes = [
        { id: 'question_bank', label: 'Question Bank', icon: <BookOpen size={24} /> },
        { id: 'notes', label: 'Notes', icon: <FileText size={24} /> },
        { id: 'video', label: 'Videos', icon: <Video size={24} /> },
        { id: 'pdf', label: 'PPT / PDF', icon: <File size={24} /> },
        { id: 'syllabus', label: 'Syllabus', icon: <GraduationCap size={24} /> },
        { id: 'resume', label: 'Resume Templates', icon: <Briefcase size={24} /> },
    ]

    const handleSelect = (key, value) => {
        setSelection(prev => ({ ...prev, [key]: value }))

        if (key === 'type') {
            if (value === 'resume') {
                // Skip to results for resume
                router.push(`/materials?type=resume`)
            } else {
                setStep(2)
            }
        } else if (key === 'year') {
            setStep(3)
        } else if (key === 'branch') {
            setStep(4)
        } else if (key === 'subject') {
            if (selection.type === 'question_bank') {
                setStep(5)
            } else {
                // Go to results
                router.push(`/materials?type=${selection.type}&year=${selection.year}&branch=${selection.branch}&subject=${value}`)
            }
        } else if (key === 'examType') {
            router.push(`/materials?type=${selection.type}&year=${selection.year}&branch=${selection.branch}&subject=${selection.subject}&category=${value}`)
        }
    }

    const filteredSubjects = subjects.filter(s =>
        (!selection.year || s.year_id === parseInt(selection.year)) &&
        (!selection.branch || s.branch_id === parseInt(selection.branch))
    )

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className={styles.grid}>
                        {contentTypes.map(type => (
                            <button key={type.id} onClick={() => handleSelect('type', type.id)} className={styles.card}>
                                <div className={styles.iconWrapper}>{type.icon}</div>
                                <span>{type.label}</span>
                            </button>
                        ))}
                    </div>
                )
            case 2:
                return (
                    <div className={styles.list}>
                        <h3>Select Year</h3>
                        {years.map(y => (
                            <button key={y.id} onClick={() => handleSelect('year', y.id)} className={styles.listItem}>
                                {y.name}
                            </button>
                        ))}
                    </div>
                )
            case 3:
                return (
                    <div className={styles.list}>
                        <h3>Select Branch</h3>
                        {branches.map(b => (
                            <button key={b.id} onClick={() => handleSelect('branch', b.id)} className={styles.listItem}>
                                {b.name}
                            </button>
                        ))}
                    </div>
                )
            case 4:
                return (
                    <div className={styles.list}>
                        <h3>Select Subject</h3>
                        {filteredSubjects.map(s => (
                            <button key={s.id} onClick={() => handleSelect('subject', s.id)} className={styles.listItem}>
                                {s.name}
                            </button>
                        ))}
                    </div>
                )
            case 5:
                return (
                    <div className={styles.list}>
                        <h3>Select Exam Type</h3>
                        {['midsem', 'endsem', 'mcq'].map(type => (
                            <button key={type} onClick={() => handleSelect('examType', type)} className={styles.listItem}>
                                {type.toUpperCase()}
                            </button>
                        ))}
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.progress}>
                Step {step} of {selection.type === 'question_bank' ? 5 : 4}
                {step > 1 && <button onClick={() => setStep(step - 1)} className={styles.backBtn}>Back</button>}
            </div>
            {renderStep()}
        </div>
    )
}
