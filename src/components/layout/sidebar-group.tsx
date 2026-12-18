"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as LucideIcons from "lucide-react";
import { ToolDefinition } from "@/types";
import { cn } from "@/lib/utils";

interface SidebarGroupProps {
  title: string;
  tools: ToolDefinition[];
  isCollapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarGroup({ title, tools, isCollapsed, onNavigate }: SidebarGroupProps) {
  const pathname = usePathname();

  return (
    <div className="px-2.5">
      {!isCollapsed && (
        <div className="mb-2 px-2.5 flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--kp-text-muted)]">
            {title}
          </h3>
          <span className="text-[10px] font-mono text-[var(--kp-text-muted)]">{tools.length}</span>
        </div>
      )}
      <div className="space-y-0.5">
        {tools.map((tool) => {
          const Icon = tool.icon
            ? (LucideIcons[tool.icon as keyof typeof LucideIcons] as React.ElementType)
            : LucideIcons.File;
          const isActive = pathname === tool.href;
          const isPlanned = tool.status === "planned";

          return (
            <Link
              key={tool.id}
              href={tool.href}
              onClick={onNavigate}
              title={isCollapsed ? tool.name : undefined}
              className={cn(
                "group flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors relative",
                isActive
                  ? "bg-[var(--kp-accent-soft)] text-[var(--kp-accent)] border border-[var(--kp-accent-border)] shadow-2xs font-semibold"
                  : "text-[var(--kp-text-secondary)] hover:bg-[var(--kp-surface)] hover:text-[var(--kp-text-primary)]",
                isCollapsed && "justify-center px-0 py-2"
              )}
            >
              {Icon && (
                <Icon
                  size={16}
                  strokeWidth={isActive ? 2 : 1.75}
                  className={cn(
                    "shrink-0 transition-colors",
                    isActive
                      ? "text-[var(--kp-accent)]"
                      : "text-[var(--kp-text-muted)] group-hover:text-[var(--kp-text-primary)]"
                  )}
                />
              )}
              {!isCollapsed && (
                <div className="flex-1 flex items-center justify-between min-w-0">
                  <span className="truncate">{tool.name}</span>
                  {isPlanned && (
                    <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-[var(--kp-bg-alt)] text-[var(--kp-text-muted)] group-hover:bg-[var(--kp-border)] transition-colors shrink-0 ml-1">
                      Soon
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
