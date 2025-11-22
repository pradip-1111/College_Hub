import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request) {
    const requestUrl = new URL(request.url)
    console.log('Auth Callback Hit. Full URL:', request.url)

    const code = requestUrl.searchParams.get('code')
    const error = requestUrl.searchParams.get('error')
    const errorDescription = requestUrl.searchParams.get('error_description')

    if (error) {
        console.error('Auth Error from Provider:', error, errorDescription)
        return NextResponse.redirect(`${requestUrl.origin}/login?error=${encodeURIComponent('Provider Error: ' + error + ' - ' + errorDescription)}`)
    }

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
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

        if (exchangeError) {
            console.error('Exchange Code Error:', exchangeError)
            return NextResponse.redirect(`${requestUrl.origin}/login?error=${encodeURIComponent('Exchange Failed: ' + exchangeError.message)}`)
        }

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

    // Redirect to login with error flag on failure
    console.error('No code or error param found in callback')
    return NextResponse.redirect(`${requestUrl.origin}/login?error=${encodeURIComponent('Auth failed: No code received from provider')}`)
}
