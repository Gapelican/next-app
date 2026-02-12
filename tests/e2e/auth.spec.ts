import { expect, test } from '@playwright/test'

test('redirects anonymous users from /dashboard to /login', async ({ page }) => {
  await page.goto('/dashboard')

  await expect(page).toHaveURL(/\/login\?callbackURL=%2Fdashboard/)
  await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible()
})

test('registers a user and reaches /dashboard', async ({ page }) => {
  const id = Date.now()
  const email = `starter-${id}@example.com`

  await page.goto('/register?callbackURL=/dashboard')

  await page.getByLabel('Nome').fill('Starter User')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Senha').fill('password123')
  await page.getByRole('button', { name: 'Criar conta' }).click()

  await expect(page).toHaveURL(/\/dashboard/)
  await expect(page.getByText('Voce esta autenticado')).toBeVisible()
  await expect(page.getByText(email)).toBeVisible()
})
