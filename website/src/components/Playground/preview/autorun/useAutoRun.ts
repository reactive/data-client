import { useCallback, useEffect, useRef, useState } from 'react';

import { createPlayer } from './player';
import type { AutoRunScript } from './script';
import { createStage, mirrorStage, revealOnPage } from './stage';
import { prefersReducedMotion } from '../../../motion';
import { BEFORE_END, BEFORE_RESTART, DEMO_REPLAY } from '../../types';
import type { ShowStore } from '../store/storeView';

/** Plays `script` in the playground (`[data-playground]`) around the
 * preview `watch` is the ref of, the first time that preview is mostly in
 * view, and again from a fresh store with `replay()`, which scrolls the
 * preview into view.
 *
 * - The reader's own input anywhere in the playground (a press, a tap, a
 *   key) ends the run, and they carry on from what it left. Scrolling,
 *   hovering and the demo's own controls (`data-autorun-control`) don't.
 * - Once neither the preview nor the playground is mostly in view, or in a
 *   background tab, the run pauses where it is.
 * - Under reduced motion it never starts by itself.
 *
 * `showStore` opens or closes the Store for the demo, and shows it in a
 * view, without saving either as the reader's choice.
 */
export function useAutoRun(
  script: AutoRunScript | undefined,
  reset: () => void,
  showStore: ShowStore,
) {
  // keeps the latest script in a ref written during render
  'use no memo';

  const [player] = useState(createPlayer);
  // read when a run starts (or a Replay button asks for one), so `watch`
  // and `replay` keep their identity; set once `replay` is, below
  const latest = useRef<{
    script: AutoRunScript | undefined;
    showStore: ShowStore;
    replay?: () => void;
  }>({ script, showStore });
  const preview = useRef<HTMLElement | null>(null);

  const start = useCallback(() => {
    const { script, showStore } = latest.current;
    const playground = playgroundOf(preview.current);
    if (!script || !playground) return;
    // a `before` replay plays the same script beside it, from the start;
    // the pair scrolls into view as one (`mirrorStage`)
    const before = beforeOf(playground);
    before?.dispatchEvent(new Event(BEFORE_RESTART));
    void player.play(
      script,
      before ?
        mirrorStage(
          createStage(playground, showStore, { scroll: false }),
          createStage(before, showStore, { scroll: false }),
        )
      : createStage(playground, showStore),
    );
  }, [player]);

  // ends a run with the preview; an idle player stays idle
  useEffect(() => player.stop, [player]);

  /** Ref for the preview: whether it's in view starts and pauses the demo.
   * The preview remounts on reset; the player (and its run) outlives it. */
  const watch = useCallback(
    (el: HTMLElement | null) => {
      const playground = playgroundOf(el);
      if (!el || !playground || !latest.current.script) return;
      preview.current = el;
      // whether the preview (where it starts) and the playground around it
      // (where it acts: on a phone the Store opens above the preview) are
      // mostly in view; once neither is, a reader scrolling past pauses it
      // before its next step scrolls the page back
      let previewShown = false;
      let aroundShown = false;
      const syncPaused = () =>
        player.setPaused(!(previewShown || aroundShown) || document.hidden);

      // a `before` replay shows its end screen once the demo is over, or
      // won't start by itself
      const before = beforeOf(playground);
      const syncBefore = () => {
        const state = player.getState();
        if (
          state === 'done' ||
          (state === 'idle' && !startsByItself(latest.current.script))
        )
          before?.dispatchEvent(new Event(BEFORE_END));
      };
      const onInput = (event: Event) => {
        if (!isReaderInput(event)) return;
        if (latest.current.script) played.add(latest.current.script);
        player.stop();
        syncBefore();
      };
      // while it plays, `<Reorder>` marks the rows it brings so a watcher
      // sees where they land; rows the reader brings stay unmarked
      const sync = () => {
        syncBefore();
        playground.toggleAttribute(
          'data-mark-arrivals',
          player.getState() === 'playing',
        );
      };
      sync();
      const unsubscribe = player.subscribe(sync);
      const observer = new IntersectionObserver(
        entries => {
          // a late callback may hold several per element: the last is current
          const last = (target: Element) =>
            entries.findLast(entry => entry.target === target);
          const around = last(playground);
          const shown = last(el);
          if (around) aroundShown = mostlyShown(around);
          if (shown) previewShown = mostlyShown(shown);
          syncPaused();
          const { script } = latest.current;
          // shown: only a fresh observation of the preview starts it;
          // idle: never over a run, even if the script changed identity
          if (
            shown &&
            previewShown &&
            player.getState() === 'idle' &&
            startsByItself(script)
          ) {
            played.add(script);
            start();
          }
        },
        { threshold: THRESHOLDS },
      );
      observer.observe(playground);
      observer.observe(el);
      // a `before` replay's Replay button
      const onReplay = () => latest.current.replay?.();
      for (const type of INPUT)
        playground.addEventListener(type, onInput, true);
      playground.addEventListener(DEMO_REPLAY, onReplay);
      document.addEventListener('visibilitychange', syncPaused);
      return () => {
        unsubscribe();
        playground.removeAttribute('data-mark-arrivals');
        observer.disconnect();
        for (const type of INPUT)
          playground.removeEventListener(type, onInput, true);
        playground.removeEventListener(DEMO_REPLAY, onReplay);
        document.removeEventListener('visibilitychange', syncPaused);
      };
    },
    [player, start],
  );

  const replay = useCallback(() => {
    const { script, showStore } = latest.current;
    // the reader chose when to watch it, so it won't start by itself later
    if (script) played.add(script);
    // start() takes over from a run in progress: playing aborts it
    reset();
    // the reader asked to watch: bring it into view, which it plays in
    // (with its `before` replay, which it plays beside)
    const before = beforeOf(playgroundOf(preview.current));
    if (preview.current)
      revealOnPage(preview.current, ...(before ? [before] : []));
    // the demo shows the Store opening, if it does
    if (script?.some(step => 'store' in step && step.store === 'open'))
      showStore(false);
    start();
  }, [reset, start]);
  latest.current = { script, showStore, replay };

  return { player, watch, replay };
}

