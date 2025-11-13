import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET a single post
export async function GET(
  request: Request,
  { params }: { params: { postId: string } }
) {
  try {
    const post = await prisma.post.findUnique({
      where: {
        id: params.postId
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
            bio: true,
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
      }
    })

    if (!post) {
      return new NextResponse("Post not found", { status: 404 })
    }

    return NextResponse.json(post)
  } catch (error) {
    console.error('GET_POST_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

// UPDATE a post
export async function PATCH(
  request: Request,
  { params }: { params: { postId: string } }
) {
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

    const post = await prisma.post.findUnique({
      where: {
        id: params.postId
      }
    })

    if (!post || post.authorId !== user.id) {
      return new NextResponse("Unauthorized", { status: 403 })
    }

    const body = await request.json()
    const { title, content, image } = body

    const updatedPost = await prisma.post.update({
      where: {
        id: params.postId
      },
      data: {
        title,
        content,
        image,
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

    return NextResponse.json(updatedPost)
  } catch (error) {
    console.error('UPDATE_POST_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

// DELETE a post
export async function DELETE(
  request: Request,
  { params }: { params: { postId: string } }
) {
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

    const post = await prisma.post.findUnique({
      where: {
        id: params.postId
      }
    })

    if (!post || post.authorId !== user.id) {
      return new NextResponse("Unauthorized", { status: 403 })
    }

    await prisma.post.delete({
      where: {
        id: params.postId
      }
    })

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('DELETE_POST_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
