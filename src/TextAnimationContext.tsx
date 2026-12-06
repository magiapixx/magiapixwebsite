import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_TEXT_ANIMATION_SELECTION,
  getHeroPreset,
  getInteractivePreset,
  getNarrativePreset,
  getRevealPreset,
  getTextRevealCssVars,
  type HeroAnimationPreset,
  type InteractiveAnimationPreset,
  type NarrativeAnimationPreset,
  type RevealAnimationPreset,
  type TextAnimationSelection,
} from './textAnimations';

const LEGACY_STORAGE_KEY = 'magiapix.textAnimations.v1';

interface TextAnimationContextValue {
  selection: TextAnimationSelection;
  heroPreset: HeroAnimationPreset;
  revealPreset: RevealAnimationPreset;
  narrativePreset: NarrativeAnimationPreset;
  interactivePreset: InteractiveAnimationPreset;
  replayVersion: number;
  setCategoryPreset: <K extends keyof TextAnimationSelection>(
    category: K,
    presetId: TextAnimationSelection[K],
  ) => void;
  resetPresets: () => void;
  triggerReplay: () => void;
}

const TextAnimationContext = createContext<TextAnimationContextValue | null>(null);

export function TextAnimationProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<TextAnimationSelection>(
    DEFAULT_TEXT_ANIMATION_SELECTION,
  );
  const [replayVersion, setReplayVersion] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const cssVars = getTextRevealCssVars(selection);
    for (const [prop, value] of Object.entries(cssVars)) {
      root.style.setProperty(prop, value);
    }
    root.dataset.textHero = selection.hero;
    root.dataset.textReveal = selection.reveal;
    root.dataset.textNarrative = selection.narrative;
    root.dataset.textInteractive = selection.interactive;

    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [selection]);

  const triggerReplay = useCallback(() => {
    setReplayVersion((v) => v + 1);
  }, []);

  const setCategoryPreset = useCallback(
    <K extends keyof TextAnimationSelection>(
      category: K,
      presetId: TextAnimationSelection[K],
    ) => {
      setSelection((prev) => ({
        ...prev,
        [category]: presetId,
      }));
      setReplayVersion((v) => v + 1);
    },
    [],
  );

  const resetPresets = useCallback(() => {
    setSelection(DEFAULT_TEXT_ANIMATION_SELECTION);
    setReplayVersion((v) => v + 1);
  }, []);

  const value = useMemo<TextAnimationContextValue>(
    () => ({
      selection,
      heroPreset: getHeroPreset(selection.hero),
      revealPreset: getRevealPreset(selection.reveal),
      narrativePreset: getNarrativePreset(selection.narrative),
      interactivePreset: getInteractivePreset(selection.interactive),
      replayVersion,
      setCategoryPreset,
      resetPresets,
      triggerReplay,
    }),
    [selection, replayVersion, setCategoryPreset, resetPresets, triggerReplay],
  );

  return (
    <TextAnimationContext.Provider value={value}>
      {children}
    </TextAnimationContext.Provider>
  );
}

export function useTextAnimation(): TextAnimationContextValue {
  const ctx = useContext(TextAnimationContext);
  if (!ctx) {
    throw new Error('useTextAnimation must be used inside TextAnimationProvider');
  }
  return ctx;
}
