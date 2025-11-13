import { PostCard } from "@/components/posts/PostCard"
import Link from "next/link"
import { TrendingUp, FileText, Beaker } from "lucide-react"

async function getPosts() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/posts`, {
      cache: 'no-store',
    })
    if (!res.ok) return []
    return res.json()
  } catch (error) {
    return []
  }
}

export default async function Home() {
  const posts = await getPosts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to PeptideForum</h1>
            <p className="text-gray-600">
              Your community for peptide research, protocols, and knowledge sharing.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center border border-gray-200">
              <Beaker className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-4">Be the first to share your knowledge!</p>
              <Link
                href="/posts/new"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create First Post
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post: any) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Links */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h2>
            <div className="space-y-3">
              <Link
                href="/protocols"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FileText className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Browse Protocols</p>
                  <p className="text-sm text-gray-600">Community-shared protocols</p>
                </div>
              </Link>
              <Link
                href="/peptides"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Beaker className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-semibold text-gray-900">Peptide Database</p>
                  <p className="text-sm text-gray-600">Complete peptide information</p>
                </div>
              </Link>
              <Link
                href="/calculator"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <TrendingUp className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">Dosage Calculator</p>
                  <p className="text-sm text-gray-600">Calculate your dosages</p>
                </div>
              </Link>
            </div>
          </div>

          {/* About */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow p-6 text-white">
            <h2 className="text-lg font-bold mb-2">About PeptideForum</h2>
            <p className="text-sm text-blue-100">
              A comprehensive platform for peptide enthusiasts to share knowledge, protocols, and experiences.
              Connect with the community and learn everything about peptides.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
