import { PeptideCard } from "@/components/peptides/PeptideCard"
import { Search } from "lucide-react"

async function getPeptides() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/peptides`, {
      cache: 'no-store',
    })
    if (!res.ok) return []
    return res.json()
  } catch (error) {
    return []
  }
}

export default async function PeptidesPage() {
  const peptides = await getPeptides()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Peptide Database</h1>
        <p className="mt-2 text-gray-600">
          Comprehensive information about peptides, dosages, benefits, and research
        </p>
      </div>

      {peptides.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
          <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No peptides in database</h3>
          <p className="text-gray-600">Check back soon as we add more peptide information!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {peptides.map((peptide: any) => (
            <PeptideCard key={peptide.id} peptide={peptide} />
          ))}
        </div>
      )}
    </div>
  )
}
