"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ShieldCheck, Search } from "lucide-react";
import { tools } from "@/config/tools";
import { ToolDefinition } from "@/types";
import { SidebarGroup } from "./sidebar-group";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface MobileSidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function MobileSidebar({ isOpen, setIsOpen }: MobileSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const filteredToolsByCategory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const result: Record<string, ToolDefinition[]> = {};

    for (const tool of tools) {
      if (
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q)
      ) {
        if (!result[tool.category]) {
          result[tool.category] = [];
        }
        result[tool.category].push(tool);
      }
    }
    return result;
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="md:hidden relative z-50">
      <div 
        className="fixed inset-0 bg-[var(--kp-text-primary)]/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-y-0 left-0 w-72 bg-[var(--kp-sidebar-bg)] text-[var(--kp-text-primary)] border-r border-[var(--kp-border)] shadow-xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
        <div className="flex h-[52px] items-center justify-between px-4 border-b border-[var(--kp-border)]">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
            <div className="shrink-0 flex items-center justify-center">
              <Image src="/logo.png" alt="SikatPDF Logo" width={18} height={18} className="rounded-2xs" />
            </div>
            <span className="font-semibold text-xs tracking-tight text-[var(--kp-text-primary)]">
              SikatPDF {tools.length} Tools
            </span>
          </Link>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 -mr-1 text-[var(--kp-text-muted)] hover:text-[var(--kp-text-primary)] hover:bg-[var(--kp-surface)] rounded-md transition-colors"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-2 border-b border-[var(--kp-border-subtle)] bg-[var(--kp-bg-alt)]/50">
          <div className="relative flex items-center">
            <Search size={13} className="absolute left-2.5 text-[var(--kp-text-muted)] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${tools.length} tools...`}
              className="w-full h-8 pl-7 pr-3 text-xs bg-[var(--kp-surface)] text-[var(--kp-text-primary)] border border-[var(--kp-border)] rounded outline-none focus:border-[var(--kp-accent)] placeholder:text-[var(--kp-text-muted)]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-3 space-y-4 scrollbar-thin">
          {Object.entries(filteredToolsByCategory).map(([category, toolsList]) => (
            <SidebarGroup
              key={category}
              title={category}
              tools={toolsList}
              isCollapsed={false}
              onNavigate={() => setIsOpen(false)}
            />
          ))}
        </div>

        <div className="p-3 border-t border-[var(--kp-border-subtle)] bg-[var(--kp-bg-alt)] text-[11px] text-[var(--kp-text-secondary)] flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-medium text-[var(--kp-text-secondary)]">
            <ShieldCheck size={13} className="text-emerald-600" />
            <span>{tools.length} Tools Available</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-[var(--kp-text-muted)]">v1.0</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
