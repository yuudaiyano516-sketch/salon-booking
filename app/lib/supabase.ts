import { createClient as createSupabaseClient } from '@supabase/supabase-js'

export type Booking = {
  id: string
  name: string
  phone: string
  date: string
  time: string
  menu: string
  created_at: string
}

export function createClient() {
  return createSupabaseClient<{ bookings: { Row: Booking; Insert: Omit<Booking, 'id' | 'created_at'> } }>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
