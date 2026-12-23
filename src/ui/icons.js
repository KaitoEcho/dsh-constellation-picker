/**
 * Minimal crisp inline SVG icon primitives (14–16px stroke icons).
 * Takes React's `createElement` (`h`) so this module stays React-import-free.
 */

function svg(h, size, children, extra = {}) {
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...extra,
    },
    children,
  );
}

export function renderIcon(h, name, size = 14) {
  switch (name) {
    case "search":
      return svg(h, size, [
        h("circle", { key: "c", cx: 7, cy: 7, r: 4.5 }),
        h("path", { key: "p", d: "M10.5 10.5L14 14" }),
      ]);
    case "x":
      return svg(h, size, h("path", { d: "M4 4l8 8M12 4l-8 8" }));
    case "chevronDown":
      return svg(h, size, h("path", { d: "M4 6l4 4 4-4" }));
    case "chevronRight":
      return svg(h, size, h("path", { d: "M6 4l4 4-4 4" }));
    case "arrowLeft":
      return svg(h, size, h("path", { d: "M10.5 3.5L6 8l4.5 4.5" }));
    case "check":
      return svg(h, size, h("path", { d: "M3.5 8.5l3 3 6-6.5" }));
    case "star":
      return svg(h, size, h("path", { d: "M8 2.2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.3 4.4 13.2l.7-4-2.9-2.8 4-.6L8 2.2z" }));
    case "starFilled":
      return svg(
        h,
        size,
        h("path", {
          d: "M8 2.2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.3 4.4 13.2l.7-4-2.9-2.8 4-.6L8 2.2z",
          fill: "currentColor",
        }),
      );
    case "clock":
      return svg(h, size, [
        h("circle", { key: "c", cx: 8, cy: 8, r: 5.5 }),
        h("path", { key: "p", d: "M8 5v3.2l2.2 1.3" }),
      ]);
    case "grid":
      return svg(h, size, [
        h("rect", { key: "a", x: 2.2, y: 2.2, width: 4.6, height: 4.6, rx: 1 }),
        h("rect", { key: "b", x: 9.2, y: 2.2, width: 4.6, height: 4.6, rx: 1 }),
        h("rect", { key: "c", x: 2.2, y: 9.2, width: 4.6, height: 4.6, rx: 1 }),
        h("rect", { key: "d", x: 9.2, y: 9.2, width: 4.6, height: 4.6, rx: 1 }),
      ]);
    case "list":
      return svg(h, size, h("path", { d: "M2.5 4.2h11M2.5 8h11M2.5 11.8h11" }));
    case "sun":
      return svg(h, size, [
        h("circle", { key: "c", cx: 8, cy: 8, r: 2.8 }),
        h("path", { key: "p", d: "M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M12.4 3.6l-1 1M4.6 11.4l-1 1" }),
      ]);
    case "moon":
      return svg(h, size, h("path", { d: "M12.8 9.8A5.2 5.2 0 016.2 3.2a5.5 5.5 0 106.6 6.6z" }));
    case "autoTheme":
      return svg(h, size, [
        h("circle", { key: "c", cx: 8, cy: 8, r: 5.5 }),
        h("path", { key: "p", d: "M8 2.5v11a5.5 5.5 0 000-11z", fill: "currentColor", stroke: "none" }),
      ]);
    case "alert":
      return svg(h, size, [
        h("path", { key: "p", d: "M8 2.4L14 13H2L8 2.4z" }),
        h("path", { key: "l", d: "M8 6.4v2.8M8 11.2h.01" }),
      ]);
    default:
      return null;
  }
}

export function renderEffortBars(h, bars) {
  const out = [];
  for (let i = 1; i <= 4; i += 1) {
    out.push(h("i", { key: i, className: i <= bars ? "on" : "", style: { height: `${4 + i * 2.5}px` } }));
  }
  return h("span", { className: "pcm-bars", "aria-hidden": "true" }, out);
}
