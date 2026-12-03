/** Stable ids that tie a tab to its panel for aria-controls / aria-labelledby. */
export const tabId = (base: string, id: string) => `${base}-tab-${id}`;
export const panelId = (base: string, id: string) => `${base}-panel-${id}`;
