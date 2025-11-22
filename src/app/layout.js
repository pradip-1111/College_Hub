import './globals.css'
import { ThemeProvider } from '@/context/ThemeContext'

export const metadata = {
    title: 'CollegeHub',
    description: 'Your Ultimate Study Companion',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    )
}
