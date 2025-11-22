import Sidebar from '@/components/Sidebar'

export default function AdminLayout({ children }) {
    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <main style={{ flex: 1, marginLeft: '250px', padding: '2rem', background: '#f8fafc', minHeight: '100vh' }}>
                {children}
            </main>
        </div>
    )
}
