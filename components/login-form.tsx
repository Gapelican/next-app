'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { authClient } from '@/lib/auth-client'
import { cn } from '@/lib/utils'

export function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackURL = searchParams.get('callbackURL') ?? '/dashboard'
  const registerHref = `/register?callbackURL=${encodeURIComponent(callbackURL)}`

  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSignIn(formData: FormData) {
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')

    setError(null)
    setIsPending(true)

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
      callbackURL,
    })

    setIsPending(false)

    if (signInError) {
      setError(signInError.message ?? 'Não foi possível entrar com suas credenciais.')
      return
    }

    router.push(callbackURL)
    router.refresh()
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Entrar</CardTitle>
          <CardDescription>Use seu email e senha para acessar sua conta</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={async (formData) => {
              await onSignIn(formData)
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" name="email" type="email" placeholder="m@example.com" required />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input id="password" name="password" type="password" required />
              </Field>
              {error ? (
                <FieldDescription className="text-destructive text-center">
                  {error}
                </FieldDescription>
              ) : null}
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? 'Entrando...' : 'Entrar'}
                </Button>
                <FieldDescription className="text-center">
                  Não tem conta? <Link href={registerHref}>Criar conta</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
