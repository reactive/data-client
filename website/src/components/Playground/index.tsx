import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import clsx from 'clsx';
import React, {
  Activity,
  lazy,
  useCallback,
  useDeferredValue,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import BeforeFolder from './BeforeFolder';
import Boundary from './Boundary';
import { asksForRoom } from './DesignSystem/layouts';
import { useCodeDocuments } from './editor/codeModel';
import type { CodeDocument } from './editor/codeModel';
import { declarationsOf, keepSameDeclarations } from './editor/declarations';
import EditorSurface from './editor/EditorSurface';
import {
  CodeOpenerContext,
  type CodeOpener,
  type CodeTarget,
} from './editor/openCode';
import { useShownOnce } from './hiddenContext';
import type { AutoRunScript } from './preview/autorun/script';
import FixturePreview from './preview/FixturePreview';
import {
  ActionsByContext,
  DemoViewContext,
  InspectorContext,
  StoreShownContext,
  type ActionsBy,
  type Inspect,
  type InspectorOpen,
  type StoreShownAt,
} from './preview/inspector';
import type LivePreviewType from './preview/LivePreview';
import PendingSheet from './preview/PendingSheet';
import PreviewWrapper, {
  PreviewHeaderControls,
  previewSurfaceClassName,
} from './preview/PreviewWrapper';
import { routerStartOf } from './preview/routerSlot';
import type { LogOptions } from './preview/store/actionLog';
import {
  DrawerTabs,
  StoreToggle,
  useStoreMotion,
  useStoreOpen,
} from './preview/StoreToggle';
import styles from './styles.module.css';
import {
  storeOnFolder,
  type CodeControl,
  type FixtureOrInterceptor,
  type Layout,
} from './types';
import { isBot } from './userAgent';

export interface PlaygroundProps<T = any> {
  children: React.ReactNode;
  /** Tab-storage key for the Store inspector's open/closed choice */
  groupId?: string;
  /** The Store inspector open by default, showing the store (`'store'`) or
   * its actions (`'actions'`); `'n'`, shut */
  defaultOpen?: InspectorOpen;
  /** How the Store's Actions tab lists actions until the reader picks (kept
   * per `groupId`): under the interaction that started them (a click, a
   * render), which teaches cause and effect, or every action in dispatch
   * order, which shows overlapping requests */
  defaultActionsBy?: ActionsBy;
  /** The preview a folder beside the code (when wide enough; under it
   * otherwise), with the Store behind it: its tab opens it over the code.
   * Only one file may start open in a row: each open file is a selected tab.
   * Without it (stacked), the preview is always under the code and the
   * Store opens beside the app, so pick stacked to show the Store with the
   * code in view (`defaultOpen="y"`), to give the app the full width (a
   * long list gets tall in a row's narrow column), or to show several files
   * at once: they start open as cards side by side (one starting open is a
   * tab, as in a row). Fixtures fold behind a toggle in the preview's
   * header either way. */
  row?: boolean;
  /** Preview first, at full width, with room for a realistic app; the code
   * waits behind a Code toggle in its header (file tabs like `row`) and
   * takes the preview's place while it shows. Use when the point is what
   * happens on screen, not the code, or the app needs the room. The Store
   * opens beside the result as when stacked; `row` is ignored. */
  demo?: boolean;
  /** A behavior change, side by side (it implies `row`): an app replaying
   * the old behavior, in a folder like the preview's where the code goes.
   * Its end screen's Show code puts the code in its place, and the replay's
   * tab before the files' brings it back. `autoRun` plays in both at once */
  before?: React.ReactNode;
  /** The replay's label, in its header (default "Before") */
  beforeLabel?: string;
  /** Inactive (e.g. unselected Demo tab): static code and no preview until
   * first shown; then the preview is kept, paused (README: `hidden`) */
  hidden?: boolean;
  fixtures?: FixtureOrInterceptor<T>[];
  getInitialInterceptorData?: () => T;
  /** Title of the file tab to open; overrides `collapsed` metastrings */
  defaultTab?: string;
  /** Show a badge counting the preview's React commits (e.g. one notification vs N) */
  renderCount?: boolean;
  /** Show a badge counting the preview's fetches in flight (e.g. cancelled
   * requests leave it, skipped ones pile up) */
  inFlight?: boolean;
  /** How the Store's action log records (e.g. `{ recordFrom: 'open' }` for
   * a fast stream), over `DOCS_LOG` */
  actionLog?: LogOptions;
  /** A demo the preview plays by itself once in view (its Live Preview label
   * replays it). Declare it once at module level: its identity keys the
   * once-per-page autostart. */
  autoRun?: AutoRunScript;
}

/** A page holds several playgrounds: each keeps a short history (a
 * devtool for a whole site would keep more, the log's own defaults) */
const DOCS_LOG: LogOptions = { limit: 150, updateLimit: 10, trimEvery: 25 };

export default function Playground<T>({
  children,
  groupId = 'playground',
  defaultOpen = 'n',
  defaultActionsBy = 'interaction',
  row: rowLayout = false,
  demo = false,
  before,
  beforeLabel,
  hidden = false,
  fixtures = [],
  getInitialInterceptorData,
  defaultTab,
  renderCount = false,
  inFlight = false,
  actionLog: logOptions,
  autoRun,
}: PlaygroundProps<T>) {
  // keeps the latest files and declarations in refs written during render
  'use no memo';

  // read once, as the preview first builds its log
  const actionLog = { ...DOCS_LOG, ...logOptions };
  const model = useCodeDocuments(children, defaultTab);
  // Defer preview transpilation so editor input remains responsive.
  const documents = useDeferredValue(model.documents);

  const layout: Layout =
    demo ? 'demo'
    : rowLayout || before ? 'row'
    : 'stacked';
  const widePlaygrounds =
    !!useDocusaurusContext().siteConfig.customFields?.widePlaygrounds;
  // from the code as written, so it's known before the app first renders
  // and editing never moves the layout
  const [roomy] = useState(() =>
    model.documents.some(doc => asksForRoom(doc.value)),
  );
  const {
    open: storeOpen,
    toggle: toggleStore,
    showStore,
    demoView,
    moves: storeMoves,
    inspector,
  } = useStoreOpen(groupId, defaultOpen);
  const actionsBy = useMemo(
    () => ({ groupId, defaultBy: defaultActionsBy }),
    [groupId, defaultActionsBy],
  );
  // the Store animates only while the reader or a demo moves it, never as
  // the playground shows or its layout changes
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const storeMoving = useStoreMotion(container, storeMoves, storeOpen);
  // Row layout: the preview is a folder with the Store behind it, which its
  // handle pulls out over the code (the folder's layer, .storeHost), leaving
  // the preview usable. Narrow, stacked collapses to the same
  const narrow = useNarrow(container);
  const folder = storeOnFolder(layout, narrow);
  const [storeHost, setStoreHost] = useState<HTMLDivElement | null>(null);
  const storeId = useId();
  const codeCovered = folder && storeOpen;
  // where the Store's panel shows (from showing until it has slid away)
  const [storeShown, setStoreShown] = useState<
    Readonly<Record<StoreShownAt, boolean>>
  >({ drawer: false, beside: false });
  const reportStoreShown = useCallback(
    (at: StoreShownAt, shown: boolean) =>
      setStoreShown(was => (was[at] === shown ? was : { ...was, [at]: shown })),
    [],
  );
  // the folder's handle: Escape anywhere on the folder pushes it shut
  const handle = useRef<HTMLButtonElement>(null);
  const shutStore = (event: React.KeyboardEvent) => {
    if (event.key !== 'Escape' || event.defaultPrevented || !storeOpen) return;
    const tab = handle.current;
    if (!tab) return;
    event.preventDefault();
    toggleStore({ currentTarget: tab });
    tab.focus();
  };

  // Demo layout: the code takes the result's place while shown; with a
  // `before` replay (row), it takes the replay's
  const [codeShown, setCodeShown] = useState(false);
  const comparing = !!before && layout === 'row';
  const codeClosed = demo || comparing;
  // the Store lives with the result, so over a demo's code its toggle brings
  // the preview back along with what it says (Show Store, Hide Store); with
  // no code shown that is a no-op
  const toggleStoreInPreview = useCallback(
    (event: { currentTarget: HTMLElement }, to?: Inspect) => {
      setCodeShown(false);
      toggleStore(event, to);
    },
    [toggleStore],
  );

  // the line the Store last asked to show: a new object per ask, so asking
  // for the same line again shows it again
  const [codeTarget, showCode] = useState<CodeTarget | null>(null);
  const openCode = useCallback(
    (target: CodeTarget) => {
      // in the same render, so the code is no longer inert by the time its
      // editor takes focus
      if (codeCovered) showStore(false);
      setCodeShown(true);
      showCode({ ...target });
    },
    [codeCovered, showStore],
  );
  // from the code the preview runs, so the Store's links change with it;
  // kept while no declaration moves, so an edit elsewhere renders no link
  const lastDeclared = useRef<CodeOpener['declared']>(new Map());
  const declared = useMemo(
    () =>
      (lastDeclared.current = keepSameDeclarations(
        lastDeclared.current,
        declarationsOf(documents),
      )),
    [documents],
  );
  // `code` reads the latest files while the opener keeps its identity, so
  // an edit alone re-renders none of the Store's links
  const documentsRef = useRef(documents);
  documentsRef.current = documents;
  const codeOpener = useMemo<CodeOpener>(
    () => ({
      declared,
      open: openCode,
      code: path =>
        documentsRef.current.find(document => document.path === path)?.value,
    }),
    [declared, openCode],
  );

  // Until first shown (a demo's code is first shown by its Code toggle) the
  // code is plain text in the HTML; then Monaco hydrates and stays
  // (preserves undo / go-to-def).
  const codeVisible = !hidden && (!codeClosed || codeShown);
  const [editorInteractive] = useShownOnce(!codeVisible);
  const toggleCode = useCallback(() => setCodeShown(shown => !shown), []);
  // a `before` replay's: its end screen's Show code, and the replay's tab
  // before the files', each hidden by what it shows, so focus moves on to
  // the other (the selected file's tab, or Show code)
  const showCodeButton = useRef<HTMLButtonElement>(null);
  const focusSwapped = useRef(false);
  const swapCode = (shown: boolean) => {
    focusSwapped.current = !!container?.contains(document.activeElement);
    setCodeShown(shown);
  };
  useLayoutEffect(() => {
    if (!focusSwapped.current) return;
    focusSwapped.current = false;
    // the code follows the replay's folder
    const code =
      showCodeButton.current?.closest('[data-before]')?.nextElementSibling;
    const to =
      codeShown ?
        (code?.querySelector<HTMLElement>(
          '[role="tab"][aria-selected="true"]',
        ) ?? code?.querySelector<HTMLElement>('[role="tab"]'))
      : showCodeButton.current;
    to?.focus();
  }, [codeShown]);
  const beforeName =
    beforeLabel ?? translate({ id: 'playground.before', message: 'Before' });

  // folded into the preview's header, the fixtures render once the pointer,
  // focus or a click reaches the playground (`Latch`)
  const [nearLatch] = useState(createLatch);
  const previewFixtures =
    fixtures.length ?
      <WhenNear latch={nearLatch}>
        <FixturePreview fixtures={fixtures} />
      </WhenNear>
    : undefined;

  const editor = (
    <EditorSurface
      {...model}
      interactive={editorInteractive}
      layout={layout}
      variant="playground"
      covered={codeCovered}
      reveal={codeTarget}
      leadTab={
        comparing ?
          { label: beforeName, onSelect: () => swapCode(false) }
        : undefined
      }
    />
  );
  // the demo layout's Code toggle: in the preview's header whether or not
  // the live preview has loaded (a `before` replay's is on its end screen)
  const code: CodeControl | undefined =
    demo ? { shown: codeShown, toggle: toggleCode } : undefined;
  // Live preview from its first show (hidden till then, not even its frame
  // is in the HTML), then kept, its app in an `<Activity>` (README: `hidden`)
  const [kept] = useShownOnce(hidden);
  const activity = hidden ? 'hidden' : 'visible';
  const preview =
    kept ?
      <Boundary
        fallback={
          <InspectorContext.Provider value={inspector}>
            <PreviewLoading
              layout={layout}
              fixtureContent={previewFixtures}
              code={code}
              storeOpen={storeOpen}
              documents={documents}
            />
          </InspectorContext.Provider>
        }
      >
        <DemoViewContext.Provider value={demoView}>
          <StoreShownContext.Provider value={reportStoreShown}>
            <ActionsByContext.Provider value={actionsBy}>
              <InspectorContext.Provider value={inspector}>
                <CodeOpenerContext.Provider value={codeOpener}>
                  <LivePreview
                    documents={documents}
                    fixtureContent={previewFixtures}
                    storeOpen={storeOpen}
                    toggleStore={toggleStoreInPreview}
                    layout={layout}
                    storeHost={storeHost}
                    narrow={narrow}
                    hidden={hidden}
                    fixtures={fixtures}
                    getInitialInterceptorData={getInitialInterceptorData}
                    renderCount={renderCount}
                    inFlight={inFlight}
                    actionLog={actionLog}
                    autoRun={autoRun}
                    showStore={showStore}
                    storeMoves={storeMoves}
                    code={code}
                  />
                </CodeOpenerContext.Provider>
              </InspectorContext.Provider>
            </ActionsByContext.Provider>
          </StoreShownContext.Provider>
        </DemoViewContext.Provider>
      </Boundary>
    : null;

  return (
    <div
      // where the demo (autoRun) acts
      data-playground
      className={clsx(styles.playgroundQueryContainer, {
        [styles.hidden]: hidden,
        // side by side, its preview takes the doc column's room past the
        // prose, for an app laid out to use it
        'wide-embed': layout === 'row' && widePlaygrounds && roomy,
      })}
    >
      <div
        ref={setContainer}
        // stacked is the row's paper with the preview always under the code
        className={clsx(styles.playgroundContainer, {
          [styles.row]: !demo,
          [styles.stacked]: layout === 'stacked',
          [styles.demo]: demo,
        })}
        data-code={(codeClosed && codeShown) || undefined}
        data-comparing={comparing || undefined}
        data-store-moving={storeMoving || undefined}
        // the Store's state, for styles of what comes before it (CSS can't
        // look back without :has(), see the README's Design system)
        data-store-host={(!demo && kept) || undefined}
        data-store-open={(!demo && kept && storeOpen) || undefined}
        data-drawer-shown={storeShown.drawer || undefined}
        // the loading preview (and the server's HTML) shows the open Store
        // beside the result too, before its panel can report
        data-store-beside={
          storeShown.beside ||
          (layout === 'stacked' && kept && storeOpen && !folder) ||
          undefined
        }
        onPointerOver={nearLatch.set}
        onFocus={nearLatch.set}
        // also a click with neither (a script's, assistive tech's)
        onClick={nearLatch.set}
      >
        {demo ?
          <>
            {preview}
            {editor}
          </>
        : <>
            {comparing && kept ?
              <Activity mode={activity}>
                <BeforeFolder
                  label={beforeName}
                  replayable={!!autoRun}
                  onShowCode={() => swapCode(true)}
                  showCodeRef={showCodeButton}
                >
                  {before}
                </BeforeFolder>
              </Activity>
            : null}
            {editor}
            {preview}
          </>
        }
        {/* stacked shows it only while narrow (styles.module.css), so the
            server's HTML has it for a phone. Not in an <Activity>: hiding
            would detach setStoreHost, taking the kept preview's Store from
            its host; the container's .hidden hides it */}
        {!demo && kept ?
          <div
            id={storeId}
            className={styles.storeHost}
            data-open={storeOpen || undefined}
          >
            <div
              ref={setStoreHost}
              className={styles.storeDrawer}
              onKeyDown={shutStore}
            >
              <DrawerTabs
                ref={handle}
                open={storeOpen}
                inspector={inspector}
                onToggle={toggleStore}
                controls={storeId}
              />
            </div>
          </div>
        : null}
      </div>
    </div>
  );
}

/** Whether the playground (`el`, in its query container) is narrower than
 * the row's breakpoint (720px, styles.module.css), where the stacked layout
 * collapses to the narrow row's. False until measured, as on the server;
 * measured before the first paint, so a phone never shows the wide one */
function useNarrow(el: HTMLElement | null) {
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const query = el?.parentElement;
    if (!query) return;
    const measure = () => setNarrow(query.clientWidth < NARROW_PX);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(query);
    return () => observer.disconnect();
  }, [el]);
  return narrow;
}
const NARROW_PX = 720;

