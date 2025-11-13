import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET all peptides
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' as const } },
            { description: { contains: search, mode: 'insensitive' as const } },
          ]
        }
      : {}

    const peptides = await prisma.peptide.findMany({
      where,
      orderBy: {
        name: 'asc'
      }
    })

    return NextResponse.json(peptides)
  } catch (error) {
    console.error('GET_PEPTIDES_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

// CREATE a new peptide (admin only in production)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      name,
      description,
      benefits,
      sideEffects,
      dosageMin,
      dosageMax,
      dosageUnit,
      halfLife,
      research
    } = body

    if (!name || !description) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const peptide = await prisma.peptide.create({
      data: {
        name,
        description,
        benefits,
        sideEffects,
        dosageMin,
        dosageMax,
        dosageUnit,
        halfLife,
        research,
      }
    })

    return NextResponse.json(peptide)
  } catch (error) {
    console.error('CREATE_PEPTIDE_ERROR', error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
