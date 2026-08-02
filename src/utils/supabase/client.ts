import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    "https://wsmoobcdsbmmfzksttoc.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndzbW9vYmNkc2JtZmZ6a3N0dG9jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTA3NjUsImV4cCI6MjA5NjQ4Njc2NX0.wwbi2C9fKvRIIxj3xCtLu2FkExbhqooL8tMcNWaHz1A"
  )
}
