/**
 * Composer trigger chip — shows active model, vendor dot, effort label, and
 * animated chevron.
 */
import { VENDORS } from "../../core/vendor.js";
import { effortLabel } from "../../core/reasoning.js";
import { renderIcon } from "../icons.js";

export function renderTriggerChip(h, props) {
  const { triggerRef, open, onToggle, currentCard, activeRoute, currentEffort, locale, msg } = props;
  const vendor = currentCard ? currentCard.vendor : VENDORS.default;
  const label = currentCard ? currentCard.name : msg.selectModel;
  const effort = currentCard ? effortLabel({ reasoning: activeRoute?.reasoning }, currentEffort, locale) : "";

  return h(
    "button",
    {
      ref: triggerRef,
      type: "button",
      className: "pcm-trigger",
      "data-pcm-trigger": "1",
      onClick: onToggle,
      title: msg.pickerTitle,
      "aria-haspopup": "dialog",
      "aria-expanded": open,
    },
    h("span", { className: "pcm-dot", style: { background: vendor.color } }),
    h("span", { className: "nm" }, label),
    currentCard ? h("span", { className: "effort" }, `· ${effort}`) : null,
    h("span", { className: "caret" }, renderIcon(h, "chevronDown", 12)),
  );
}
