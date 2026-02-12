function getRequiredEnv(name: 'DATABASE_URL' | 'BETTER_AUTH_SECRET' | 'BETTER_AUTH_URL'): string {
  const value = process.env[name]

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}. Copy .env.example to .env.`)
  }

  return value
}

export const env = {
  DATABASE_URL: getRequiredEnv('DATABASE_URL'),
  BETTER_AUTH_SECRET: getRequiredEnv('BETTER_AUTH_SECRET'),
  BETTER_AUTH_URL: getRequiredEnv('BETTER_AUTH_URL'),
}
