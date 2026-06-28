'use server'

import { createClient } from '@/app/lib/supabase'
import { revalidatePath } from 'next/cache'

export type BookingState = {
  success: boolean
  error: string | null
}

export async function createBooking(
  _prevState: BookingState,
  formData: FormData
): Promise<BookingState> {
  const supabase = createClient()

  const { error } = await supabase.from('bookings').insert({
    name: formData.get('name') as string,
    phone: formData.get('phone') as string,
    date: formData.get('date') as string,
    time: formData.get('time') as string,
    menu: formData.get('menu') as string,
  })

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath('/admin')
  return { success: true, error: null }
}
