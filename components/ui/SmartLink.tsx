import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { T } from "@/lib/i18n/client";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

/** Vidinės nuorodos per Next.js, išorinės – naujame lange, tel:/mailto:/# – įprastos. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...rest}>
      {children}
      {external && <span className="sr-only"> (<T text="atsidaro naujame lange" />)</span>}
    </a>
  );
}
