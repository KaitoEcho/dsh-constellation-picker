/** Pure geometry for the seat + panel, so the coordinate maths is testable. */

/**
 * Seat box in the coordinate space that actually applies.
 * @param {{ left: number, top: number, width: number, height: number }} rect viewport rect
 * @param {{ transformed?: boolean, scrollX?: number, scrollY?: number }} ctx
 */
export function seatBox(rect, ctx = {}) {
  const transformed = ctx.transformed === true;
  const origin = ctx.origin || { x: 0, y: 0 };
  const scroll = ctx.scroll || (transformed ? { x: ctx.scrollX || 0, y: ctx.scrollY || 0 } : { x: 0, y: 0 });
  return {
    position: transformed ? "absolute" : "fixed",
    left: rect.left - origin.x + scroll.x,
    top: rect.top - origin.y + scroll.y,
    width: rect.width,
    height: rect.height,
  };
}

/**
 * Panel box: centred on the seat, clamped into the viewport, 12px above it.
 * @param {object} input
 */
export function panelBox(input) {
  const {
    rect,
    panelWidth,
    panelHeight = 420,
    viewportWidth,
    viewportHeight,
    gap = 12,
    margin = 14,
  } = input;
  const transformed = input.transformed === true;
  const origin = input.origin || { x: 0, y: 0 };
  const scroll = input.scroll || (transformed ? { x: input.scrollX || 0, y: input.scrollY || 0 } : { x: 0, y: 0 });
  const center = rect.left + rect.width / 2;
  const maxLeft = Math.max(margin, viewportWidth - panelWidth - margin);
  const left = Math.max(margin, Math.min(Math.round(center - panelWidth / 2), maxLeft));
  const bottomGap = Math.round(viewportHeight - rect.top + gap);
  const maxHeight = Math.max(320, viewportHeight - bottomGap - 16);
  if (transformed) {
    return {
      position: "absolute",
      left: left - origin.x + scroll.x,
      top: rect.top - origin.y + scroll.y - gap - panelHeight,
      bottom: null,
      maxHeight,
    };
  }
  return { position: "fixed", left, bottom: bottomGap, top: null, maxHeight };
}

/**
 * Origin of the containing block for an `absolute` child when <body> itself is
 * positioned: that is the body's **padding box**, i.e. its border-box rect
 * shifted by the border widths (clientLeft / clientTop). Padding does not move
 * the origin; the scroll offset is already baked into the rect.
 */
export function positionedBodyOrigin(bodyRect, bodyClient = { left: 0, top: 0 }) {
  return {
    origin: { x: bodyRect.left + (bodyClient.left || 0), y: bodyRect.top + (bodyClient.top || 0) },
    scroll: { x: 0, y: 0 },
  };
}

/**
 * Floating detail bubble geometry: anchored outside the panel's left/right edge
 * and pinned by `bottom` flush with the panel's bottom edge so variable-height
 * route lists can never push options off the bottom of the viewport.
 */
export function bubbleBox(input) {
  const {
    panelRect,
    rect,
    viewportWidth,
    viewportHeight,
    menuWidth = 276,
    gap = 10,
    margin = 12,
    maxBubbleHeight = 440,
  } = input;
  const anchor = panelRect || rect;
  const spaceRight = viewportWidth - anchor.right - margin;
  const spaceLeft = anchor.left - margin;
  const toRight = spaceRight >= menuWidth + gap || spaceRight >= spaceLeft;
  const rawLeft = toRight ? anchor.right + gap : anchor.left - menuWidth - gap;
  const left = Math.max(margin, Math.min(Math.round(rawLeft), viewportWidth - menuWidth - margin));

  const capHeight = Math.max(180, Math.min(maxBubbleHeight, viewportHeight - margin * 2));
  const anchorBottom = panelRect
    ? Math.max(margin, Math.round(viewportHeight - panelRect.bottom))
    : Math.max(margin, Math.round(viewportHeight - rect.bottom));
  const bottom = Math.min(anchorBottom, Math.max(margin, viewportHeight - capHeight - margin));
  const maxHeight = Math.max(180, Math.min(capHeight, viewportHeight - bottom - margin));

  return {
    left,
    bottom,
    maxHeight,
    origin: toRight ? "left bottom" : "right bottom",
  };
}
