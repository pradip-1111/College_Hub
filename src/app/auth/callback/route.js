import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request) {
    const requestUrl = new URL(request.url)
    const code = requestUrl.searchParams.get('code')

    if (code) {
        const cookieStore = await cookies()
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
            {
                cookies: {
                    getAll() {
                        return cookieStore.getAll()
                    },
                    setAll(cookiesToSet) {
                        try {
                            cookiesToSet.forEach(({ name, value, options }) =>
                                cookieStore.set(name, value, options)
                            )
                        } catch {
                            // ignore errors in server component context
                        }
                    },
                },
            }
        )
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (!error) {
            // Retrieve user info from session
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                const { data: profile, error: profileError } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single()
                if (!profileError && profile?.role === 'admin') {
                    return NextResponse.redirect(`${requestUrl.origin}/dashboard/admin`)
                }
            }
            // Default to student dashboard
            return NextResponse.redirect(`${requestUrl.origin}/dashboard/student`)
        }
    }
    // Redirect to login with error flag on failure
    return NextResponse.redirect(`${requestUrl.origin}/login?error=${encodeURIComponent('Auth failed: ' + (code ? 'Invalid code' : 'No code'))}`)
}
