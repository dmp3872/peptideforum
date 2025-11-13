'use client'

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { Bookmark, User, Clock, TrendingUp } from "lucide-react"

interface ProtocolCardProps {
  protocol: {
    id: string
    title: string
    description: string
    duration?: string | null
    difficulty?: string | null
    createdAt: Date | string
    author: {
      id: string
      name: string | null
      username: string | null
      image: string | null
    }
    peptides?: Array<{
      peptide: {
        id: string
        name: string
      }
      dosage: string
      frequency: string
    }>
    _count?: {
      savedBy: number
    }
  }
}

export function ProtocolCard({ protocol }: ProtocolCardProps) {
  const getDifficultyColor = (difficulty?: string | null) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-700'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700'
      case 'advanced':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <Link href={`/protocols/${protocol.id}`}>
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-md transition-shadow p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{protocol.title}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <div className="flex items-center space-x-1">
                <User className="h-4 w-4" />
                <span>{protocol.author.name || protocol.author.username || 'Anonymous'}</span>
              </div>
              <span>•</span>
              <span>{formatDistanceToNow(new Date(protocol.createdAt), { addSuffix: true })}</span>
            </div>
          </div>
          <button className="text-gray-600 hover:text-blue-600">
            <Bookmark className="h-5 w-5" />
          </button>
        </div>

        {/* Description */}
        <p className="text-gray-700 mb-4 line-clamp-2">{protocol.description}</p>

        {/* Metadata */}
        <div className="flex flex-wrap gap-2 mb-4">
          {protocol.difficulty && (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(protocol.difficulty)}`}>
              <TrendingUp className="h-3 w-3 inline mr-1" />
              {protocol.difficulty}
            </span>
          )}
          {protocol.duration && (
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              <Clock className="h-3 w-3 inline mr-1" />
              {protocol.duration}
            </span>
          )}
        </div>

        {/* Peptides */}
        {protocol.peptides && protocol.peptides.length > 0 && (
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">Peptides:</p>
            <div className="flex flex-wrap gap-2">
              {protocol.peptides.map((p) => (
                <div
                  key={p.peptide.id}
                  className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                >
                  {p.peptide.name} - {p.dosage} {p.frequency}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Link>
  )
}
