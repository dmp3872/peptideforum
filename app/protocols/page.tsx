import { ProtocolCard } from "@/components/protocols/ProtocolCard"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

async function getProtocols() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/protocols`, {
      cache: 'no-store',
    })
    if (!res.ok) return []
    return res.json()
  } catch (error) {
    return []
  }
}

export default async function ProtocolsPage() {
  const protocols = await getProtocols()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Peptide Protocols</h1>
          <p className="mt-2 text-gray-600">
            Browse community-shared peptide protocols and regimens
          </p>
        </div>
        <Link
          href="/protocols/new"
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <PlusCircle className="h-5 w-5" />
          <span>New Protocol</span>
        </Link>
      </div>

      {protocols.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No protocols yet</h3>
          <p className="text-gray-600 mb-4">Share your peptide protocol with the community!</p>
          <Link
            href="/protocols/new"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create First Protocol
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {protocols.map((protocol: any) => (
            <ProtocolCard key={protocol.id} protocol={protocol} />
          ))}
        </div>
      )}
    </div>
  )
}
