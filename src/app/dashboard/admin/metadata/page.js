'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import styles from './metadata.module.css'

export default function Metadata() {
    const [years, setYears] = useState([])
    const [branches, setBranches] = useState([])
    const [subjects, setSubjects] = useState([])

    const [newYear, setNewYear] = useState('')
    const [newBranch, setNewBranch] = useState('')
    const [newSubject, setNewSubject] = useState({ name: '', yearId: '', branchId: '' })

    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        const { data: y } = await supabase.from('years').select('*').order('id')
        const { data: b } = await supabase.from('branches').select('*').order('id')
        const { data: s } = await supabase.from('subjects').select('*, years(name), branches(name)').order('id')

        if (y) setYears(y)
        if (b) setBranches(b)
        if (s) setSubjects(s)
    }

    const addYear = async () => {
        if (!newYear) return
        setLoading(true)
        await supabase.from('years').insert([{ name: newYear }])
        setNewYear('')
        fetchData()
        setLoading(false)
    }

    const addBranch = async () => {
        if (!newBranch) return
        setLoading(true)
        await supabase.from('branches').insert([{ name: newBranch }])
        setNewBranch('')
        fetchData()
        setLoading(false)
    }

    const addSubject = async () => {
        if (!newSubject.name || !newSubject.yearId || !newSubject.branchId) return
        setLoading(true)
        await supabase.from('subjects').insert([{
            name: newSubject.name,
            year_id: parseInt(newSubject.yearId),
            branch_id: parseInt(newSubject.branchId)
        }])
        setNewSubject({ name: '', yearId: '', branchId: '' })
        fetchData()
        setLoading(false)
    }

    const deleteItem = async (table, id) => {
        if (!confirm('Are you sure?')) return
        await supabase.from(table).delete().eq('id', id)
        fetchData()
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Manage Metadata</h1>

            <div className={styles.grid}>
                {/* Years Section */}
                <div className={styles.card}>
                    <h2>Years</h2>
                    <div className={styles.inputRow}>
                        <input
                            value={newYear}
                            onChange={(e) => setNewYear(e.target.value)}
                            placeholder="New Year (e.g. 1st Year)"
                        />
                        <button onClick={addYear} disabled={loading}>Add</button>
                    </div>
                    <ul className={styles.list}>
                        {years.map(y => (
                            <li key={y.id}>
                                {y.name}
                                <button className={styles.deleteBtn} onClick={() => deleteItem('years', y.id)}>×</button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Branches Section */}
                <div className={styles.card}>
                    <h2>Branches</h2>
                    <div className={styles.inputRow}>
                        <input
                            value={newBranch}
                            onChange={(e) => setNewBranch(e.target.value)}
                            placeholder="New Branch (e.g. CSE)"
                        />
                        <button onClick={addBranch} disabled={loading}>Add</button>
                    </div>
                    <ul className={styles.list}>
                        {branches.map(b => (
                            <li key={b.id}>
                                {b.name}
                                <button className={styles.deleteBtn} onClick={() => deleteItem('branches', b.id)}>×</button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Subjects Section */}
                <div className={styles.card} style={{ gridColumn: '1 / -1' }}>
                    <h2>Subjects</h2>
                    <div className={styles.inputRow}>
                        <input
                            value={newSubject.name}
                            onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                            placeholder="Subject Name"
                        />
                        <select
                            value={newSubject.yearId}
                            onChange={(e) => setNewSubject({ ...newSubject, yearId: e.target.value })}
                        >
                            <option value="">Select Year</option>
                            {years.map(y => <option key={y.id} value={y.id}>{y.name}</option>)}
                        </select>
                        <select
                            value={newSubject.branchId}
                            onChange={(e) => setNewSubject({ ...newSubject, branchId: e.target.value })}
                        >
                            <option value="">Select Branch</option>
                            {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                        </select>
                        <button onClick={addSubject} disabled={loading}>Add Subject</button>
                    </div>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Year</th>
                                    <th>Branch</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subjects.map(s => (
                                    <tr key={s.id}>
                                        <td>{s.name}</td>
                                        <td>{s.years?.name}</td>
                                        <td>{s.branches?.name}</td>
                                        <td>
                                            <button className={styles.deleteBtn} onClick={() => deleteItem('subjects', s.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
