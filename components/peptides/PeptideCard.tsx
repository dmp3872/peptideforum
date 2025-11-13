'use client'

import Link from "next/link"
import { Beaker, AlertCircle, Info } from "lucide-react"

interface PeptideCardProps {
  peptide: {
    id: string
    name: string
    description: string
    benefits?: string[]
    sideEffects?: string[]
    dosageMin?: number | null
    dosageMax?: number | null
    dosageUnit?: string | null
    halfLife?: string | null
  }
}

export function PeptideCard({ peptide }: PeptideCardProps) {
  return (
    <Link href={`/peptides/${peptide.id}`}>
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-md transition-shadow p-6">
        {/* Header */}
        <div className="flex items-start space-x-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Beaker className="h-6 w-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{peptide.name}</h3>
            {peptide.halfLife && (
              <p className="text-sm text-gray-500">Half-life: {peptide.halfLife}</p>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 mb-4 line-clamp-3">{peptide.description}</p>

        {/* Dosage Info */}
        {peptide.dosageMin && peptide.dosageMax && (
          <div className="bg-blue-50 rounded-lg p-3 mb-4">
            <div className="flex items-center space-x-2 mb-1">
              <Info className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-900">Typical Dosage</span>
            </div>
            <p className="text-sm text-blue-800">
              {peptide.dosageMin} - {peptide.dosageMax} {peptide.dosageUnit || 'mg'}
            </p>
          </div>
        )}

        {/* Benefits */}
        {peptide.benefits && peptide.benefits.length > 0 && (
          <div className="mb-3">
            <p className="text-sm font-semibold text-gray-700 mb-1">Benefits:</p>
            <div className="flex flex-wrap gap-1">
              {peptide.benefits.slice(0, 3).map((benefit, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs"
                >
                  {benefit}
                </span>
              ))}
              {peptide.benefits.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                  +{peptide.benefits.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Side Effects */}
        {peptide.sideEffects && peptide.sideEffects.length > 0 && (
          <div className="border-t border-gray-200 pt-3">
            <div className="flex items-center space-x-1 mb-1">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <p className="text-sm font-semibold text-gray-700">Potential Side Effects:</p>
            </div>
            <div className="flex flex-wrap gap-1">
              {peptide.sideEffects.slice(0, 2).map((effect, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs"
                >
                  {effect}
                </span>
              ))}
              {peptide.sideEffects.length > 2 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                  +{peptide.sideEffects.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </Link>
  )
}
