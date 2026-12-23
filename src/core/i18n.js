/**
 * Lightweight bilingual i18n (zh / en) synced with DSH's `locale` service.
 * Pure functions, zero external dependencies.
 */

const MESSAGES = {
  zh: {
    pickerTitle: "模型选择器",
    selectModel: "请选择模型",
    dialogLabel: "模型能力矩阵",
    searchPlaceholder: "搜索模型、厂商或渠道…",
    clearSearch: "清空搜索",
    close: "关闭",
    backToList: "返回模型列表",
    allProviders: "全部",
    pinnedTab: "已收藏",
    recentTab: "最近使用",
    pinModel: "收藏模型",
    unpinModel: "取消收藏",
    viewMatrix: "矩阵视图",
    viewList: "列表视图",
    themePrefix: "主题",
    themeAuto: "跟随 DSH 主题",
    themeClock: "跟随系统时间",
    themeLight: "白昼",
    themeDark: "黑夜",
    fixedDepth: "固定深度",
    defaultDepth: "默认",
    customBudget: "自定义推理预算",
    depthCount: (n) => `${n} 档思考`,
    routeCount: (n) => `${n} 线路`,
    routesHeading: "可用线路",
    reasoningHeading: "思考深度",
    rateLabel: (r) => `倍率 ${r}`,
    currentBadge: "当前",
    switchFailed: "切换失败",
    emptySearch: "没有匹配的模型，换个关键词试试",
    emptySearchTitle: "未找到匹配模型",
    emptyCatalog: "目录里暂无可显示的模型",
    emptyCatalogTitle: "暂无可用模型",
    noPinned: "点击任意模型右上角星标即可固定到这里",
    noPinnedTitle: "还没有收藏的模型",
    browseAll: "浏览全部模型",
    loadingCatalog: "正在加载模型目录…",
    summary: (g, c, r) => `${g} 厂商 · ${c} 模型 · ${r} 线路`,
    hintNavigate: "移动",
    hintConfirm: "确认",
    hintDismiss: "返回",
    effortSub: {
      off: "关闭思考",
      minimal: "极速响应",
      low: "极速响应",
      medium: "平衡速度与推理",
      high: "深度思考",
      xhigh: "超高推理预算",
      max: "最大推理预算",
      extra: "最大推理预算",
    },
  },
  en: {
    pickerTitle: "Model Picker",
    selectModel: "Select model",
    dialogLabel: "Model Constellation Picker",
    searchPlaceholder: "Search models, providers, channels…",
    clearSearch: "Clear search",
    close: "Close",
    backToList: "Back to models",
    allProviders: "All",
    pinnedTab: "Pinned",
    recentTab: "Recent",
    pinModel: "Pin model",
    unpinModel: "Unpin model",
    viewMatrix: "Matrix view",
    viewList: "List view",
    themePrefix: "Theme",
    themeAuto: "Follow DSH theme",
    themeClock: "Follow local time",
    themeLight: "Light",
    themeDark: "Dark",
    fixedDepth: "Fixed depth",
    defaultDepth: "Default",
    customBudget: "Custom reasoning budget",
    depthCount: (n) => `${n} depths`,
    routeCount: (n) => `${n} routes`,
    routesHeading: "Routes",
    reasoningHeading: "Reasoning depth",
    rateLabel: (r) => `Rate ${r}`,
    currentBadge: "Active",
    switchFailed: "Failed to switch model",
    emptySearch: "No matching models — try another query",
    emptySearchTitle: "No matching models",
    emptyCatalog: "No models available in catalog",
    emptyCatalogTitle: "Catalog is empty",
    noPinned: "Click the star on any model to pin it here",
    noPinnedTitle: "No pinned models yet",
    browseAll: "Browse all models",
    loadingCatalog: "Loading model catalog…",
    summary: (g, c, r) => `${g} providers · ${c} models · ${r} routes`,
    hintNavigate: "Navigate",
    hintConfirm: "Select",
    hintDismiss: "Close",
    effortSub: {
      off: "Reasoning off",
      minimal: "Fastest response",
      low: "Quick response",
      medium: "Balanced speed & depth",
      high: "Deep reasoning",
      xhigh: "Extended reasoning budget",
      max: "Maximum reasoning budget",
      extra: "Maximum reasoning budget",
    },
  },
};

/**
 * Normalize a locale tag (`zh-CN`, `en-US`, etc.) to `"zh"` or `"en"`.
 * @param {string | null | undefined} tag
 * @returns {"zh" | "en"}
 */
export function normalizeLocale(tag) {
  const s = String(tag || "").toLowerCase();
  if (s.startsWith("en")) return "en";
  if (s.startsWith("zh")) return "zh";
  return "zh";
}

/**
 * Read active locale from DSH's locale service, falling back to `<html lang>`
 * and `navigator.language`.
 */
export function resolveLocale(localeService, doc, nav) {
  try {
    const snap = localeService && typeof localeService.getSnapshot === "function" ? localeService.getSnapshot() : null;
    if (snap && snap.active) return normalizeLocale(snap.active);
  } catch {
    /* ignore */
  }
  const htmlLang = doc?.documentElement?.getAttribute?.("lang") || doc?.documentElement?.lang || "";
  if (htmlLang) return normalizeLocale(htmlLang);
  if (nav && nav.language) return normalizeLocale(nav.language);
  return "zh";
}

/**
 * Get the message dictionary for a locale (`"zh"` or `"en"`).
 * @param {string} [locale]
 */
export function getMessages(locale = "zh") {
  return MESSAGES[normalizeLocale(locale)] || MESSAGES.zh;
}
