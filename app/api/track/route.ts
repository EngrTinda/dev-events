import { PostHog } from 'posthog-node'

export async function POST() {
  const posthog = new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  })

  posthog.capture({
    distinctId: 'user_123',
    event: 'api_event_triggered',
  })

  await posthog.shutdown()

  return new Response('ok')
}
