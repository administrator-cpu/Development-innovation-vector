import { siteConfig } from '@/lib/siteConfig';
import ArrowIcon from '@/components/ui/ArrowIcon';

const SUBJECT = 'Software for my business';
const BODY = "Hi DIV, I'd like to talk about software for my business — what we run today and what you'd build.";

/** Server Component: a plain mailto link to info@thediv.in, no JS shipped. */
export default function EmailButton({ className = '' }) {
  return (
    <a
      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`}
      className={`group inline-flex items-center gap-3.5 rounded-full bg-lime py-2 pr-2 pl-6 text-[14.5px] font-medium whitespace-nowrap text-ink shadow-[0_18px_44px_-24px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 ${className}`}
    >
      Email us
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45">
        <ArrowIcon />
      </span>
    </a>
  );
}
