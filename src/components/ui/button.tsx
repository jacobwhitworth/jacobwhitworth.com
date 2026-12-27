import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-sm border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-foreground",
        outline:
          "border-primary bg-transparent text-primary hover:border-foreground hover:bg-secondary hover:text-foreground",
        ghost: "text-foreground hover:bg-secondary hover:text-primary",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 gap-2.5 px-6 sm:h-11.5 sm:px-5.5",
        nav: "h-11 gap-2 px-2",
        link: "h-11 gap-2 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

interface ButtonLinkProps extends VariantProps<typeof buttonVariants> {
  href: string;
  label: string;
  external?: boolean;
  icon?: "arrow-right" | "arrow-left";
  className?: string;
}

function ButtonLink({
  href,
  label,
  external,
  icon,
  variant = "default",
  size = "default",
  className,
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if (external) {
    return <ExternalLink href={href} label={label} className={classes} />;
  }

  return (
    <a data-slot="button" href={href} className={classes}>
      {icon === "arrow-left" && (
        <ArrowLeft className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
      )}
      <span>{label}</span>
      {icon === "arrow-right" && (
        <ArrowRight
          className="size-3.5 transition-transform motion-safe:group-hover/button:translate-x-0.5"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      )}
    </a>
  );
}

export { Button, ButtonLink, buttonVariants };
