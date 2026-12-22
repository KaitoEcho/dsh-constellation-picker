/**
 * Main model picker panel — seamless command search header, compact two-pane
 * split view (provider sidebar + model list) as default, optional Constellation
 * Matrix view, and quiet live bottom status bar.
 */
import { dismissAction } from "../../core/interaction.js";
import { renderIcon } from "../icons.js";
import { renderModelCard, renderModelRow } from "./ModelCard.js";
import { serviceLabel } from "./DetailBubble.js";

const THEME_ICON_NAME = { auto: "autoTheme", clock: "clock", light: "sun", dark: "moon" };

export function renderPickerPanel(h, props) {
  const {
    panelNodeRef,
    searchRef,
    cardRefs,
    dark,
    closing,
    themeMode,
    viewMode,
    effectiveView,
    narrow,
    panelStyle,
    query,
    activeTab,
    groups,
    cards,
    visibleCards,
    visibleKeys,
    pinnedCards,
    recentCards,
    pinSet,
    cursor,
    submenuOpen,
    error,
    warnings,
    previewCard,
    previewRoute,
    totalRoutes,
    msg,
    ownsCurrent,
    activeRouteOf,
    onQueryChange,
    onTabChange,
    onViewChange,
    onCycleTheme,
    onClose,
    onDismissBubble,
    onHover,
    onOpenCard,
    onTogglePin,
  } = props;

  const themeLabels = {
    auto: msg.themeAuto,
    clock: msg.themeClock,
    light: msg.themeLight,
    dark: msg.themeDark,
  };
  const themeTitle = `${msg.themePrefix}: ${themeLabels[themeMode] || msg.themeAuto}`;
  const useSplitSidebar = effectiveView === "list" && !narrow && (groups.length > 1 || pinnedCards.length > 0 || recentCards.length > 0);

  // ── 1. Seamless command search header
  const topbar = h(
    "div",
    { className: "pcm-topbar" },
    h(
      "div",
      { className: "pcm-search-wrap" },
      h("span", { className: "pcm-search-ic" }, renderIcon(h, "search", 14)),
      h("input", {
        ref: searchRef,
        type: "search",
        value: query,
        placeholder: msg.searchPlaceholder,
        "aria-label": msg.searchPlaceholder,
        onChange: (e) => onQueryChange(e.target.value),
      }),
      query
        ? h(
            "button",
            {
              type: "button",
              className: "pcm-search-clear",
              title: msg.clearSearch,
              "aria-label": msg.clearSearch,
              onClick: () => {
                onQueryChange("");
                searchRef.current?.focus();
              },
            },
            renderIcon(h, "x", 12),
          )
        : null,
    ),
    h(
      "div",
      { className: "pcm-actions" },
      h(
        "div",
        { className: "pcm-seg", role: "group", "aria-label": msg.viewList },
        h(
          "button",
          {
            type: "button",
            className: `pcm-seg-btn${viewMode === "list" ? " on" : ""}`,
            title: msg.viewList,
            "aria-label": msg.viewList,
            "aria-pressed": viewMode === "list",
            onClick: () => onViewChange("list"),
          },
          renderIcon(h, "list", 13),
        ),
        h(
          "button",
          {
            type: "button",
            className: `pcm-seg-btn${viewMode === "matrix" ? " on" : ""}`,
            title: msg.viewMatrix,
            "aria-label": msg.viewMatrix,
            "aria-pressed": viewMode === "matrix",
            onClick: () => onViewChange("matrix"),
          },
          renderIcon(h, "grid", 13),
        ),
      ),
      h(
        "button",
        {
          type: "button",
          className: "pcm-icon-btn",
          title: themeTitle,
          "aria-label": themeTitle,
          onClick: onCycleTheme,
        },
        renderIcon(h, THEME_ICON_NAME[themeMode] || "autoTheme", 14),
      ),
      h(
        "button",
        {
          type: "button",
          className: "pcm-icon-btn",
          title: msg.close,
          "aria-label": msg.close,
          onClick: onClose,
        },
        renderIcon(h, "x", 14),
      ),
    ),
  );

  // ── 2. Provider navigation (vertical sidebar in split mode, horizontal rail in matrix/mobile)
  const sidebar = useSplitSidebar
    ? h(
        "div",
        { className: "pcm-sidebar", role: "tablist", "aria-orientation": "vertical", "aria-label": msg.allProviders },
        h(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === "all",
            className: `pcm-side-item${activeTab === "all" ? " on" : ""}`,
            onClick: () => onTabChange("all"),
          },
          h("span", { className: "lb" }, msg.allProviders),
          h("span", { className: "cnt" }, String(cards.length)),
        ),
        pinnedCards.length > 0
          ? h(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === "pinned",
                className: `pcm-side-item${activeTab === "pinned" ? " on" : ""}`,
                onClick: () => onTabChange("pinned"),
              },
              h("span", { className: "star-ic" }, renderIcon(h, "starFilled", 11)),
              h("span", { className: "lb" }, msg.pinnedTab),
              h("span", { className: "cnt" }, String(pinnedCards.length)),
            )
          : null,
        recentCards.length > 0
          ? h(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === "recent",
                className: `pcm-side-item${activeTab === "recent" ? " on" : ""}`,
                onClick: () => onTabChange("recent"),
              },
              renderIcon(h, "clock", 11),
              h("span", { className: "lb" }, msg.recentTab),
              h("span", { className: "cnt" }, String(recentCards.length)),
            )
          : null,
        groups.length > 1 ? h("div", { className: "pcm-side-sep", "aria-hidden": "true" }) : null,
        groups.map((group) =>
          h(
            "button",
            {
              key: group.id,
              type: "button",
              role: "tab",
              "aria-selected": activeTab === group.id,
              className: `pcm-side-item${activeTab === group.id ? " on" : ""}`,
              title: group.name,
              onClick: () => onTabChange(group.id),
            },
            h("i", { className: "dot", style: { background: group.vendor.color } }),
            h("span", { className: "lb" }, group.name),
            h("span", { className: "cnt" }, String(group.cards.length)),
          ),
        ),
      )
    : null;

  const horizontalRail = !useSplitSidebar && (groups.length > 1 || pinnedCards.length > 0 || recentCards.length > 0)
    ? h(
        "div",
        { className: "pcm-rail", role: "tablist", "aria-label": msg.allProviders },
        h(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === "all",
            className: `pcm-tab${activeTab === "all" ? " on" : ""}`,
            onClick: () => onTabChange("all"),
          },
          h("span", null, msg.allProviders),
          h("span", { className: "cnt" }, String(cards.length)),
        ),
        pinnedCards.length > 0
          ? h(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === "pinned",
                className: `pcm-tab${activeTab === "pinned" ? " on" : ""}`,
                onClick: () => onTabChange("pinned"),
              },
              h("span", { className: "star-ic" }, renderIcon(h, "starFilled", 11)),
              h("span", null, msg.pinnedTab),
              h("span", { className: "cnt" }, String(pinnedCards.length)),
            )
          : null,
        recentCards.length > 0
          ? h(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === "recent",
                className: `pcm-tab${activeTab === "recent" ? " on" : ""}`,
                onClick: () => onTabChange("recent"),
              },
              renderIcon(h, "clock", 11),
              h("span", null, msg.recentTab),
              h("span", { className: "cnt" }, String(recentCards.length)),
            )
          : null,
        groups.length > 1 ? h("span", { className: "pcm-rail-sep", "aria-hidden": "true" }) : null,
        groups.map((group) =>
          h(
            "button",
            {
              key: group.id,
              type: "button",
              role: "tab",
              "aria-selected": activeTab === group.id,
              className: `pcm-tab${activeTab === group.id ? " on" : ""}`,
              onClick: () => onTabChange(group.id),
            },
            h("i", { className: "dot", style: { background: group.vendor.color } }),
            h("span", null, group.name),
            h("span", { className: "cnt" }, String(group.cards.length)),
          ),
        ),
      )
    : null;

  // ── 3. Error / warning banners
  const banners =
    error || warnings.length
      ? h(
          "div",
          { className: "pcm-banners" },
          error ? h("div", { className: "pcm-err", role: "alert" }, renderIcon(h, "alert", 13), h("span", null, error)) : null,
          warnings.length
            ? h(
                "div",
                { className: "pcm-warn", role: "status" },
                renderIcon(h, "alert", 13),
                h(
                  "div",
                  null,
                  warnings.map((w) => h("div", { key: w.id || w.text }, w.text)),
                ),
              )
            : null,
        )
      : null;

  // ── 4. Stage content (Compact List or Constellation Matrix)
  const hotCard = cursor >= 0 ? visibleCards[cursor] : null;
  const itemProps = (card) => ({
    card,
    activeRoute: activeRouteOf(card),
    selected: ownsCurrent(card),
    hot: hotCard === card,
    pinned: pinSet.has(card.key),
    cardRef: (node) => {
      if (node) cardRefs.current[card.key] = node;
    },
    onHover: () => onHover(card.key),
    onOpen: () => onOpenCard(card, cardRefs.current[card.key]),
    onTogglePin: () => onTogglePin(card.key),
    msg,
  });

  let stageBody = null;
  if (visibleCards.length === 0) {
    const emptyText =
      activeTab === "pinned" && !query
        ? msg.noPinned
        : cards.length === 0
          ? msg.emptyCatalog
          : msg.emptySearch;
    stageBody = h("div", { className: "pcm-empty" }, emptyText);
  } else if (effectiveView === "list" || activeTab === "pinned" || activeTab === "recent") {
    const sections = [];
    if (activeTab === "pinned" || activeTab === "recent" || query.trim()) {
      sections.push({
        id: "results",
        label: activeTab === "pinned" ? msg.pinnedTab : activeTab === "recent" ? msg.recentTab : null,
        color: null,
        items: visibleCards,
      });
    } else if (activeTab !== "all") {
      // Single provider selected in sidebar: no redundant section header needed
      sections.push({ id: activeTab, label: null, color: null, items: visibleCards });
    } else {
      if (pinnedCards.length) {
        const matchedPins = pinnedCards.filter((c) => visibleKeys.has(c.key));
        if (matchedPins.length) {
          sections.push({ id: "__pinned", label: msg.pinnedTab, color: "var(--pcm-star)", items: matchedPins });
        }
      }
      for (const group of groups) {
        const mine = group.cards.filter((c) => visibleKeys.has(c.key));
        if (mine.length) {
          sections.push({ id: group.id, label: group.name, color: group.vendor.color, items: mine });
        }
      }
    }
    stageBody = h(
      "div",
      { className: "pcm-list", onMouseLeave: () => onHover(null) },
      sections.map((sec) =>
        h(
          "div",
          { key: sec.id, className: "pcm-list-section" },
          sec.label
            ? h(
                "div",
                { className: "pcm-list-head" },
                sec.color ? h("i", { className: "dot", style: { background: sec.color } }) : null,
                h("span", null, sec.label),
                h("span", { className: "cnt" }, String(sec.items.length)),
              )
            : null,
          sec.items.map((card) => renderModelRow(h, itemProps(card))),
        ),
      ),
    );
  } else {
    // Constellation Matrix mode
    const activeGroups = groups
      .filter((g) => activeTab === "all" || activeTab === g.id)
      .map((g) => ({ group: g, mine: g.cards.filter((c) => visibleKeys.has(c.key)) }))
      .filter((entry) => entry.mine.length > 0);

    const cols = Math.max(activeGroups.length, 1);
    stageBody = h(
      "div",
      {
        className: "pcm-matrix",
        onMouseLeave: () => onHover(null),
        style: { gridTemplateColumns: cols === 1 ? "1fr" : `repeat(${cols}, minmax(148px, 1fr))` },
      },
      activeGroups.map(({ group, mine }) =>
        h(
          "div",
          { key: group.id, className: "pcm-col" },
          h(
            "div",
            { className: "pcm-colhead" },
            h("i", { style: { background: group.vendor.color } }),
            h("span", null, group.name),
            h("em", null, String(mine.length)),
          ),
          h(
            "div",
            {
              className: "pcm-cell",
              style:
                cols === 1
                  ? { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(168px, 1fr))", gap: "6px" }
                  : undefined,
            },
            mine.map((card) => renderModelCard(h, itemProps(card))),
          ),
        ),
      ),
    );
  }

  // ── 5. Quiet bottom status bar
  const footer = h(
    "div",
    { className: "pcm-footer" },
    h(
      "div",
      { className: "pcm-inspector" },
      previewCard
        ? [
            h("i", { key: "d", className: "dot", style: { background: previewCard.vendor.color } }),
            h("span", { key: "n", className: "name" }, previewCard.name),
            previewRoute && previewRoute.rate
              ? h("span", { key: "r", className: "rate-pill" }, previewRoute.rate)
              : null,
            h(
              "span",
              { key: "s", className: "routes" },
              previewCard.routes.map((rt) => serviceLabel(rt)).join(" / "),
            ),
          ]
        : h("span", { className: "routes" }, msg.emptyCatalog),
    ),
    h("span", { className: "pcm-count" }, msg.summary(groups.length, cards.length, totalRoutes)),
  );

  return h(
    "div",
    {
      ref: panelNodeRef,
      className: `pcm-panel ${dark ? "dark" : "light"}${themeMode === "auto" ? " is-auto" : ""}${closing ? " is-closing" : ""}`,
      style: panelStyle,
      onMouseDown: (e) => {
        e.stopPropagation();
        if (dismissAction("panel", submenuOpen) === "close-menu") onDismissBubble();
      },
      role: "dialog",
      "aria-label": msg.dialogLabel,
    },
    topbar,
    horizontalRail,
    banners,
    h("div", { className: "pcm-body" }, sidebar, h("div", { className: "pcm-viewport" }, stageBody)),
    footer,
  );
}
