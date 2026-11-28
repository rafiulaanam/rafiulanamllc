"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

const templateBase = "/admin/template";

export function inWebsiteAdmin(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function templateHref(href: string, pathname: string) {
  if (!inWebsiteAdmin(pathname) || !href.startsWith("/") || href.startsWith("//") || inWebsiteAdmin(href)) return href;
  return href === "/" ? templateBase : templateBase + href;
}

export function templatePathname(pathname: string) {
  return pathname.startsWith(templateBase + "/") ? pathname.slice(templateBase.length) : pathname;
}

export default function TemplateLink({ href, prefetch = false, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const destination = typeof href === "string" ? templateHref(href, pathname) :
    href.pathname ? { ...href, pathname: templateHref(href.pathname, pathname) } : href;
  return <Link {...props} href={destination} prefetch={prefetch} />;
}
