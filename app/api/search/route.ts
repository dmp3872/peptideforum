import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')

    if (!query) {
      return NextResponse.json({
        posts: [],
        protocols: [],
        peptides: [],
        users: []
      })
    }

    const searchCondition = {
      contains: query,
      mode: 'insensitive' as const
    }

    const [posts, protocols, peptides, users] = await Promise.all([
      prisma.post.findMany({
        where: {
          OR: [
            { title: searchCondition },
            { content: searchCondition }
          ],
          published: true
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              image: true,
            }
          },
          _count: {
            select: {
              comments: true,
              likes: true,
            }
          }
        },
        take: 10
      }),
      prisma.protocol.findMany({
        where: {
          OR: [
            { title: searchCondition },
            { description: searchCondition },
            { content: searchCondition }
          ],
          published: true
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              image: true,
            }
          },
          peptides: {
            include: {
              peptide: true
            }
          }
        },
        take: 10
      }),
      prisma.peptide.findMany({
        where: {
          OR: [
            { name: searchCondition },
            { description: searchCondition }
          ]
        },
        take: 10
      }),
      prisma.user.findMany({
        where: {
          OR: [
            { name: searchCondition },
            { username: searchCondition },
            { bio: searchCondition }
          ]
        },
        select: {
          id: true,
          name: true,
          username: true,
          image: true,
          bio: true,
        },
        take: 10
      })
    ])

    return NextResponse.json({
      posts,
      protocols,
      peptides,
      users
    })
  } catch (error) {
    console.error('SEARCH_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
