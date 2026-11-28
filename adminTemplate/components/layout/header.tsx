"use client";

import { useAppDispatch, useAppSelector } from "@dropx/store/hooks";
import { setCollapsed, setSidebarOpen, toggleCollapse } from "@dropx/store/slices/sidebar-slice";
import { cn } from "@dropx/lib/utils";
import { navigation } from "@dropx/config/navigation";
import { websiteNavigation } from "@dropx/config/website-navigation";
import Link from "@dropx/components/layout/template-link";
import { useAdminTheme } from "@dropx/components/providers";
import {
  ArrowUpRight,
  Mail,
  Maximize2,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
} from "lucide-react";
import { UserMenu } from "./user-menu";
import { useEffect, useRef, useState, type ReactNode } from "react";

const exampleLinks = navigation.flatMap(group => group.items.flatMap(item => item.children ?? [item]));

export function Header({ account }: {account?: {name: string; signOut: ReactNode}}) {
  const dispatch = useAppDispatch();
  const { isCollapsed, isOpen } = useAppSelector((state) => state.sidebar);
  const { toggleTheme } = useAdminTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const available = account ? [...websiteNavigation.items, ...exampleLinks] : exampleLinks;
  const term = query.trim().toLowerCase();
  const results = available.filter(item => !item.disabled && item.title.toLowerCase().includes(term)).slice(0, 8);

  useEffect(() => { if (searchOpen) input.current?.focus(); }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const actionButton =
    "flex h-9 w-9 items-center justify-center rounded-lg border border-border/80 bg-background text-muted-foreground shadow-card transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary";

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-card/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/85 lg:px-5">
      <div className="flex h-[68px] items-center gap-3">
        <button
          id="dropx-sidebar-toggle"
          onClick={() => { dispatch(setCollapsed(false)); dispatch(setSidebarOpen(true)); }}
          className={cn(actionButton, "lg:hidden")}
          aria-label="Open sidebar"
          aria-controls="dropx-admin-sidebar"
          aria-expanded={isOpen}
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          onClick={() => dispatch(toggleCollapse())}
          className={cn(actionButton, "hidden lg:flex")}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>

        {/* Search */}
        <div className="relative min-w-0 flex-1"
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setSearchOpen(false); }}
          onKeyDown={event => {
            if (event.key === "Escape" && searchOpen) {
              setSearchOpen(false);
              requestAnimationFrame(() => searchButton.current?.focus());
            }
          }}>
          {searchOpen ? (
            <>
            <div className="flex h-10 max-w-xl items-center gap-2 rounded-xl border border-primary/30 bg-background px-3 shadow-card ring-4 ring-primary/10">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search admin pages"
                aria-label="Search admin pages"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                ref={input}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div className="absolute top-full z-40 mt-2 w-full min-w-40 max-w-xl rounded-xl border border-border bg-card p-2 shadow-dropdown">
              {results.length ? results.map(result => (
                <Link key={result.href} href={result.href} onClick={() => { setSearchOpen(false); setQuery(""); }}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">
                  {result.title}
                </Link>
              )) : <p className="px-3 py-2 text-sm text-muted-foreground">No matching pages.</p>}
            </div>
            </>
          ) : (
            <button
              ref={searchButton}
              onClick={() => setSearchOpen(true)}
              aria-label="Search admin pages"
              className="flex h-10 w-full max-w-xl items-center gap-2 rounded-xl border border-border/80 bg-background px-3 text-sm text-muted-foreground shadow-card transition-colors hover:border-primary/30 hover:text-foreground"
            >
              <Search className="h-4 w-4" />
              <span className="hidden flex-1 text-left sm:inline">
                Search admin pages
              </span>
              <kbd className="ml-auto hidden rounded-md border border-border bg-muted px-1.5 py-0.5 text-2xs font-semibold sm:inline">
                Ctrl K
              </kbd>
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (!document.fullscreenElement) document.documentElement.requestFullscreen();
              else document.exitFullscreen();
            }}
            className={cn(actionButton, "hidden md:flex")}
            aria-label="Toggle fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          {/* Both icons render on the server; CSS picks one so markup matches on hydration */}
          <button
            onClick={toggleTheme}
            className={actionButton}
            aria-label="Toggle theme"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="h-4 w-4 dark:hidden" />
          </button>

          {account && <>
            <Link href="/admin/inquiries" className={cn(actionButton, "hidden sm:flex")} aria-label="View inquiries">
              <Mail className="h-4 w-4" />
            </Link>
            <a href="/" className={cn(actionButton, "hidden sm:flex")} aria-label="View public site"><ArrowUpRight className="h-4 w-4" /></a>
          </>}

          <UserMenu account={account} />
        </div>
      </div>
    </header>
  );
}
