import { db } from '@/lib/db'

export async function GET(request: Request) {
  // Get client IP from headers
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
  const userAgent = request.headers.get('user-agent') || 'unknown'

  // Create new visit record
  await db.visit.create({
    data: { ip, userAgent }
  })

  // Get total count
  const count = await db.visit.count()

  return Response.json({ count })
}
