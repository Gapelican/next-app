'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'

export function LogoutButton() {
  const router = useRouter()
  const [isPending, setIsPending] = useState(false)

  async function onSignOut() {
    setIsPending(true)
    await authClient.signOut()
    setIsPending(false)
    router.push('/login')
    router.refresh()
  }

  return (
    <Button type="button" variant="outline" onClick={onSignOut} disabled={isPending}>
      {isPending ? 'Saindo...' : 'Sair'}
    </Button>
  )
}
