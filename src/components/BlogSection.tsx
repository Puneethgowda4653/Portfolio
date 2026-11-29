import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/content';

export function BlogSection() {
  if (BLOG_POSTS.length === 0) {
    return null;
  }

  return (
    <section
      id="blog"
      className="border-t border-white/10 bg-[#212121] px-4 py-16 text-[#f2e3cf] sm:px-8"
    >
      <div className="mx-auto max-w-[1160px]">
        <h2 className="font-serif-display mb-8 text-3xl font-bold tracking-tight text-[#fffbf5]">
          Field Write-ups
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="pin-focus paper-kraft group rounded-xl border border-[#d4c4b0] p-5 text-[#171717] transition-transform hover:-translate-y-0.5"
            >
              <div className="font-mono-tech text-[11px] font-semibold text-[#c24234]">
                {post.date} · {post.readTime}
              </div>
              <h3 className="mt-2 flex items-center justify-between gap-2 font-serif-display text-lg font-bold text-[#171717] group-hover:text-[#e35342]">
                <span>{post.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </h3>
              <p className="mt-2 text-sm text-[#3a3a3a]">{post.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
