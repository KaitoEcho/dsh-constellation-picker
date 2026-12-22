/**
 * Model item renderer — supports both Matrix Card and Compact List Row layouts.
 */
import { renderIcon } from "../icons.js";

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
    renderIcon(h, pinned ? "starFilled" : "star", 12),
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
      style: { "--pcm-brand": card.vendor.color },
      onMouseEnter: onHover,
      onClick: onOpen,
    },
    h(
      "div",
      { className: "pcm-card-top" },
      h("span", { className: "nm" }, card.name),
      pinButton(h, { pinned, onTogglePin, msg }),
    ),
    h(
      "span",
      { className: "sub" },
      h("span", null, metaParts(card, activeRoute, msg)),
      rate ? h("span", { className: "rate-inline" }, rate) : null,
    ),
  );
}

export function renderModelRow(h, props) {
  const { card, activeRoute, selected, hot, pinned, cardRef, onHover, onOpen, onTogglePin, msg } = props;
  const rate = activeRoute?.rate || "";

  return h(
    "button",
    {
      key: card.key,
      type: "button",
      ref: cardRef,
      className: `pcm-row${selected ? " sel" : ""}${hot ? " hot" : ""}`,
      onMouseEnter: onHover,
      onClick: onOpen,
    },
    h("span", { className: "dot", style: { background: card.vendor.color } }),
    h("span", { className: "nm" }, card.name),
    h(
      "span",
      { className: "meta" },
      rate ? h("span", { className: "rate-inline" }, rate) : null,
      h("span", null, metaParts(card, activeRoute, msg)),
      selected ? h("span", { className: "active-check" }, renderIcon(h, "check", 13)) : null,
    ),
    pinButton(h, { pinned, onTogglePin, msg }),
  );
}
