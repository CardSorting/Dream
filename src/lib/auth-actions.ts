'use server'

import { createServerSupabaseClient } from './supabase'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function signInAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Email and password are required' }
  }

  try {
    const supabase = await createServerSupabaseClient()
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return { error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/')
  } catch {
    return { error: 'An unexpected error occurred' }
  }
}

export async function signUpAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string

  if (!email || !password) {
    return { error: 'Email and password are required' }
  }

  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters long' }
  }

  try {
    const supabase = await createServerSupabaseClient()
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (error) {
      return { error: error.message }
    }

    revalidatePath('/', 'layout')
    return { success: true, message: 'Check your email for a confirmation link' }
  } catch {
    return { error: 'An unexpected error occurred' }
  }
}

export async function signOutAction() {
  try {
    const supabase = await createServerSupabaseClient()
    
    const { error } = await supabase.auth.signOut()

    if (error) {
      return { error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/auth/login')
  } catch {
    return { error: 'An unexpected error occurred' }
  }
}

export async function resetPasswordAction(formData: FormData) {
  const email = formData.get('email') as string

  if (!email) {
    return { error: 'Email is required' }
  }

  try {
    const supabase = await createServerSupabaseClient()
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/reset-password`,
    })

    if (error) {
      return { error: error.message }
    }

    return { success: true, message: 'Password reset email sent' }
  } catch {
    return { error: 'An unexpected error occurred' }
  }
}
