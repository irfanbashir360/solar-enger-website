'use client';

import { useParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { getPostById, getPostsByCategory, BlogPost } from '@/lib/blog';
import { useState, useEffect } from 'react';

export default function BlogPostPage() {
  const params = useParams();
  const locale = useLocale();
  const id = params?.id as string;
  const [post, setPost] = useState<BlogPost | null>(null);
  const t = useTranslations('blog');

  useEffect(() => {
    if (id) {
      const foundPost = getPostById(id);
      setPost(foundPost || null);
    }
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Post not found</h1>
          <Link href={`/${locale}/blog`} className="text-primary hover:text-primary-dark">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const displayTitle = locale === 'ar' ? post.titleAr : post.title;
  const displayContent = locale === 'ar' ? post.contentAr : post.content;

  // Get related posts
  const relatedPosts = getPostsByCategory(post.category)
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Link
          href={`/${locale}/blog`}
          className="text-primary hover:text-primary-dark mb-6 inline-block"
        >
          ← Back to Blog
        </Link>

        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Featured Image */}
          <div className="relative h-96 bg-gray-100">
            <Image
              src={post.image}
              alt={displayTitle}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>

          {/* Article Content */}
          <div className="p-8 md:p-12">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                {post.category}
              </span>
              <time className="text-gray-500 text-sm">
                {new Date(post.date).toLocaleDateString(
                  locale === 'ar' ? 'ar-SA' : 'en-US',
                  {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }
                )}
              </time>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {displayTitle}
            </h1>

            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold">
                  {post.author.split(' ')[0].charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">{post.author}</p>
                <p className="text-sm text-gray-500">Author</p>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {displayContent}
              </p>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('relatedPosts')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => {
                const relatedTitle =
                  locale === 'ar' ? relatedPost.titleAr : relatedPost.title;
                const relatedExcerpt =
                  locale === 'ar' ? relatedPost.excerptAr : relatedPost.excerpt;

                return (
                  <Link
                    key={relatedPost.id}
                    href={`/${locale}/blog/${relatedPost.id}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow block"
                  >
                    <div className="relative h-40 bg-gray-100">
                      <Image
                        src={relatedPost.image}
                        alt={relatedTitle}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                        {relatedTitle}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{relatedExcerpt}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}