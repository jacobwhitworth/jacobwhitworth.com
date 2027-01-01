import { ArrowUpRight } from "lucide-react";

interface ExternalLinkProps {
  href: string;
  label: string;
  className?: string;
  iconClassName?: string;
  onClick?: () => void;
}

export function ExternalLink({
  href,
  label,
  className,
  iconClassName = "size-3.5 shrink-0",
  onClick,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
    >
      <span>{label}</span>
      <ArrowUpRight
        className={iconClassName}
        strokeWidth={1.7}
        aria-hidden="true"
      />
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
