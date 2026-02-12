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

export function RegisterForm({ className, ...props }: React.ComponentProps<'div'>) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackURL = searchParams.get('callbackURL') ?? '/dashboard'
  const loginHref = `/login?callbackURL=${encodeURIComponent(callbackURL)}`

  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSignUp(formData: FormData) {
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')

    setError(null)
    setIsPending(true)

    const { error: signUpError } = await authClient.signUp.email({
      name,
      email,
      password,
      callbackURL,
    })

    setIsPending(false)

    if (signUpError) {
      setError(signUpError.message ?? 'Não foi possível criar sua conta.')
      return
    }

    router.push(callbackURL)
    router.refresh()
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Criar conta</CardTitle>
          <CardDescription>Preencha os dados para criar seu usuário</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={async (formData) => {
              await onSignUp(formData)
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Nome</FieldLabel>
                <Input id="name" name="name" type="text" placeholder="Seu nome" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" name="email" type="email" placeholder="m@example.com" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Senha</FieldLabel>
                <Input id="password" name="password" type="password" minLength={8} required />
              </Field>
              {error ? (
                <FieldDescription className="text-destructive text-center">
                  {error}
                </FieldDescription>
              ) : null}
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? 'Criando conta...' : 'Criar conta'}
                </Button>
                <FieldDescription className="text-center">
                  Já tem conta? <Link href={loginHref}>Entrar</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
