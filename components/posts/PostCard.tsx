'use client'

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { Heart, MessageCircle, Bookmark, User } from "lucide-react"
import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

interface PostCardProps {
  post: {
    id: string
    title: string
    content: string
    image?: string | null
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
    }>
    likes?: Array<{ userId: string }>
    _count?: {
      likes: number
      comments: number
    }
  }
}

export function PostCard({ post }: PostCardProps) {
  const { data: session } = useSession()
  const router = useRouter()
  const [liked, setLiked] = useState(
    post.likes?.some(like => like.userId === session?.user?.id) || false
  )
  const [likeCount, setLikeCount] = useState(post._count?.likes || 0)

  const handleLike = async () => {
    if (!session) {
      router.push('/login')
      return
    }

    try {
      const res = await fetch(`/api/posts/${post.id}/like`, {
        method: 'POST',
      })

      if (res.ok) {
        const data = await res.json()
        setLiked(data.liked)
        setLikeCount(prev => data.liked ? prev + 1 : prev - 1)
      }
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Author Info */}
      <div className="p-4 flex items-center space-x-3">
        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
          {post.author.image ? (
            <img src={post.author.image} alt={post.author.name || ''} className="h-10 w-10 rounded-full" />
          ) : (
            <User className="h-6 w-6 text-gray-500" />
          )}
        </div>
        <div>
          <Link href={`/users/${post.author.id}`} className="font-semibold text-gray-900 hover:underline">
            {post.author.name || post.author.username || 'Anonymous'}
          </Link>
          <p className="text-sm text-gray-500">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>
      </div>

      {/* Post Content */}
      <Link href={`/posts/${post.id}`}>
        <div className="px-4 pb-3">
          <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
          <p className="text-gray-700 line-clamp-3">{post.content}</p>

          {/* Peptides Tags */}
          {post.peptides && post.peptides.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.peptides.map((p) => (
                <span
                  key={p.peptide.id}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {p.peptide.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full max-h-96 object-cover"
          />
        )}
      </Link>

      {/* Actions */}
      <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-1 ${
              liked ? 'text-red-600' : 'text-gray-600'
            } hover:text-red-600`}
          >
            <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
            <span>{likeCount}</span>
          </button>
          <Link
            href={`/posts/${post.id}`}
            className="flex items-center space-x-1 text-gray-600 hover:text-blue-600"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{post._count?.comments || 0}</span>
          </Link>
        </div>
        <button className="text-gray-600 hover:text-blue-600">
          <Bookmark className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
