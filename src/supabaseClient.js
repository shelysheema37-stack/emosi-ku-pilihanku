import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
supabase
  .from('game_rooms')
  .select('id')
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error('Tes koneksi gagal:', error.message)
    } else {
      console.log('KONEKSI SUPABASE BERHASIL!', data)
    }
  })