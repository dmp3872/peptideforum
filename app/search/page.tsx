'use client'

import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { PostCard } from "@/components/posts/PostCard"
import { ProtocolCard } from "@/components/protocols/ProtocolCard"
import { PeptideCard } from "@/components/peptides/PeptideCard"
import { Search, Loader2 } from "lucide-react"
import Link from "next/link"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const searchContent = async () => {
      if (!query) {
        setLoading(false)
        return
      }

      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        if (res.ok) {
          const data = await res.json()
          setResults(data)
        }
      } catch (error) {
        console.error('Search error:', error)
      } finally {
        setLoading(false)
      }
    }

    searchContent()
  }, [query])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      </div>
    )
  }

  if (!query) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Search PeptideForum</h2>
          <p className="text-gray-600">Use the search bar above to find posts, protocols, peptides, and users</p>
        </div>
      </div>
    )
  }

  const totalResults = (results?.posts?.length || 0) +
                       (results?.protocols?.length || 0) +
                       (results?.peptides?.length || 0) +
                       (results?.users?.length || 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Search Results</h1>
        <p className="mt-2 text-gray-600">
          Found {totalResults} results for "{query}"
        </p>
      </div>

      {totalResults === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
          <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-600">Try different keywords or browse our content</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Posts */}
          {results?.posts?.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Posts ({results.posts.length})
              </h2>
              <div className="space-y-4">
                {results.posts.map((post: any) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          )}

          {/* Protocols */}
          {results?.protocols?.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Protocols ({results.protocols.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.protocols.map((protocol: any) => (
                  <ProtocolCard key={protocol.id} protocol={protocol} />
                ))}
              </div>
            </div>
          )}

          {/* Peptides */}
          {results?.peptides?.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Peptides ({results.peptides.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.peptides.map((peptide: any) => (
                  <PeptideCard key={peptide.id} peptide={peptide} />
                ))}
              </div>
            </div>
          )}

          {/* Users */}
          {results?.users?.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Users ({results.users.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.users.map((user: any) => (
                  <Link key={user.id} href={`/users/${user.id}`}>
                    <div className="bg-white rounded-lg shadow border border-gray-200 p-4 hover:shadow-md transition-shadow">
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      {user.username && (
                        <p className="text-sm text-gray-600">@{user.username}</p>
                      )}
                      {user.bio && (
                        <p className="text-sm text-gray-700 mt-2 line-clamp-2">{user.bio}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
