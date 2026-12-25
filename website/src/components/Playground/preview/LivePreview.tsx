import { useEffect, useMemo, useState } from 'react';
import { LiveProvider } from 'react-live';

import DemoLabel from './autorun/DemoLabel';
import type { AutoRunScript } from './autorun/script';
import { useAutoRun } from './autorun/useAutoRun';
import { useInFlightCount } from './InFlightCount';
import Preview from './Preview';
import PreviewWrapper, { PreviewHeaderControls } from './PreviewWrapper';
import { useRenderCount } from './RenderCount';
import { routerTrailer } from './router';
import { routerStartOf } from './routerSlot';
import { usePreviewReset } from './usePreviewReset';
import type { CodeDocument } from '../editor/codeModel';
import type { CodeControl, PreviewProps } from '../types';
import type { LogOptions } from './store/actionLog';
import { callerNow, sourceNow } from './store/callSite';
import SchemaRegistry from './store/schemaRegistry';
import type { ShowStore } from './store/storeView';
import { joinDocuments } from './transformCode';
import { useCodeManagers } from './useCodeManagers';
import { usePlaygroundConsoleDemotion } from './usePlaygroundConsoleDemotion';

export interface LivePreviewProps<T> extends PreviewProps<T> {
  documents: readonly CodeDocument[];
  /** Row's fixtures, folded into the header (see PreviewWrapper) */
  fixtureContent?: React.ReactNode;
  renderCount: boolean;
  inFlight?: boolean;
  actionLog?: LogOptions;
  autoRun?: AutoRunScript;
  /** Opens or closes the Store for the demo, without saving it */
  showStore: ShowStore;
  /** Demo layout: the code in the result's place, and its toggle (../index.tsx) */
  code?: CodeControl;
  /** Its tab is unselected: the app stays mounted, paused (../index.tsx) */
  hidden?: boolean;
}

/** The program `documents` make: a function of its own, as the compiler drops
 * the memo of a string built inline */
const programOf = (documents: readonly CodeDocument[]) =>
  joinDocuments(documents) + routerTrailer(documents);

export default function LivePreview<T>({
  documents,
  fixtureContent,
  storeOpen,
  storeMoves,
  toggleStore,
  layout,
  storeHost,
  narrow,
  fixtures,
  getInitialInterceptorData,
  renderCount,
  inFlight = false,
  actionLog,
  autoRun,
  showStore,
  code: codeControl,
  hidden = false,
}: LivePreviewProps<T>) {
  usePlaygroundConsoleDemotion();
  const { onCommit, badge } = useRenderCount(renderCount);
  const inFlightCount = useInFlightCount(inFlight);
  const code = useMemo(() => programOf(documents), [documents]);
  const routerStart = routerStartOf(documents);
  const {
    key,
    storeKey,
    history,
    replacedHistory,
    restored,
    reset,
    remount,
    ...handlers
  } = usePreviewReset(code);
  const managers = useCodeManagers(documents, remount);
  // outlives remounts, so a restored store keeps its schemas and actions
  const [registry] = useState(
    // credits the app's actions to the hook, component or event sending
    // them, and the line of the code that did
    () =>
      new SchemaRegistry({
        caller: () => callerNow(managers.locate),
        managerSource: () => sourceNow(managers.locate),
        ...actionLog,
      }),
  );
  const { player, watch, replay } = useAutoRun(autoRun, reset, showStore);
  // a run never plays on in a hidden tab
  useEffect(() => {
    if (hidden) player.stop();
  }, [hidden, player]);
  const getInterceptorData = useMemo(
    () =>
      restored ?
        () => restored.interceptorData as T
      : getInitialInterceptorData,
    [restored, getInitialInterceptorData],
  );

  return (
    <LiveProvider
      key={key}
      code={code}
      transformCode={managers.transformCode}
      enableTypeScript
      noInline
      scope={managers.scope}
    >
      <PreviewWrapper
        ref={watch}
        layout={layout}
        label={
          autoRun ? <DemoLabel player={player} onPlay={replay} /> : undefined
        }
        fixtures={fixtureContent}
        code={codeControl}
        routerStart={routerStart}
        headerControls={
          <PreviewHeaderControls
            layout={layout}
            badge={
              <>
                {inFlightCount.badge}
                {badge}
              </>
            }
            storeOpen={storeOpen}
            toggleStore={toggleStore}
            reset={reset}
          />
        }
      >
        <Preview
          key={storeKey}
          storeOpen={storeOpen}
          storeMoves={storeMoves}
          toggleStore={toggleStore}
          layout={layout}
          storeHost={storeHost}
          narrow={narrow}
          hidden={hidden}
          fixtures={fixtures}
          getInitialInterceptorData={getInterceptorData}
          onCommit={onCommit}
          observer={inFlightCount.manager}
          initialState={restored?.state}
          registry={registry}
          history={history}
          replacedHistory={replacedHistory}
          managerHost={managers.host}
          onReset={reset}
          {...handlers}
        />
      </PreviewWrapper>
    </LiveProvider>
  );
}
