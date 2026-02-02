import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dkfcxdqivmcvsugvanay.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRrZmN4ZHFpdm1jdnN1Z3ZhbmF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NTAzNDQsImV4cCI6MjA3ODAyNjM0NH0.IWXGS4LLxOAJgrWwZyyCECy5CtfhfT99HiwmClxFPxs'
export const supabase = createClient(supabaseUrl, supabaseKey)


const supabaseUrl2 = 'https://ygkhoreqznydvggnibcd.supabase.co'
const supabaseKey2 = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlna2hvcmVxem55ZHZnZ25pYmNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4NTQ1NzIsImV4cCI6MjA3MzQzMDU3Mn0.biTgsEDabep16mZ23MF1r16hDWiMFx8nwjbXg50V-9A'

export const supabase2 = createClient(supabaseUrl2, supabaseKey2)