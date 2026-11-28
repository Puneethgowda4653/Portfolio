import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/content';

export function BlogSection() {
  if (BLOG_POSTS.length === 0) {
    return null;
  }

  return (
    <section
      id="blog"
      className="border-t border-[#dadad3] bg-[#fbfbf9] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#14161a]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <h2 className="font-pin-display mb-8 text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#000000] dark:text-[#ffffff]">
          Write-ups
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="pin-focus group rounded-[16px] bg-[#ffffff] p-5 transition-transform hover:-translate-y-0.5 dark:bg-[#1a1c20]"
            >
              <div className="text-[12px] font-medium text-[#62625b] dark:text-[#9ca3af]">
                {post.date} · {post.readTime}
              </div>
              <h3 className="mt-2 flex items-center justify-between gap-2 text-[18px] font-semibold text-[#000000] group-hover:text-[#e60023] dark:text-[#ffffff]">
                <span>{post.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </h3>
              <p className="mt-2 text-[14px] text-[#33332e] dark:text-[#d1d5db]">{post.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
