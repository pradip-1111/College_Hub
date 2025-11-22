'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import styles from './announcements.module.css'

export default function Announcements() {
    const [announcements, setAnnouncements] = useState([])
    const [events, setEvents] = useState([])

    const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '' })
    const [newEvent, setNewEvent] = useState({ title: '', date: '', description: '' })

    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        const { data: a } = await supabase.from('announcements').select('*').order('created_at', { ascending: false })
        const { data: e } = await supabase.from('events').select('*').order('date', { ascending: true })
        if (a) setAnnouncements(a)
        if (e) setEvents(e)
    }

    const addAnnouncement = async (e) => {
        e.preventDefault()
        setLoading(true)
        await supabase.from('announcements').insert([newAnnouncement])
        setNewAnnouncement({ title: '', content: '' })
        fetchData()
        setLoading(false)
    }

    const addEvent = async (e) => {
        e.preventDefault()
        setLoading(true)
        await supabase.from('events').insert([newEvent])
        setNewEvent({ title: '', date: '', description: '' })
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
            <h1 className={styles.pageTitle}>Announcements & Events</h1>

            <div className={styles.grid}>
                {/* Announcements Section */}
                <div className={styles.section}>
                    <div className={styles.card}>
                        <h2>New Announcement</h2>
                        <form onSubmit={addAnnouncement} className={styles.form}>
                            <input
                                value={newAnnouncement.title}
                                onChange={e => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                                placeholder="Title"
                                required
                                className={styles.input}
                            />
                            <textarea
                                value={newAnnouncement.content}
                                onChange={e => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                                placeholder="Content..."
                                required
                                className={styles.textarea}
                            />
                            <button type="submit" className={styles.btn} disabled={loading}>Post Announcement</button>
                        </form>
                    </div>

                    <div className={styles.list}>
                        {announcements.map(a => (
                            <div key={a.id} className={styles.item}>
                                <div className={styles.itemHeader}>
                                    <h3>{a.title}</h3>
                                    <button onClick={() => deleteItem('announcements', a.id)} className={styles.deleteBtn}>×</button>
                                </div>
                                <p>{a.content}</p>
                                <span className={styles.date}>{new Date(a.created_at).toLocaleDateString()}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Events Section */}
                <div className={styles.section}>
                    <div className={styles.card}>
                        <h2>New Event</h2>
                        <form onSubmit={addEvent} className={styles.form}>
                            <input
                                value={newEvent.title}
                                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                                placeholder="Event Title"
                                required
                                className={styles.input}
                            />
                            <input
                                type="datetime-local"
                                value={newEvent.date}
                                onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                                required
                                className={styles.input}
                            />
                            <textarea
                                value={newEvent.description}
                                onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
                                placeholder="Description..."
                                className={styles.textarea}
                            />
                            <button type="submit" className={styles.btn} disabled={loading}>Create Event</button>
                        </form>
                    </div>

                    <div className={styles.list}>
                        {events.map(e => (
                            <div key={e.id} className={styles.item}>
                                <div className={styles.itemHeader}>
                                    <h3>{e.title}</h3>
                                    <button onClick={() => deleteItem('events', e.id)} className={styles.deleteBtn}>×</button>
                                </div>
                                <p className={styles.eventDate}>📅 {new Date(e.date).toLocaleString()}</p>
                                <p>{e.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
