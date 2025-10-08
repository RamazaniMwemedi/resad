import { NextResponse } from 'next/server'
import { client } from '@/sanity/lib/client'

export async function GET() {
  const query = `*[_type == "teamMember"] | order(order asc) {
    name,
    role,
    "photo": photo{asset->{url}, alt},
    bio,
    email,
    phone,
    social[] {platform, url},
    slug
  }`

  const members = await client.fetch(query)

  return NextResponse.json({ members })
}
