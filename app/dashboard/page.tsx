import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { LogoutButton } from '@/components/logout-button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { auth } from '@/lib/auth'

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect('/login?callbackURL=/dashboard')
  }

  return (
    <main className="bg-muted/40 flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Voce esta autenticado</CardTitle>
          <CardDescription>Ponto de partida do starter com rota protegida.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Sessao ativa para <strong>{session.user.email}</strong>.
          </p>
          <LogoutButton />
        </CardContent>
      </Card>
    </main>
  )
}
