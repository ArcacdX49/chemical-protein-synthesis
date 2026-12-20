"use client";

import { Button, Dialog, Glass, ScrollArea, SearchField, SegmentedControl, TabBar, Toolbar } from "glisse";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

export const GlassButton = Button;
export const GlassSurface = Glass;
export const GlassScrollArea = ScrollArea;
export const SiteSearchField = SearchField;

function useAttribute(ref: { current: HTMLElement | null }, name: string, fallback: string) {
  const [value, setValue] = useState(fallback);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const sync = () => setValue(element.getAttribute(name) ?? fallback);
    const observer = new MutationObserver(sync);
    observer.observe(element, { attributes: true, attributeFilter: [name] });
    sync();
    return () => observer.disconnect();
  }, [ref, name, fallback]);
  return value;
}

type NavigationItem = { value: string; label: string; href: string };

export function SiteNavigation({ items, label }: { items: NavigationItem[]; label: string }) {
  const nav = useRef<HTMLElement>(null);
  const current = useAttribute(nav, "data-chapter", "");
  function goTo(value: string) {
    if (value !== current) nav.current?.dispatchEvent(new CustomEvent("site:chapter-select", { bubbles: true, detail: value }));
  }
  return (
    <nav id="site-nav" className="top-nav" ref={nav} aria-label={label}>
      <TabBar className="site-chapters" aria-label={label} items={items} value={current || null} onValueChange={goTo} />
      <Toolbar className="site-mobile-chapters" aria-label={label} items={[items]} />
    </nav>
  );
}

export function SiteSegments({ id, label, initial, items }: {
  id: string; label: string; initial: string; items: { value: string; label: ReactNode }[];
}) {
  const control = useRef<HTMLDivElement>(null);
  const value = useAttribute(control, "data-selection", initial);
  return (
    <SegmentedControl ref={control} id={id} className="site-segments" aria-label={label} size="lg" items={items}
      value={value} onValueChange={next => control.current?.dispatchEvent(new CustomEvent("site:segment-select", { detail: next }))} />
  );
}

export function SubmitQuestion(props: ComponentProps<typeof Button>) {
  const button = useRef<HTMLButtonElement>(null);
  const loading = useAttribute(button, "data-busy", "false") === "true";
  return <Button {...props} ref={button} loading={loading} />;
}

type Action = {
  label: string;
  eyebrow?: string;
  summary?: string;
  featured?: boolean;
  destructive?: boolean;
  icon?: "bookmark";
  onSelect: () => void;
};

type ActionMount = HTMLDivElement & { glassActions?: Action[] };

export function GeneratedGlassActions() {
  const [mounts, setMounts] = useState<ActionMount[]>([]);
  useEffect(() => {
    function mount(event: Event) {
      const target = event.target as ActionMount;
      if (!target.glassActions) return;
      setMounts(current => [...current.filter(host => host.isConnected && host !== target), target]);
    }
    document.addEventListener("site:glass-actions", mount);
    const observer = new MutationObserver(() => {
      setMounts(current => current.every(host => host.isConnected) ? current : current.filter(host => host.isConnected));
    });
    for (const id of ["search-results", "qa-messages", "qa-history-list"]) {
      const container = document.getElementById(id);
      if (container) observer.observe(container, { childList: true, subtree: true });
    }
    return () => {
      document.removeEventListener("site:glass-actions", mount);
      observer.disconnect();
    };
  }, []);
  return mounts.map(mount => createPortal(mount.glassActions?.map((action, index) => (
    <Button key={index} type="button" size={action.eyebrow ? "lg" : "sm"} destructive={action.destructive}
      className={action.featured ? "is-selected" : undefined} onClick={action.onSelect}
      icon={action.icon ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><use href="./icons.svg#bookmark" /></svg> : undefined}>
      {action.eyebrow ? <span className="search-result-copy"><small>{action.eyebrow}</small><strong>{action.label}</strong><span>{action.summary}</span></span> : action.label}
    </Button>
  )), mount, mount.dataset.glassActions));
}

export function ClearHistoryDialog() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const request = () => setOpen(true);
    document.addEventListener("site:confirm-clear-history", request);
    return () => document.removeEventListener("site:confirm-clear-history", request);
  }, []);

  function clear() {
    setOpen(false);
    document.dispatchEvent(new Event("site:clear-history"));
  }

  return <Dialog id="qa-clear-dialog" open={open} onOpenChange={setOpen} title="清空你保存的全部问答记录？" actions={<>
    <Button onClick={() => setOpen(false)}>取消</Button>
    <Button destructive onClick={clear}>清空记录</Button>
  </>} />;
}