/** SSR, crawler and loading state: the preview's frame as the live one
 * will draw it, its pages still loading: a router's controls at its start
 * page, the app's sheet + drawer toggles (the header's; a demo's side strip
 * too; the row layout's is the folder's handle, rendered with the folder
 * above), and the folded fixtures' toggle, already usable; so is a demo's
 * Code toggle. The reset holds its place, disabled. Stacked, an open
 * Store's tab shows as open, its sheet loading in its place, so the app
 * takes its width now */
function PreviewLoading({
  layout,
  fixtureContent,
  code,
  storeOpen,
  documents,
}: {
  layout: Layout;
  fixtureContent?: React.ReactNode;
  code?: CodeControl;
  storeOpen?: boolean;
  /** The app's code: where its router, if it has one, opens. Bots get
   * LivePreview's props, so this is the prop it takes too */
  documents?: readonly CodeDocument[];
}) {
  return (
    <PreviewWrapper
      layout={layout}
      headerControls={
        <PreviewHeaderControls layout={layout} storeOpen={storeOpen} />
      }
      fixtures={fixtureContent}
      code={code}
      routerStart={documents && routerStartOf(documents)}
    >
      <div className={previewSurfaceClassName}>
        <PendingSheet />
      </div>
      {layout === 'stacked' && storeOpen ?
        <div className={styles.storePanel} data-visible>
          {/* its sheet, loading as the app's does (one status for both) */}
          <div className="playground-preview" aria-hidden>
            <PendingSheet />
          </div>
        </div>
      : null}
      {layout === 'demo' ?
        <StoreToggle />
      : null}
    </PreviewWrapper>
  );
}

