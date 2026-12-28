import { DataProvider, type Manager, type State } from '@data-client/react';
import { MockResolver } from '@data-client/test/browser';
import React, {
  Activity,
  memo,
  lazy,
  type ProfilerOnRenderCallback,
} from 'react';

import { MotionGroup } from '../../motion';
import Boundary from '../Boundary';
import type ManagerHost from './managers';
import { ManagerError, ManagersSync } from './ManagersSync';
import PendingSheet from './PendingSheet';
import type { PreviewErrorProps } from './PreviewError';
import { previewSurfaceClassName } from './PreviewWrapper';
import SchemaRegistry, { loggedManagers } from './store/schemaRegistry';
import StoreInspector from './StoreInspector';
import type { PreviewProps } from '../types';

function Preview<T>({
  storeOpen,
  storeMoves,
  toggleStore,
  layout,
  storeHost,
  narrow,
  fixtures,
  getInitialInterceptorData,
  onCommit,
  observer,
  initialState,
  registry,
  history,
  replacedHistory,
  managerHost,
  onInteract,
  hidden,
  ...errorProps
}: PreviewProps<T> &
  PreviewErrorProps & {
    /** Its tab is unselected: the app hides, paused, in an `<Activity>` */
    hidden: boolean;
    /** Called on every React commit of the live result (enables a `<Profiler>`) */
    onCommit?: ProfilerOnRenderCallback;
    /** Watches actions before the code's managers (e.g. `inFlight`) */
    observer?: Manager;
    initialState?: State<unknown>;
    /** Schemas the Store inspector has seen */
    registry: SchemaRegistry;
    /** Where this store's actions go in `registry.log` */
    history: number;
    /** A history that may still come back; the log drops any other */
    replacedHistory?: number;
    /** Managers the code declares with `getManagers()` */
    managerHost: ManagerHost;
    /** User pointer/keyboard input inside the result */
    onInteract: () => void;
  }) {
  // DataProvider calls this once for each store
  // (create() runs the code's getManagers() and clears the last error)
  const createManagers = (): Manager[] =>
    loggedManagers(registry, {
      history,
      replacedHistory,
      observer,
      ...managerHost.create(),
    });

  return (
    // devButton: getDefaultManagers() includes DevToolsManager in development
    <DataProvider
      managers={createManagers}
      initialState={initialState}
      devButton={null}
    >
      <MockResolver
        fixtures={fixtures}
        silenceMissing={true}
        getInitialInterceptorData={getInitialInterceptorData}
      >
        <ManagersSync host={managerHost} />
        {/* a hidden tab's app and Store tree. Inside DataProvider, so its
            managers keep running; inside LiveProvider, so a show doesn't
            remount the app (README: `hidden`) */}
        <Activity mode={hidden ? 'hidden' : 'visible'}>
          <MotionGroup layoutDependency={storeMoves}>
            <div
              className={previewSurfaceClassName}
              onPointerDownCapture={onInteract}
              onKeyDownCapture={onInteract}
            >
              <Boundary fallback={<PendingSheet />}>
                <PreviewBlockLazy onCommit={onCommit} {...errorProps} />
              </Boundary>
              <ManagerError host={managerHost} />
            </div>
            <StoreInspector
              open={storeOpen}
              toggle={toggleStore}
              registry={registry}
              history={history}
              layout={layout}
              host={storeHost}
              narrow={narrow}
            />
          </MotionGroup>
        </Activity>
      </MockResolver>
    </DataProvider>
  );
}
export default memo(Preview);

const PreviewBlockLazy = lazy(
  () =>
    import(
      /* webpackChunkName: 'PreviewBlock', webpackPreload: true */ './PreviewBlock'
    ),
);