const playgroundOf = (el: HTMLElement | null) =>
  el?.closest<HTMLElement>('[data-playground]');
const beforeOf = (playground: HTMLElement | null | undefined) =>
  playground?.querySelector<HTMLElement>('[data-before]');

/** Scripts that played by themselves, or that the reader took over or
 * replayed: the playground remounts (say, the page's framework switched
 * away and back), and showing it again shouldn't start the demo over.
 * Per page load (client-side navigation keeps it); replaying is the label's
 * job. */
const played = new WeakSet<AutoRunScript>();
/** A script starts by itself once per page load, and never under reduced
 * motion */
const startsByItself = (
  script: AutoRunScript | undefined,
): script is AutoRunScript =>
  !!script && !played.has(script) && !prefersReducedMotion();

/** The reader's own press, tap or key, which takes over: not the demo's
 * (untrusted) events or controls, and not a touch, which may start a scroll
 * (a tap still clicks; a click is a PointerEvent too, so check the type) */
export const isReaderInput = (event: Event) =>
  event.isTrusted &&
  !(
    event.type === 'pointerdown' &&
    (event as PointerEvent).pointerType === 'touch'
  ) &&
  !(event.target as Element | null)?.closest?.('[data-autorun-control]');

// keydown misses some virtual keyboards and IMEs; beforeinput doesn't
const INPUT = ['pointerdown', 'click', 'keydown', 'beforeinput'] as const;
/** Enough of the preview shows to start the demo by itself: 60% of it,
 * or of the viewport when it's taller than that */
const mostlyShown = ({
  intersectionRatio,
  intersectionRect,
  rootBounds,
}: IntersectionObserverEntry) =>
  intersectionRatio >= MOSTLY ||
  (!!rootBounds && intersectionRect.height >= rootBounds.height * MOSTLY);
const MOSTLY = 0.6;
// every 5%: a preview up to 8 viewports tall crosses one while 60% of the
// viewport shows (a tall one never reaches MOSTLY of itself)
const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);
