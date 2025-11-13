import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET all protocols
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const limit = parseInt(searchParams.get('limit') || '50')
    const skip = parseInt(searchParams.get('skip') || '0')

    const where = userId ? { authorId: userId } : {}

    const protocols = await prisma.protocol.findMany({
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
        _count: {
          select: {
            savedBy: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: limit,
      skip: skip,
    })

    return NextResponse.json(protocols)
  } catch (error) {
    console.error('GET_PROTOCOLS_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

// CREATE a new protocol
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
    const { title, description, content, duration, difficulty, peptides } = body

    if (!title || !description || !content) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const protocol = await prisma.protocol.create({
      data: {
        title,
        description,
        content,
        duration,
        difficulty,
        authorId: user.id,
        peptides: {
          create: peptides?.map((p: any) => ({
            peptideId: p.peptideId,
            dosage: p.dosage,
            frequency: p.frequency,
            timing: p.timing,
            notes: p.notes,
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
        }
      }
    })

    return NextResponse.json(protocol)
  } catch (error) {
    console.error('CREATE_PROTOCOL_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
