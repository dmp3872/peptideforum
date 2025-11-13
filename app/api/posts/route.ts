import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET all posts (feed)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const limit = parseInt(searchParams.get('limit') || '50')
    const skip = parseInt(searchParams.get('skip') || '0')

    const where = userId ? { authorId: userId } : {}

    const posts = await prisma.post.findMany({
      where: {
        ...where,
        published: true,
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
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                username: true,
                image: true,
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        },
        likes: true,
        _count: {
          select: {
            comments: true,
            likes: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: limit,
      skip: skip,
    })

    return NextResponse.json(posts)
  } catch (error) {
    console.error('GET_POSTS_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

// CREATE a new post
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email
      }
    })

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await request.json()
    const { title, content, image, peptideIds } = body

    if (!title || !content) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        image,
        authorId: user.id,
        peptides: {
          create: peptideIds?.map((peptideId: string) => ({
            peptideId,
          })) || []
        }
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
        },
        _count: {
          select: {
            comments: true,
            likes: true,
          }
        }
      }
    })

    return NextResponse.json(post)
  } catch (error) {
    console.error('CREATE_POST_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
