import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import { createElement, type CSSProperties, type ReactNode } from "react";
import { GlassButton, GlassSurface, SiteNavigation, SiteSearchField, SiteSegments } from "./site-glass";

type Element = DefaultTreeAdapterTypes.Element;
type Child = DefaultTreeAdapterTypes.ChildNode;

const propertyNames: Record<string, string> = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  autocomplete: "autoComplete",
  fetchpriority: "fetchPriority",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
};
const booleanAttributes = new Set(["hidden", "disabled", "open", "required", "multiple"]);

function isElement(node: DefaultTreeAdapterTypes.Node | null): node is Element {
  return node !== null && "tagName" in node;
}

function textOf(element: Element): string {
  return element.childNodes.map(child => isElement(child) ? textOf(child) : "value" in child ? child.value : "").join("").trim();
}

function propsOf(attributes: Element["attrs"]) {
  return Object.fromEntries(attributes.map(({ name, value }) => [
    propertyNames[name] ?? name,
    name === "style" ? Object.fromEntries(value.split(";").filter(Boolean).map(declaration => {
      const colon = declaration.indexOf(":");
      return [declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim()];
    })) as CSSProperties : booleanAttributes.has(name) ? true : value,
  ]));
}

function renderChildren(children: Child[]): ReactNode[] {
  return children.map((child, key) => {
    if (isElement(child)) return renderElement(child, key);
    return "value" in child ? child.value : null;
  });
}

function renderElement(node: Element, key: number): ReactNode {
  const { tagName: name, attrs } = node;
  const attributes = Object.fromEntries(attrs.map(({ name, value }) => [name, value]));
  const classes = (attributes.class ?? "").split(/\s+/);
  const has = (className: string) => classes.includes(className);
  const children = () => renderChildren(node.childNodes);
  const props = () => propsOf(attrs);

  if (attributes.id === "site-nav") {
    return <SiteNavigation key={key} label={attributes["aria-label"]} items={node.childNodes.filter(isElement).map(link => {
      const href = link.attrs.find(attribute => attribute.name === "href")?.value ?? "#top";
      return { href, value: href.slice(1), label: textOf(link) };
    })} />;
  }
  if (has("stepper")) {
    return <div key={key} className="stepper"><SiteSegments id="mechanism-selection" label={attributes["aria-label"]} initial="donor" items={
      node.childNodes.filter(isElement).map(tab => ({
        value: tab.attrs.find(attribute => attribute.name === "data-step")?.value ?? "",
        label: renderChildren(tab.childNodes),
      }))
    } /></div>;
  }
  if (name === "header" && has("site-header")) {
    return <header key={key} className="site-header"><GlassSurface className="site-header-material" aria-hidden="true" />{children()}</header>;
  }
  if (name === "dialog") {
    return <dialog key={key} {...props()}>
      <GlassSurface className="site-dialog-material" aria-hidden="true" />
      <div className="site-dialog-content">{children()}</div>
    </dialog>;
  }
  if (has("search-field") || attributes.id === "literature-query") {
    const input = name === "input" ? node : node.childNodes.filter(isElement).find(child => child.tagName === "input");
    if (input) {
      const { id, placeholder, autocomplete } = Object.fromEntries(input.attrs.map(attribute => [attribute.name, attribute.value]));
      return <div key={key} className={has("search-field") ? "site-search-field" : "site-library-field"}>
        <SiteSearchField id={id} placeholder={placeholder} autoComplete={autocomplete} clearable={false} size="lg" />
      </div>;
    }
  }
  if (name === "button" && !has("image-button")) {
    return <GlassButton key={key} {...props()} type={attributes.type === "submit" ? "submit" : "button"}
      size={has("term-trigger") ? "sm" : "lg"} className={[attributes.class, "site-button"].filter(Boolean).join(" ")}>{children()}</GlassButton>;
  }
  if (name === "button" && has("image-button")) {
    return <button key={key} {...props()} type="button">{children()}</button>;
  }
  if (has("image-zoom-hint")) {
    return <span key={key} className="image-zoom-hint" aria-hidden="true"><span className="lg-glass site-zoom-material">{children()}</span></span>;
  }
  if (name === "summary") {
    return <summary key={key} {...props()}><GlassSurface className="site-summary-material" interactive>
      {children()}
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 12h8M12 8v8" /></svg>
    </GlassSurface></summary>;
  }
  if (has("term-tooltip")) {
    return <span key={key} {...props()} className="term-tooltip lg-glass site-tooltip-material">{children()}</span>;
  }
  if (name === "a") {
    const parent = node.parentNode;
    const group = isElement(parent) ? parent.attrs.find(attribute => attribute.name === "class")?.value ?? "" : "";
    const grandparent = isElement(parent) && isElement(parent.parentNode) ? parent.parentNode.parentNode : null;
    const card = isElement(grandparent) && grandparent.attrs.some(attribute => attribute.name === "class" && attribute.value.includes("synthesis-map"));
    if (["brand", "button", "literature-link", "scroll-cue"].some(has) || /\b(?:site-footer|timeline-nav)\b/.test(group) || card) {
      return <a key={key} {...props()} data-glass-link="">
        <GlassSurface className="site-link-material" interactive tint={has("button-primary") ? "var(--accent-hover)" : undefined}>{children()}</GlassSurface>
      </a>;
    }
  }
  return createElement(name, { key, ...props() }, ...children());
}

export function renderGlassPage(html: string) {
  return renderChildren(parseFragment(html).childNodes);
}
