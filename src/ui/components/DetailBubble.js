/**
 * Floating detail bubble — route switcher + reasoning effort selector.
 */
import { effortsOf } from "../../core/reasoning.js";
import { bubbleBox } from "../../core/positioning.js";
import { renderIcon, renderEffortBars } from "../icons.js";

/**
 * Name the service a route reaches, from what the host gave us and nothing
 * else: the channel a gateway routes through, else the provider itself.
 */
export function serviceLabel(route) {
  if (!route) return "";
  return route.channel ? `${route.providerName} · ${route.channel}` : route.providerName;
}

export function renderDetailBubble(h, props) {
  const {
    card,
    routeIndex,
    rect,
    panelRect,
    dark,
    isAuto,
    current,
    subCursor,
    locale,
    msg,
    onClose,
    onSwitchRoute,
    onSelectEffort,
  } = props;

  if (!card) return null;
  const routes = card.routes;
  const safeIndex = Math.min(Math.max(routeIndex || 0, 0), Math.max(routes.length - 1, 0));
  const route = routes[safeIndex] || routes[0];
  const efforts = effortsOf({ reasoning: route?.reasoning }, locale);

  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const box = bubbleBox({ panelRect, rect, viewportWidth: vw, viewportHeight: vh, menuWidth: 276 });

  return h(
    "div",
    {
      className: `pcm-menu ${dark ? "dark" : "light"}${isAuto ? " is-auto" : ""}`,
      "data-pcm-menu": "1",
      style: {
        left: `${box.left}px`,
        bottom: `${box.bottom}px`,
        maxHeight: `${box.maxHeight}px`,
        "--pcm-origin": box.origin,
      },
      onMouseDown: (e) => e.stopPropagation(),
      role: "menu",
      "aria-label": `${card.name} ${msg.reasoningHeading}`,
    },
    h(
      "div",
      { className: "pcm-menu-head" },
      h(
        "button",
        {
          className: "pcm-back",
          type: "button",
          title: msg.backToList,
          "aria-label": msg.backToList,
          onClick: onClose,
        },
        renderIcon(h, "arrowLeft", 14),
      ),
      h(
        "div",
        { className: "brand-dot", style: { background: `${card.vendor.color}1f` } },
        h("i", { style: { background: card.vendor.color } }),
      ),
      h(
        "div",
        { style: { minWidth: 0, flex: "1 1 auto" } },
        h("div", { className: "nm" }, card.name),
        h(
          "div",
          { className: "ds" },
          [serviceLabel(route), route?.rate, msg.reasoningHeading].filter(Boolean).join(" · "),
        ),
      ),
    ),
    routes.length > 1
      ? h(
          "div",
          { className: "pcm-routes" },
          h("div", { className: "pcm-routes-label" }, msg.routesHeading),
          routes.map((item, index) =>
            h(
              "button",
              {
                key: `${item.provider}/${item.model}`,
                type: "button",
                className: `pcm-route${index === safeIndex ? " on" : ""}`,
                title: `${item.providerName} · ${item.model}`,
                onClick: () => onSwitchRoute(index, item),
              },
              h("span", null, serviceLabel(item)),
              item.rate ? h("span", { className: "rt-rate" }, item.rate) : null,
            ),
          ),
        )
      : null,
    h(
      "div",
      { className: "pcm-efforts-list" },
      efforts.length > 0
        ? efforts.map((tier, idx) => {
            const on =
              Boolean(current) &&
              route &&
              current.provider === route.provider &&
              current.model === route.model &&
              (current.reasoningEffort === tier.id ||
                (tier.id === undefined && current.reasoningEffort === undefined));
            return h(
              "button",
              {
                key: `${String(tier.id)}-${tier.label}`,
                type: "button",
                role: "menuitemradio",
                "aria-checked": on,
                className: `pcm-opt${on ? " on" : ""}${idx === subCursor ? " hot" : ""}`,
                onClick: () => onSelectEffort(route, tier.id),
              },
              h("span", { className: "lab" }, h("b", null, tier.label), h("span", null, tier.sub)),
              renderEffortBars(h, tier.bars),
            );
          })
        : (() => {
            const on =
              Boolean(current) && route && current.provider === route.provider && current.model === route.model;
            return h(
              "button",
              {
                type: "button",
                role: "menuitemradio",
                "aria-checked": on,
                className: `pcm-opt${on ? " on" : ""}${subCursor === 0 ? " hot" : ""}`,
                onClick: () => onSelectEffort(route, undefined),
              },
              h("span", { className: "lab" }, h("b", null, msg.fixedDepth), h("span", null, serviceLabel(route))),
              on ? renderIcon(h, "check", 14) : null,
            );
          })(),
    ),
  );
}
