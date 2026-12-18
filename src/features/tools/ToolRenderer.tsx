"use client";

import {
  Component,
  createElement,
  Suspense,
  use,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from "react";
import { Loader2 } from "lucide-react";

import { getToolLoader } from "./registry";
import { useLanguage } from "@/i18n/language-provider";
import type { Dictionary } from "@/i18n/config";

/**
 * Mounts a tool's UI on the client only. Tools use browser APIs (canvas,
 * File, workers) at module scope, so they are never rendered on the server;
 * the tool page's SEO content stays server-rendered around this.
 */

// One load per tool per page session; `use()` suspends on it.
const loads = new Map<string, Promise<{ default: ComponentType }>>();

function loadTool(id: string): Promise<{ default: ComponentType }> {
  let p = loads.get(id);
  if (!p) {
    p = getToolLoader(id)!();
    loads.set(id, p);
  }
  return p;
}

type ToolProps = Record<string, string | number | boolean>;

function LoadedTool({ id, props }: { id: string; props?: ToolProps }) {
  const mod = use(loadTool(id));
  return createElement(mod.default as ComponentType<ToolProps>, props);
}

const noopSubscribe = () => () => {};

/** False during server render and hydration, true once running in the browser. */
function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

function Loading({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center py-16 text-slate-400">
      <Loader2 className="w-5 h-5 animate-spin" aria-label={label} />
    </div>
  );
}

type ToolRendererMessages = Dictionary["common"]["toolRenderer"];

class ToolErrorBoundary extends Component<{ children: ReactNode; messages: ToolRendererMessages }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-700 space-y-2">
          <p className="font-semibold">{this.props.messages.failed}</p>
          <p className="text-xs">{this.state.error.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="text-xs font-semibold underline"
          >
            {this.props.messages.reload}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function ToolRenderer({ toolId, toolProps }: { toolId: string; toolProps?: ToolProps }) {
  const isClient = useIsClient();
  const { dictionary } = useLanguage();
  const messages = dictionary.common.toolRenderer;

  if (!getToolLoader(toolId)) {
    return (
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-md text-center">
        <p className="text-sm font-medium text-slate-700">{messages.unavailable}</p>
      </div>
    );
  }
  if (!isClient) return <Loading label={messages.loading} />;
  return (
    <ToolErrorBoundary messages={messages}>
      <Suspense fallback={<Loading label={messages.loading} />}>
        <LoadedTool id={toolId} props={toolProps} />
      </Suspense>
    </ToolErrorBoundary>
  );
}
