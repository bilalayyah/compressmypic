// Shared locale loader — one implementation for main.tsx (boot preload,
// before first render) and App.tsx (client-side navigation). Both build
// the locale object from exactly the same module specifiers, so Vite
// serves the same chunks from its module cache and the first client
// render matches the prerendered HTML (hydration, Tier J).
//
import type { SupportedLang } from './config';

export async function loadLocaleData<T>(lang: SupportedLang): Promise<T> {
  switch (lang) {
    case 'es': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./es/ui'),
        import('./es/tools'),
      ]);
      return {
        ui: uiMod.ES,
        tools: toolsMod.TOOL_BY_SLUG_ES,
        categories: toolsMod.TOOL_CATEGORIES_ES,
        toolUi: uiMod.TOOL_UI_ES,
      } as T;
    }
    case 'pt': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./pt/ui'),
        import('./pt/tools'),
      ]);
      return {
        ui: uiMod.PT,
        tools: toolsMod.TOOL_BY_SLUG_PT,
        categories: toolsMod.TOOL_CATEGORIES_PT,
        toolUi: uiMod.TOOL_UI_PT,
      } as T;
    }
    case 'fr': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./fr/ui'),
        import('./fr/tools'),
      ]);
      return {
        ui: uiMod.FR,
        tools: toolsMod.TOOL_BY_SLUG_FR,
        categories: toolsMod.TOOL_CATEGORIES_FR,
        toolUi: uiMod.TOOL_UI_FR,
      } as T;
    }
    case 'de': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./de/ui'),
        import('./de/tools'),
      ]);
      return {
        ui: uiMod.DE,
        tools: toolsMod.TOOL_BY_SLUG_DE,
        categories: toolsMod.TOOL_CATEGORIES_DE,
        toolUi: uiMod.TOOL_UI_DE,
      } as T;
    }
    case 'it': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./it/ui'),
        import('./it/tools'),
      ]);
      return {
        ui: uiMod.IT,
        tools: toolsMod.TOOL_BY_SLUG_IT,
        categories: toolsMod.TOOL_CATEGORIES_IT,
        toolUi: uiMod.TOOL_UI_IT,
      } as T;
    }
    case 'id': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./id/ui'),
        import('./id/tools'),
      ]);
      return {
        ui: uiMod.ID,
        tools: toolsMod.TOOL_BY_SLUG_ID,
        categories: toolsMod.TOOL_CATEGORIES_ID,
        toolUi: uiMod.TOOL_UI_ID,
      } as T;
    }
    case 'ru': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./ru/ui'),
        import('./ru/tools'),
      ]);
      return {
        ui: uiMod.RU,
        tools: toolsMod.TOOL_BY_SLUG_RU,
        categories: toolsMod.TOOL_CATEGORIES_RU,
        toolUi: uiMod.TOOL_UI_RU,
      } as T;
    }
    case 'ja': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./ja/ui'),
        import('./ja/tools'),
      ]);
      return {
        ui: uiMod.JA,
        tools: toolsMod.TOOL_BY_SLUG_JA,
        categories: toolsMod.TOOL_CATEGORIES_JA,
        toolUi: uiMod.TOOL_UI_JA,
      } as T;
    }
    case 'ko': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./ko/ui'),
        import('./ko/tools'),
      ]);
      return {
        ui: uiMod.KO,
        tools: toolsMod.TOOL_BY_SLUG_KO,
        categories: toolsMod.TOOL_CATEGORIES_KO,
        toolUi: uiMod.TOOL_UI_KO,
      } as T;
    }
    case 'zh': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./zh/ui'),
        import('./zh/tools'),
      ]);
      return {
        ui: uiMod.ZH,
        tools: toolsMod.TOOL_BY_SLUG_ZH,
        categories: toolsMod.TOOL_CATEGORIES_ZH,
        toolUi: uiMod.TOOL_UI_ZH,
      } as T;
    }
    case 'hi': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./hi/ui'),
        import('./hi/tools'),
      ]);
      return {
        ui: uiMod.HI,
        tools: toolsMod.TOOL_BY_SLUG_HI,
        categories: toolsMod.TOOL_CATEGORIES_HI,
        toolUi: uiMod.TOOL_UI_HI,
      } as T;
    }
    case 'ar': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./ar/ui'),
        import('./ar/tools'),
      ]);
      return {
        ui: uiMod.AR,
        tools: toolsMod.TOOL_BY_SLUG_AR,
        categories: toolsMod.TOOL_CATEGORIES_AR,
        toolUi: uiMod.TOOL_UI_AR,
      } as T;
    }
    case 'tr': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./tr/ui'),
        import('./tr/tools'),
      ]);
      return {
        ui: uiMod.TR,
        tools: toolsMod.TOOL_BY_SLUG_TR,
        categories: toolsMod.TOOL_CATEGORIES_TR,
        toolUi: uiMod.TOOL_UI_TR,
      } as T;
    }
    case 'vi': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./vi/ui'),
        import('./vi/tools'),
      ]);
      return {
        ui: uiMod.VI,
        tools: toolsMod.TOOL_BY_SLUG_VI,
        categories: toolsMod.TOOL_CATEGORIES_VI,
        toolUi: uiMod.TOOL_UI_VI,
      } as T;
    }
    case 'bn': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./bn/ui'),
        import('./bn/tools'),
      ]);
      return {
        ui: uiMod.BN,
        tools: toolsMod.TOOL_BY_SLUG_BN,
        categories: toolsMod.TOOL_CATEGORIES_BN,
        toolUi: uiMod.TOOL_UI_BN,
      } as T;
    }
    case 'ur': {
      const [uiMod, toolsMod] = await Promise.all([
        import('./ur/ui'),
        import('./ur/tools'),
      ]);
      return {
        ui: uiMod.UR,
        tools: toolsMod.TOOL_BY_SLUG_UR,
        categories: toolsMod.TOOL_CATEGORIES_UR,
        toolUi: uiMod.TOOL_UI_UR,
      } as T;
    }
    default:
      // 'en' has no locale data (English is the built-in default); App and
      // main.tsx both guard against calling this for 'en'.
      throw new Error(`loadLocaleData: no locale data for '${lang}'`);
  }
}