const LivePreview = lazy<typeof LivePreviewType>(() =>
  isBot ?
    Promise.resolve({ default: PreviewLoading })
  : import(
      /* webpackChunkName: 'PreviewWithScope', webpackPrefetch: true */ './preview/LivePreview'
    ),
);

/** Set once the pointer, focus or a click reaches the playground. Outside
 * React state, so setting it re-renders only what reads it (`WhenNear`),
 * not the running app; and kept by `Playground`, so it outlives the
 * preview's remounts (loading to live, a reset) */
interface Latch {
  set(): void;
  subscribe(onSet: () => void): () => void;
  get(): boolean;
}
function createLatch(): Latch {
  let near = false;
  const listeners = new Set<() => void>();
  return {
    set() {
      if (near) return;
      near = true;
      listeners.forEach(listener => listener());
    },
    subscribe(onSet) {
      listeners.add(onSet);
      return () => listeners.delete(onSet);
    },
    get: () => near,
  };
}
const serverNear = () => false;

/** `children` once the latch is set: not in the HTML, nor the page before,
 * yet in time for the fixtures toggle's hover preview to fade in */
function WhenNear({
  latch,
  children,
}: {
  latch: Latch;
  children: React.ReactNode;
}) {
  const near = useSyncExternalStore(latch.subscribe, latch.get, serverNear);
  return near ? children : null;
}
