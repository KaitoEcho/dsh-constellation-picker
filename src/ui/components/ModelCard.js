/**
 * Model item renderer — clean flat tiles (default 2-column Bento grid)
 * and matrix cards. Avoids nested bordered boxes: vendor identity is carried
 * by a single 6px dot, and capability metadata renders as quiet typography.
 */
import { renderIcon, renderEffortBars } from "../icons.js";

function metaParts(card, activeRoute, msg) {
  const parts = [];
  const depthCount = activeRoute?.reasoning?.efforts?.length || 0;
  if (card.routes.length > 1) parts.push(msg.routeCount(card.routes.length));
  parts.push(depthCount > 0 ? msg.depthCount(depthCount) : msg.fixedDepth);
  return parts.join(" · ");
}

function pinButton(h, { pinned, onTogglePin, msg }) {
  return h(
    "span",
    {
      role: "button",
      tabIndex: -1,
      className: `pcm-pin-btn${pinned ? " pinned" : ""}`,
      title: pinned ? msg.unpinModel : msg.pinModel,
      "aria-label": pinned ? msg.unpinModel : msg.pinModel,
      onClick: (e) => {
        e.stopPropagation();
        e.preventDefault();
        onTogglePin();
      },
      onMouseDown: (e) => e.stopPropagation(),
    },
    renderIcon(h, pinned ? "starFilled" : "star", 13),
  );
}

export function renderModelCard(h, props) {
  const { card, activeRoute, selected, hot, pinned, cardRef, onHover, onOpen, onTogglePin, msg } = props;
  const rate = activeRoute?.rate || "";

  return h(
    "button",
    {
      key: card.key,
      type: "button",
      ref: cardRef,
      className: `pcm-card${selected ? " sel" : ""}${hot ? " hot" : ""}`,
      onMouseEnter: onHover,
      onClick: onOpen,
    },
    h(
      "div",
      { className: "pcm-card-top" },
      h("span", { className: "dot", style: { background: card.vendor.color } }),
      h("span", { className: "nm" }, card.name),
      selected ? h("span", { className: "active-check" }, renderIcon(h, "check", 13)) : null,
      pinButton(h, { pinned, onTogglePin, msg }),
    ),
    h(
      "span",
      { className: "sub" },
      h("span", { className: "meta-txt" }, metaParts(card, activeRoute, msg)),
      rate ? h("span", { className: "rate-inline" }, rate) : null,
    ),
  );
}

export function renderModelRow(h, props) {
  const { card, activeRoute, selected, hot, pinned, cardRef, onHover, onOpen, onTogglePin, msg } = props;
  const rate = activeRoute?.rate || "";
  const depthCount = activeRoute?.reasoning?.efforts?.length || 0;
  const routeCount = card.routes.length;
  const miniBars = depthCount > 0 ? Math.min(4, Math.max(1, depthCount)) : 0;

  return h(
    "button",
    {
      key: card.key,
      type: "button",
      ref: cardRef,
      className: `pcm-tile${selected ? " sel" : ""}${hot ? " hot" : ""}`,
      onMouseEnter: onHover,
      onClick: onOpen,
    },
    h(
      "div",
      { className: "pcm-tile-head" },
      h("span", { className: "dot", style: { background: card.vendor.color } }),
      h("span", { className: "nm" }, card.name),
      selected ? h("span", { className: "active-check" }, renderIcon(h, "check", 13)) : null,
      pinButton(h, { pinned, onTogglePin, msg }),
    ),
    h(
      "div",
      { className: "pcm-tile-foot" },
      h(
        "span",
        { className: "pcm-tile-meta" },
        routeCount > 1 ? h("span", { className: "meta-route" }, msg.routeCount(routeCount)) : null,
        routeCount > 1 ? h("span", { className: "meta-sep", "aria-hidden": "true" }, "·") : null,
        miniBars > 0
          ? h(
              "span",
              { className: "meta-depth", title: msg.depthCount(depthCount) },
              renderEffortBars(h, miniBars),
              h("span", null, msg.depthCount(depthCount)),
            )
          : h("span", { className: "meta-fixed" }, msg.fixedDepth),
      ),
      h(
        "span",
        { className: "pcm-tile-right" },
        rate ? h("span", { className: "rate-inline" }, rate) : null,
        h("span", { className: "pcm-row-chev", "aria-hidden": "true" }, renderIcon(h, "chevronRight", 12)),
      ),
    ),
  );
}
