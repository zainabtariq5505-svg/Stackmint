import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export function createClient() {
  const cookieStore = cookies()

  return createServerClient(
    "https://wsmoobcdsbmffzksttoc.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndzbW9vYmNkc2JtZmZ6a3N0dG9jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTA3NjUsImV4cCI6MjA5NjQ4Njc2NX0.wwbi2C9fKvRIIxj3xCtLu2FkExbhqooL8tMcNWaHz1A",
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
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )
}
