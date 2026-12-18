window.BENCHMARK_DATA = {
  "lastUpdate": 1797573151108,
  "repoUrl": "https://github.com/reactive/data-client",
  "entries": {
    "Benchmark Spread": [
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3b96b0784ba3cf5188c3d21a1eec4e1a04a0927",
          "message": "bench: Add degenerate-case spread benchmarks and memory pressure measurement (#4014)\n\n* bench: Add degenerate-case spread benchmarks and memory pressure script\n\nSpread operations in the core write path scale with store size rather\nthan payload size (per-type entity map clone in NormalizeDelegate,\nendpoints/meta spreads in setResponseReducer, Collection pushMerge).\n\nAdds a 'spread' Benchmark.js suite measuring the degenerate cases\n(single-entity setResponse into 1k/10k/100k stores plus a flat control,\n10k cached endpoints, collection push, invalidateAll/expireAll) and a\nstart:memory script reporting allocation/op, GC churn, and retained\nheap. Scenario fixtures build lazily per filter.\n\nOne fast stable case (setOneEntity in 10k entity store) is tracked over\ntime via a new benchmark-spread.yml workflow that triggers only on\nstore-write code paths and reports to a separate spread-bench history\ndir; everything else is manual-only.\n\n* bench: Simplify spread benchmark harness\n\n- Un-export schemas.js fixtures only used internally (FlatItem,\n  ControlItem, list endpoints, collection, buildControlItemData)\n- buildManyEndpointsState no longer builds an n-entity store the\n  endpoint-spread scenarios never depended on (faster cold start)\n- Table-drive the setOneEntity 1k/10k/100k sweep scenarios\n- Drop redundant second filter pass in spread.js (buildScenarios\n  already filters); name the collection push id offset\n- memory.js samples heap every 10 ops so the sampler's own\n  allocations stay out of allocated/op and GC counts\n\n* bench: Clarify spread benchmark fixtures and metrics",
          "timestamp": "2026-07-11T17:43:43-04:00",
          "tree_id": "bf919d7ff0e850a80cfdabe5ceb0bd4bd19ad9ce",
          "url": "https://github.com/reactive/data-client/commit/f3b96b0784ba3cf5188c3d21a1eec4e1a04a0927"
        },
        "date": 1783806275054,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 133,
            "range": "±0.92%",
            "unit": "ops/sec",
            "extra": "84 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38dbb5264961dfd86ba16311653b9428b7e160a7",
          "message": "internal: Run GitHub Actions on Node 26 (#4025)\n\nAlign GH Actions with CircleCI and .nvmrc on the Current Node line.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-07-12T11:30:54-04:00",
          "tree_id": "2b0517093a0d08ad4c1a9753eb5a14427fb607da",
          "url": "https://github.com/reactive/data-client/commit/38dbb5264961dfd86ba16311653b9428b7e160a7"
        },
        "date": 1783870308145,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 153,
            "range": "±0.97%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4b502d545aab0cf75bf030f3de4607a2e3ab7dc",
          "message": "fix(types): Fix TS 4.x legacy types with skipLibCheck off; internal(ci): fail-open esmodule relevance, faster rest legacy types (#4122)\n\n* internal(ci): Fail open on esmodule relevance and speed up rest legacy types\n\nThe esmodule relevance flag now uses a denylist of provably irrelevant\npaths, so new inputs run the esmodule jobs by default. rest's legacy\ntypes build uses scripts/build-legacy-types.sh (direct downlevel-dts,\nd.ts-only copies) with --newer-overlays-last to keep its overlay order;\nts4.0/ts4.1 output is byte-identical (8.6s -> 4.5s locally).\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EEcQdob4nGVuMq91oUHC2V\n\n* internal(ci): Simplify legacy types overlay order and share docs-only paths\n\nDownlevel always runs first; --inherit-newer-overlays (rest) then applies\nearlier versions' custom types. Without the flag those copies were always\noverwritten by downlevel-dts, so endpoint/normalizr output is unchanged\n(ts*/ byte-identical). The esmodule and tests relevance checks now share\none DOCS_ONLY path list.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EEcQdob4nGVuMq91oUHC2V\n\n* fix(types): Apply newer legacy type overlays to older TS outputs (#4138)\n\n* fix(types): Apply newer legacy type overlays to older TS outputs\n\nendpoint and normalizr legacy outputs (ts4.2, ts4.0, ts3.4) now inherit\nevery newer version's src-*-types overlay, as rest already did. This\nreplaces the TS 5.4 NoInfer builtin with the NI<T> = T fallback for\nTS < 4.8 consumers.\n\nnormalizr re-exports memo types by name instead of `export type *`\n(TS 5.0 syntax that downlevel-dts leaves as is).\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MpCgcZt8G8R5KARZ7z5CKE\n\n* docs(blog): Note legacy TypeScript types fix\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MpCgcZt8G8R5KARZ7z5CKE\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>\n\n* fix(types): Fix endpoint/rest legacy type errors with skipLibCheck off (#4140)\n\n* fix(types): Apply newer legacy type overlays to older TS outputs\n\nendpoint and normalizr legacy outputs (ts4.2, ts4.0, ts3.4) now inherit\nevery newer version's src-*-types overlay, as rest already did. This\nreplaces the TS 5.4 NoInfer builtin with the NI<T> = T fallback for\nTS < 4.8 consumers.\n\nnormalizr re-exports memo types by name instead of `export type *`\n(TS 5.0 syntax that downlevel-dts leaves as is).\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MpCgcZt8G8R5KARZ7z5CKE\n\n* docs(blog): Note legacy TypeScript types fix\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MpCgcZt8G8R5KARZ7z5CKE\n\n* fix(types): Fix endpoint/rest legacy type errors with skipLibCheck off\n\n- TS 4.0: unroll RemoveArray and approximate PartialArray (recursive\n  conditional types need 4.1) in new src-4.0-types overlays\n- TS <4.2: rewrite `abstract new` to `new` in the downleveled output and\n  drop the stale src-4.0-types Entity/EntityTypes copies\n- TS 4.2: ConstructorInstance<> replaces InstanceType<> on abstract TBase\n- TS 4.2-4.4: UnionInstance Args is unconstrained\n- TS 4.0-4.5: rest getPage narrows paginationField with Extract<>\n- CI: esmodule-types also typechecks a skipLibCheck: false consumer\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01AMEHZGboXdMFRkF4D2ktki\n\n* docs(blog): Link #4140 in v0.19 notes\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01AMEHZGboXdMFRkF4D2ktki\n\n* refactor(types): Isolate recursive tuple types so the 4.0 overlay is one small file\n\n- RemoveArray and PartialArray move to tupleTypes.ts; the src-4.0-types\n  overlay replaces only that module instead of copying endpointTypes/utility\n- Legacy build only rewrites files that contain `abstract new (`\n- libcheck typetest skips TypeScript's own lib checks\n- Split the legacy types bullet in ci-config.mdc\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01AMEHZGboXdMFRkF4D2ktki\n\n* internal: Resolve leftover merge conflict in ci-config rule\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01AMEHZGboXdMFRkF4D2ktki\n\n* internal: Resolve leftover merge conflict in build-legacy-types.sh\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01AMEHZGboXdMFRkF4D2ktki\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>\n\n* internal(ci): Harden legacy types script and libcheck lib/ on latest TS\n\nversion_lt compares major.minor in bash instead of relying on sort -V\n(a missing -V silently skipped the abstract new rewrite), and the\nabstract new grep no longer fails the build under pipefail when nothing\nmatches. esmodule-types-latest also runs the skipLibCheck: false\ntypetest so lib/ is checked on the newest compiler.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EEcQdob4nGVuMq91oUHC2V\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-04T11:20:54-04:00",
          "tree_id": "1a3cb0f4485f4588e2bb3560c1844f78bad1da11",
          "url": "https://github.com/reactive/data-client/commit/b4b502d545aab0cf75bf030f3de4607a2e3ab7dc"
        },
        "date": 1791127305654,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 155,
            "range": "±0.95%",
            "unit": "ops/sec",
            "extra": "87 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94f82a6ed5a53bf478845a2b3260b2750b8d94cc",
          "message": "docs: Type-check the Vue code examples (#4215)\n\n* internal: Type-check Vue docs examples (WIP)\n\n* ci: Run the Vue docs example check in the skills workflow\n\n* internal: Loose Vue examples import the nearest same-titled block\n\n* docs: Fix imports and Vue-only issues in docs/core Vue examples\n\n* docs: Fix imports and Vue-only issues in docs/rest Vue examples; regenerate skill references\n\n* internal: Simplify the Vue example check; type-check @data-client/vue/test examples\n\n- Reuse index.js walk() and docsInstances paths; derive placeholders from the playground DesignSystem\n- Map errors through the fence's raw lines instead of a per-line map\n- Group playgrounds by node instead of a module counter\n- Add @data-client/vue/test and core/mock editor types so Vue testing examples are checked\n- React expiry-policy demo uses the same typed set([Invalidate]) form as Vue\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NhTHFsx27AbMsxqkSuCvFe\n\n* ci: Run the Vue example check when the playground design system changes; keep check-only editor types out of the playground chunk\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NhTHFsx27AbMsxqkSuCvFe\n\n* Check Vue-only doc pages' examples too\n\nThe checker skipped every foo.vue.md as an override of foo.md, so pages\nthat only exist for Vue (DataClientPlugin, unit-testing-composables) were\nnever type-checked. Skip an override only when its base page exists, and\nadd the imports those pages' examples were missing.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NhTHFsx27AbMsxqkSuCvFe\n\n* Check untitled Vue SFC fences; fix Codex review findings\n\n- Treat any html fence with <script> or <template> as a Vue SFC, titled or\n  not, and fix the examples that surfaced (useController, RestEndpoint\n  pagination, Entity fragment marked nocheck)\n- Name a file by its fence language when the title's extension differs;\n  rewrite the _EndpointLifecycle Component.vue snippet as an SFC\n- Don't report success when vue-tsc exits without diagnostics\n- Run the skills workflow when the root package.json changes\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NhTHFsx27AbMsxqkSuCvFe\n\n* Keep the StreamManager spread; support Node 18 in the Vue check\n\n- Restore ...msg.args in the README StreamManager (args is variadic),\n  typing msg like the Managers page does\n- Group playground blocks without Map.groupBy, which Node 18 and 20 lack\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NhTHFsx27AbMsxqkSuCvFe\n\n* Simplify the Vue examples check\n\n- List pages the way the site resolves them: foo.vue.md stands for foo.md\n  (reusing index.js VUE_OVERRIDE), instead of a third override rule\n- Only root-level <script>/<template> make an html fence an SFC\n- A code title's extension is replaced by the fence language's\n- One grouping helper for playgrounds and stubs; rewrap README\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NhTHFsx27AbMsxqkSuCvFe\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T20:19:25-04:00",
          "tree_id": "ce0a6955c08057201fa08a0158131a4f92b7d75e",
          "url": "https://github.com/reactive/data-client/commit/94f82a6ed5a53bf478845a2b3260b2750b8d94cc"
        },
        "date": 1791246035107,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 154,
            "range": "±0.99%",
            "unit": "ops/sec",
            "extra": "87 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a403df8f22dadb0dbd9a6cf72a65f9187ae63176",
          "message": "docs(rest): Make SchemaSimple page concise and human-oriented (#4224)\n\n* docs(rest): Make SchemaSimple page concise and human-oriented\n\nCut library-internal implementation snippets, replace per-member delegate\nsections with tables, lead with a realistic args-dependent schema, and add\nverified caveats (primitives skip normalize, entity-like requirements,\nDepthLimited memoization). Fix maxEntityDepth default (64, not 128) in\nEntity docs and JSDoc.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HcaXWVmRV1cJxpNfotPufC\n\n* docs(rest): Address review on SchemaSimple wording; add maxEntityDepth changeset\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HcaXWVmRV1cJxpNfotPufC\n\n* docs(website): Redirect old /rest/api/CustomSchema URL to SchemaSimple\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HcaXWVmRV1cJxpNfotPufC\n\n* docs(rest): Point SchemaSimple to Schema Overview instead of its own table\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HcaXWVmRV1cJxpNfotPufC\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T20:20:49-04:00",
          "tree_id": "eb28d5d111b55ef4ff1e1f01870edc6bea4b11e5",
          "url": "https://github.com/reactive/data-client/commit/a403df8f22dadb0dbd9a6cf72a65f9187ae63176"
        },
        "date": 1791246100976,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 264,
            "range": "±1.76%",
            "unit": "ops/sec",
            "extra": "91 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f992c212a20fb20323b9ed0770e1efe7f7c35332",
          "message": "pkg(security): Bump patched releases for security advisories (#4248)\n\nRefresh in-range lockfile resolutions and pin transitive packages\nwhose parents still depend on a vulnerable version.\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-10-06T11:24:49-04:00",
          "tree_id": "477d963bafafdaaac99e1abf0fd0e89d3e580013",
          "url": "https://github.com/reactive/data-client/commit/f992c212a20fb20323b9ed0770e1efe7f7c35332"
        },
        "date": 1791300390512,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 154,
            "range": "±0.67%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ed4f01feefc9c3e8b0831f359db74553fef624b",
          "message": "chore: Bump React to 19.3.0 (#4264)\n\n* chore: Bump React to 19.3.0\n\nPin react, react-dom and react-test-renderer at 19.3.0 everywhere they\nwere pinned at 19.2.3. CI's extra React job now covers 19.2 (the\nprevious minor) instead of 19.3, and the native job runs the installed\nReact like latest does.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01SHijwZ57GWD8EtGYd7WWry\n\n* ci: Pass the pinned previous-minor React through the matrix parameter\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01SHijwZ57GWD8EtGYd7WWry\n\n* ci: Keep the React Native job on React 19.2.3, which RN 0.86 pairs with\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01SHijwZ57GWD8EtGYd7WWry\n\n* chore: Regenerate standalone example lockfiles for React 19.3.0\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01SHijwZ57GWD8EtGYd7WWry\n\n* ci: Cover the previous React minor in the native job instead of a separate job\n\nBoth jobs installed React 19.2.3, so the native job now also runs the\nper-minor ReactDOM suites, dropping one job per pipeline.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01SHijwZ57GWD8EtGYd7WWry\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-07T23:04:46Z",
          "tree_id": "94c62e65a8feb652c0e8cdb146446ac7357f7208",
          "url": "https://github.com/reactive/data-client/commit/6ed4f01feefc9c3e8b0831f359db74553fef624b"
        },
        "date": 1791414530634,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 151,
            "range": "±0.94%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d35253a942df0c31e40dc6d9a07b0e5717318a7",
          "message": "internal: Default GitHub Actions tokens to read-only (#4271)\n\n* internal: Default GitHub Actions tokens to read-only\n\nEvery workflow now sets top-level contents: read. Jobs that write\n(benchmark result pushes and reviews, bundle size comments, releases)\ndeclare their own permissions, so gates and reusable workflows no longer\ninherit write scopes.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01FkN6kekrEGTUVwjWuJSKiP\n\n* internal: Keep the write token out of benchmark PR code\n\nBenchmark jobs run PR code with a write-scoped token, so don't persist\nit in .git/config; github-action-benchmark passes its own token to git.\nDrop the rule sentence restating GitHub's reusable workflow behavior.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01FkN6kekrEGTUVwjWuJSKiP\n\n* internal: Keep the write token out of bundle size PR code\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01FkN6kekrEGTUVwjWuJSKiP\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-08T03:18:33Z",
          "tree_id": "7c2916d93cd5675a6696e4016f8eecf1c15ecb9e",
          "url": "https://github.com/reactive/data-client/commit/6d35253a942df0c31e40dc6d9a07b0e5717318a7"
        },
        "date": 1791429628075,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 150,
            "range": "±1.18%",
            "unit": "ops/sec",
            "extra": "84 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3c6564e3cfc6ec3b497374a4c3c359a4f161311",
          "message": "internal(website): Build the site with Docusaurus Faster (#4290)\n\n* internal(website): Build the site with Docusaurus Faster\n\nRspack, SWC and Lightning CSS minifiers, the MDX cross-compiler cache and\nSSG worker threads. JS keeps compiling with Babel so the React Compiler\nstill runs. A full four-locale build drops from 294s to 108s cold and 84s\nto 54s warm locally.\n\nThe SWC HTML minifier rewrites the homepage logo's inline `currentcolor`\nto `currentColor`, which React reported as a hydration mismatch; the SVG\nnow spells it that way. CI's cache key changes so Rspack's cache doesn't\ncarry the old webpack cache along.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EEuAfapYTo3F75pPjhm8xz\n\n* internal(website): Turn on every Faster flag but swcJsLoader via fasterByDefault\n\nFlags Docusaurus adds later turn on too, without listing each one. Also drop\n`start`'s webpack 4 OpenSSL workaround, which Rspack doesn't need.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EEuAfapYTo3F75pPjhm8xz\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-10T03:21:36Z",
          "tree_id": "4eb97813ab558d417b771e51c2d02beb1e5d25e2",
          "url": "https://github.com/reactive/data-client/commit/a3c6564e3cfc6ec3b497374a4c3c359a4f161311"
        },
        "date": 1791602750102,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 154,
            "range": "±1.06%",
            "unit": "ops/sec",
            "extra": "87 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0799aa6723d84b76239c534577fcffb479aa27c8",
          "message": "website: Work offline as an installed app (#4327)\n\n* website: Read pages offline\n\nA service worker keeps a copy of each page and file the site loads and\nanswers from it only when the network fails, so online visits always get\nthe deployed build. The web manifest gets a name and start URL so the\ninstalled site opens at its root.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Simplify offline worker registration and trim one at a time\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Keep only page files offline, one copy per page\n\nSkips media and data on the first-visit backfill, requests each page once\nper tab, stores pages without their query, and falls back to a normal\nrequest when navigation preload fails.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Keep the manifest scope explicit and register after a late load\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Fetch pages in browsers without navigation preload\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Count the landing page as kept offline\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Backfill the page a first visit landed on\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Use @docusaurus/plugin-pwa, only in the installed app\n\nThe installed site (or ?offlineMode=true) precaches the whole build and\nshows the plugin's refresh popup after a deploy. Browser tabs never load\nthe plugin's registration, so they get no service worker. A small\nswCustom serves pages offline under trailingSlash: false, which the\nplugin's lookup misses. Replaces the custom network-first worker.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Install each build as its own app, and find dotted pages offline\n\nThe manifest link moves to the plugin's pwaHead so it sits under each\nbuild's baseUrl (/next/, /es/), and its start_url, scope and icons are\nrelative to it, so installing from /next opens /next, the build with the\nworker. swCustom now tries every page path, including ones with a dot.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Clarify the PWA comments\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: cache pages under their served URL instead of a custom worker lookup\n\nRewrite precache entries like docs/intro.html to docs/intro so the PWA\nplugin's own offline lookup finds them, and precaching fetches the URL\nVercel serves rather than one it redirects.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Load static files from each build's own path\n\nThe /next/ and locale builds linked fonts, favicons and images at the site\nroot, outside their installed app's offline worker. Link them under the\nbuild's baseUrl instead, and leave /next/'s blog out of its precache since\nits blog links go to the root site.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n* website: Load the homepage's Agent Skills icon from the build's own path\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JWinBKW3mPyLScYiPD3j7S\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-12T21:55:05Z",
          "tree_id": "bf667ab34805bbfc3ae6a20c06aa181dfc53ad62",
          "url": "https://github.com/reactive/data-client/commit/0799aa6723d84b76239c534577fcffb479aa27c8"
        },
        "date": 1791842362677,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 153,
            "range": "±0.74%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4899d05731ad672cf17432ba603008a8c888169",
          "message": "pkg: Update build packages (major) (#4209)\n\n* pkg: Update build packages\n\n* pkg: Adapt build to Babel 8, webpack-dev-server 6, linaria 8\n\n- CI: run node_matrix on Node 22.18/24.11 (Babel 8 engines); limit full-app\n  tsc to TS 5.3 since linaria 8 types need TS 5.0+\n- babel-node 8 passes flags after the script to the script; move them first\n- Published packages accept @babel/runtime ^7.20.0 || ^8.0.0 so Babel 7 apps\n  keep deduping (output only uses helpers present in both)\n- declare fields assigned in constructors so Babel 8 doesn't emit\n  `this.x = void 0`\n- Example apps: engines node >=22.18.0; drop unused @linaria/shaker\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n* internal: Tidy Babel 8 CI follow-ups\n\n- Gate the full-app tsc on TS >= 5.0 (matching the linaria reason) instead of\n  the single 5.3 matrix entry\n- Drop the stale legacy-node npm comment in node_matrix\n- normalizr-redux engines match its Babel 8 babel-node script\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n* internal: Example engines match Babel 8's Node range\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n* internal: Next.js example engines match Babel 8's Node range\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n* internal: Restore libc fields in example lockfiles\n\nRegenerated with npm 11 so platform libc metadata stays intact.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n* internal: One Node floor for the Babel 8 toolchain; drop @types/babel__core\n\nRoot and remaining Babel 8 examples declare ^22.18.0 || >=24.11.0, and\n@types/babel__core goes since Babel 8 ships its own types.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n* internal: Point initialize skill at the root Node engines\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01NkGRqFawhBWCcgbgXZLtg4\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-13T22:26:31Z",
          "tree_id": "bba7ca5fe36c14e2c9c55d8855dbda46df2391ea",
          "url": "https://github.com/reactive/data-client/commit/b4899d05731ad672cf17432ba603008a8c888169"
        },
        "date": 1791930651169,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 151,
            "range": "±1.00%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d86525996f318ed5a4c80125e012d23b4426bfe8",
          "message": "pkg: Update all non-major dependencies (#4208)\n\n* pkg: Update all non-major dependencies\n\n* fix(react): Support React Native 0.87\n\nReact Native 0.87 removed InteractionManager, which the native useSuspense,\nuseFetch, useDLE, GCPolicy and IdlingNetworkManager used. Use\nrequestIdleCallback, which React Native always installs; the native GCPolicy\nand IdlingNetworkManager overrides are now redundant with the web ones.\n\nMap react-native/setup-env for jest (only exposed via package exports in\n0.87) and polyfill requestIdleCallback in the native jest environment.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0168AAhQCiVrG1C6JWvjQZUY\n\n* docs: Describe React Native idle scheduling accurately after InteractionManager removal\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0168AAhQCiVrG1C6JWvjQZUY\n\n* Revert \"docs: Describe React Native idle scheduling accurately after InteractionManager removal\"\n\nThis reverts commit 8b17a404dfb3ebaa3f2464fc24dfbe505c7c9db2.\n\n* Revert \"fix(react): Support React Native 0.87\"\n\nThis reverts commit 5122327368d288988b81ace07e71820a33c8f5e2.\n\n* pkg: Keep react-native at 0.86.2\n\nThe React Native 0.87 update needs code changes, so it moves to its own PR.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0168AAhQCiVrG1C6JWvjQZUY\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-13T23:52:53Z",
          "tree_id": "02fbc0567076dab3db3941ee71cbd887f3c93807",
          "url": "https://github.com/reactive/data-client/commit/d86525996f318ed5a4c80125e012d23b4426bfe8"
        },
        "date": 1791935825182,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 152,
            "range": "±1.06%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "bd0f31f5d2afc358ac868b80c703edb3579acfb1",
          "message": "pkg: Update `@anansi/cli` to v4 (#4356)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T01:46:36Z",
          "tree_id": "2dfafb2128c22579e61c7fafc67afe3cdd5ac0a0",
          "url": "https://github.com/reactive/data-client/commit/bd0f31f5d2afc358ac868b80c703edb3579acfb1"
        },
        "date": 1791942504722,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 250,
            "range": "±1.38%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f454bb428a84cfd0d9e624484a8110eaaddce865",
          "message": "pkg: Update `@anansi/eslint-plugin` to v2 (#4357)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T01:46:51Z",
          "tree_id": "86259b4752e1889cdfd28173eef9f2bfd3aea15e",
          "url": "https://github.com/reactive/data-client/commit/f454bb428a84cfd0d9e624484a8110eaaddce865"
        },
        "date": 1791942659989,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 150,
            "range": "±0.96%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad31756cbc57d27b051b5f3e451c029fdcaa04cd",
          "message": "pkg: Update validation packages (#4360)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T01:56:23Z",
          "tree_id": "1fc2c6264bc05fa0a8f1f0f808ee085668b2ce6c",
          "url": "https://github.com/reactive/data-client/commit/ad31756cbc57d27b051b5f3e451c029fdcaa04cd"
        },
        "date": 1791943229731,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 152,
            "range": "±1.36%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "f3be7db263b988b0a9e58fd76070286a20a7a4fb",
          "message": "pkg: Update actions/setup-node action to v7 (#4370)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T02:38:06Z",
          "tree_id": "a4f032f2f38bc374eee60b18ecc0422f9b85476f",
          "url": "https://github.com/reactive/data-client/commit/f3be7db263b988b0a9e58fd76070286a20a7a4fb"
        },
        "date": 1791945586272,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 154,
            "range": "±0.79%",
            "unit": "ops/sec",
            "extra": "87 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed7de64c3c5ecde940d0ae9c3198ec55ab31abfc",
          "message": "pkg(website): Update react-live to v5 and adopt its fixes (#4366)\n\n* pkg: Update `react-live` to v5\n\n* pkg(website): Adopt react-live v5 cleanups\n\nreact-live v5 gives its error boundary getDerivedStateFromError and stops\nemitting __self from sucrase, so the playground no longer needs to demote\nthose two console messages.\n\nDrop @docusaurus/theme-live-codeblock: no docs use live code blocks, and it\nbundled a second copy of react-live (v4) into every page with a code block.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019RCvGPJXB1cCWsppCh9yQE\n\n* internal(website): Tidy playground console demotion after react-live v5\n\nMatch React's caught-error log on its stable line (the 'component:' pattern\nno longer matched React 19's text), explain why a console patch is used, drop\nthe stale translate lock key, and cover the hook with a test.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019RCvGPJXB1cCWsppCh9yQE\n\n* internal(website): Test console demotion against React's real caught-error log\n\nThrow inside a real error boundary instead of copying React's text, cover\noverlapping previews, and match the single remaining pattern directly.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019RCvGPJXB1cCWsppCh9yQE\n\n* internal(website): Reuse ErrorBoundary in console demotion test\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019RCvGPJXB1cCWsppCh9yQE\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-14T02:44:35Z",
          "tree_id": "a10d3d532df4a38c655b4367166ae3a581f4c520",
          "url": "https://github.com/reactive/data-client/commit/ed7de64c3c5ecde940d0ae9c3198ec55ab31abfc"
        },
        "date": 1791946143153,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 151,
            "range": "±0.99%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4eb1c1efc3c85c4067e2c480a6a4878c90af7398",
          "message": "pkg: Update build packages (#4363)\n\n* pkg: Update build packages\n\n* pkg: Regenerate yarn.lock; hold rollup at 4.64.5\n\nrollup 4.64.6 is under a day old, so yarn's npmMinimalAgeGate quarantines\nit and Renovate's lockfile update failed.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01X9faGn9X1XtsnJoubudpnJ\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-13T23:05:58-04:00",
          "tree_id": "9c154e6005130061da30c39f2509916c158a6aaf",
          "url": "https://github.com/reactive/data-client/commit/4eb1c1efc3c85c4067e2c480a6a4878c90af7398"
        },
        "date": 1791947228700,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 141,
            "range": "±1.04%",
            "unit": "ops/sec",
            "extra": "80 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a50e3aa0aadda31b59b4adb63cbf3794f5ef170a",
          "message": "pkg: Update react to v19.3.1 (#4398)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-17T13:32:59Z",
          "tree_id": "92861b0ed44a36817cde0455a5f8a87592f6b3ee",
          "url": "https://github.com/reactive/data-client/commit/a50e3aa0aadda31b59b4adb63cbf3794f5ef170a"
        },
        "date": 1792244091867,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 150,
            "range": "±0.58%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c55890a6bb95958899ee2267d9acdbe2d1a4b63",
          "message": "pkg: Update react-native to 0.88 (#4401)\n\n* pkg: Update all non-major dependencies\n\n* pkg: Support React Native 0.88 in tests and CI\n\nTake react-native's jest aliases from @react-native/jest-preset instead of\ncopying them: 0.88 adds the exports-only react-native/react-private-interface\nentry, which the copied mapper resolved as a missing directory.\n\nReact Native 0.88 bundles the React 19.3 renderer, so the native job runs\nthe ReactNative suites on the installed React and only then downgrades to\n19.2.3 for the previous-minor ReactDOM suites.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01DtLiYpnhzjcWBNPipb6j8W\n\n* internal: Explain the native job's React 19.2 pin\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01DtLiYpnhzjcWBNPipb6j8W\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-17T19:15:18Z",
          "tree_id": "62c5193d1c28658fdd0334e7a34b1df759eb1961",
          "url": "https://github.com/reactive/data-client/commit/7c55890a6bb95958899ee2267d9acdbe2d1a4b63"
        },
        "date": 1792264759472,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 149,
            "range": "±0.95%",
            "unit": "ops/sec",
            "extra": "84 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "ecac998f03dcf5480bf5a90e7dcef6ba0886e7e5",
          "message": "pkg: Update build packages (#4406)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-18T13:16:58Z",
          "tree_id": "0dd428860f18ac902f904fd2bea6b98be6d3afab",
          "url": "https://github.com/reactive/data-client/commit/ecac998f03dcf5480bf5a90e7dcef6ba0886e7e5"
        },
        "date": 1792329559350,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 149,
            "range": "±0.59%",
            "unit": "ops/sec",
            "extra": "84 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8817f474d269b84cdc97c0fb40fdfd1bb4eb4dd7",
          "message": "pkg: Bump vulnerable packages from security audit (#4456)\n\nPatches body-parser, fast-uri, happy-dom, ip-address, launch-editor,\nserialize-javascript and undici in the yarn workspaces and the npm\nexample apps (github-app, todo-app).\n\n\nClaude-Session: https://claude.ai/code/session_01LPaw2xHUR1A23Jmfzu19sF\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-24T03:56:21Z",
          "tree_id": "1ad693937b728ebdfdb003525cf4a79dbffce364",
          "url": "https://github.com/reactive/data-client/commit/8817f474d269b84cdc97c0fb40fdfd1bb4eb4dd7"
        },
        "date": 1792814289692,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 246,
            "range": "±0.62%",
            "unit": "ops/sec",
            "extra": "91 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fff1ec59b048671d364e2964960b83d103972893",
          "message": "pkg: Update build packages (#4500)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T17:39:06Z",
          "tree_id": "d2100fa0385d2f6289df9068f4d7392673c9d1c0",
          "url": "https://github.com/reactive/data-client/commit/fff1ec59b048671d364e2964960b83d103972893"
        },
        "date": 1793122997501,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 150,
            "range": "±0.85%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "cbf0b2d1488594d0f31557557f4f7837ecc825de",
          "message": "pkg: Update all non-major dependencies (#4504)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T19:55:05Z",
          "tree_id": "2ea07d269a1720e0038ac011e010bba4c75bbbe6",
          "url": "https://github.com/reactive/data-client/commit/cbf0b2d1488594d0f31557557f4f7837ecc825de"
        },
        "date": 1793131176905,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 198,
            "range": "±0.60%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "a8ab1a6716ea7f5c1fc321acf005d31070f52e82",
          "message": "pkg: Update all non-major dependencies (#4510)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-29T05:24:21Z",
          "tree_id": "d60cabdb8d07a4464cc3a0aec987f622c794bddf",
          "url": "https://github.com/reactive/data-client/commit/a8ab1a6716ea7f5c1fc321acf005d31070f52e82"
        },
        "date": 1793251730925,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 147,
            "range": "±0.58%",
            "unit": "ops/sec",
            "extra": "83 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33d98f2637172ecda58364bd92ffcec76e656629",
          "message": "fix(endpoint): Show a re-added item once in a Collection (#4487)\n\n* fix(endpoint): Show a re-added item once in a Collection\n\nDeleting an item invalidates its entity but leaves its id in each Collection\nthat held it. Pushing (or unshifting) an item with the same id then appended a\nsecond copy of the id, so the list showed the item twice while All() counted it\nonce. push and unshift now drop an id already in the list before adding it, so\nthe item moves to the end or start.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Note the Collection re-add fix in the v0.19 post\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* fix(endpoint): Keep Collection push working when it holds null\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Regenerate Collection skill references\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* fix(endpoint): Keep Array push semantics; drop deleted ids before adding\n\npush and unshift append like Array.push() again. Before adding, a create\ndrops refs to deleted (INVALID) entities from the matching collections, so\nan item re-created with a deleted pk shows once.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* perf(endpoint): Only look for deleted refs of the items being added\n\nChecks each incoming item's pk before normalizing it, so a create into a\nlarge collection no longer scans every member when nothing was deleted.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* fix(endpoint): Keep Collection meta and skip id refs when dropping deleted refs\n\nDrop the deleted refs inside the merge, so the stored list keeps its meta\nand out-of-order responses still reorder. Ids passed as refs aren't\nprocessed, since normalize passes them through.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test(endpoint): Cover Collection create paths for deleted refs\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test(endpoint): Fix possibly undefined meta in Collection test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor(endpoint): Take deleted refs from the normalized output\n\nRecord which incoming items were deleted, then drop the refs normalize\nproduced for them, so the ref format lives in one place. Hoist the test\nmeta fixture and drop a test the Union deletion test already covers.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor(endpoint): Name deleted indexes and refs separately\n\nState that ArraySchema.normalize keeps one ref per input item, and test a\npush where a deleted item follows a live one.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test(endpoint): Share Collection push test state\n\nBuild the repeated todos lists and their meta with one helper, and drop a\ncall-site comment the helper's docblock already covers.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test(endpoint): Avoid immutable's Record in Collection test types\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* feat(normalizr): Add delegate.INVALID to the normalize delegate\n\nCollection compares getEntity() to delegate.INVALID instead of checking\nfor any symbol. With an older normalizr, which lacks it, push keeps its\nold behavior. Also drop deleted refs from ImmutableJS Lists, and test\nUnion, Values, remove, addWith, repeated ids and Invalidate in the same\nresponse.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* chore: Add delegate.INVALID to the playground editor types\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor: Share the pk-before-normalize step with Invalidate\n\nCollection's deleted-id check and Invalidate both find an input's pk\nwithout normalizing it. pkOf() gives both the rule EntityMixin.normalize\nuses (process() result, or the input when process() returns undefined).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor: Inline the deleted-id pk step again\n\npkOf() grew rdcEndpoint by 68 B in the bundle-size check: Invalidate and\nCollection both importing utils.js keeps webpack from concatenating it.\nKeep its behavior inline instead: like EntityMixin.normalize(), take the\npk from the input when process() returns undefined.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* fix(endpoint): Skip the deleted-id drop for Collection remove\n\nremove shares normalizeCreate. Dropping the deleted ref first left\nnothing for remove to remove, and an older response's reordered merge\nthen kept the ref: removeMerge(['10'], []) gave ['10'].\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor: Rename withoutRefs to CreateDropper\n\nLike CreateAdder and CreateMover, it derives a Collection from another.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor: Name the merge schema targetCollection\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* perf: List package entry files in sideEffects\n\nWith every file side-effect free, webpack skips each package's index\nand links app imports to the files that define them. When the library\nis in its own chunk, each of those files must stay addressable from\nthe app chunk, so webpack splits the package into several\nconcatenation groups and wraps the modules they share.\n\nListing only the entry files keeps webpack at the index, so it hoists\neach package into one group. Unused files are still dropped.\ntest-bundlesize: 112216 to 110669 B gzipped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test: Check that package entry files are listed in sideEffects\n\nA new subpath export missing from sideEffects still works, but makes\nbundles larger, and only test-bundlesize would show it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* ci: Build test-bundlesize without the webpack cache\n\ncompressed-size-action builds the PR, then the base branch in the same\ncheckout. The base build reused the PR build's webpack cache, which\ndoesn't see package.json changes like sideEffects, so the size comment\ncompared the PR against itself in part.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Measure the sideEffects change with webpack, rspack and Vite\n\nAdd it to the v0.19 blog with real numbers. The Object.hasOwn fallback\nin the entry files now runs in bundled apps, so the installation guide\nno longer gives it as an example of a missing polyfill.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Regenerate skill references for the installation guide\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Show the vendor-chunk sizes with PerfTable\n\nShorter sentences for why the change helped, and the changeset keeps\nto what users see.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* perf: Keep @data-client/react's index side-effect free\n\nIts index re-exports __INTERNAL__ as a namespace. Once the index is\nmarked side-effectful, Turbopack keeps that namespace and grows a\ntwo-page Next.js app by 172 B instead of saving 814 B. Without react,\nevery bundler measured gets smaller or stays the same.\n\nThe Object.hasOwn fallback in react's index is dropped again, so the\ninstallation guide keeps its polyfill example.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test: Keep discovering sideEffects packages, and check react's exception\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* pkg: List react's entry files in sideEffects, and record why\n\nreact's index now re-exports `__INTERNAL__` and core's values through\nside-effect-free local files, so Turbopack no longer keeps them once the\nindex is listed. Against react left out: webpack -472 B, rspack -360 B,\nVite 0, Turbopack +44 B, Next.js webpack -97 B.\n\nexamples/test-bundlesize/README.md records the reasons, the bundler\nversions validated and the numbers; packages/AGENTS.md points to it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Match packages/AGENTS.md sideEffects note to the measurements\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Record react's remaining Turbopack cost and unmeasured entries\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* refactor: Share the pk-before-normalize step with Invalidate again\n\npkOf() cost webpack 57-68 B while each package split into several\nconcatenation groups. With entry files in sideEffects each package is one\ngroup, and pkOf() measures about even on a two-page app: rspack +8 B,\nVite 8 -1 B, Turbopack -12 B (gzip).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* enhance: Collection re-add overrides only merge()\n\nmergeWithStore() already calls merge(), so the dropper needs one override.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Note how deletedIndexes skips Union refs\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test: Re-added id from an older response keeps its stored position\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* fix: Keep a re-added id when the newer stored list dropped it\n\nmergeWithStore() passes the incoming list first when the stored list is\nnewer, so drop a ref from the first list only when the second has it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-01T20:22:58Z",
          "tree_id": "a62721f0b6754f0e532b74a8b930f1e37762208f",
          "url": "https://github.com/reactive/data-client/commit/33d98f2637172ecda58364bd92ffcec76e656629"
        },
        "date": 1793564856718,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 154,
            "range": "±0.74%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6855822af2adcb024495a2394bcb7ce7bf7918ac",
          "message": "fix: Support Activity above DataProvider (#4593)\n\n* fix: Keep DataProvider working while hidden by <Activity>\n\nA hidden <Activity> runs Effect cleanup without unmounting. NetworkManager\ndropped responses that landed after cleanup(), and useEnhancedReducer dropped\nevery dispatch until its Effect ran again, so useSuspense() stayed suspended,\noptimistic updates never settled, controller.fetch() while hidden never\nresolved, and useSubscription() never resubscribed on show.\n\n- NetworkManager resolves responses that land after cleanup(); cleanupDate\n  is deprecated.\n- useEnhancedReducer drops dispatches after unmount only on React 16/17,\n  which warn about them; newer React ignores them itself.\n- NetworkManager drops a previous store's fetches when it is bound to a new\n  controller, so a remount with shared managers doesn't reuse them.\n\nFixes REACT-23\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Simplify Activity tests; document Manager init/cleanup under Activity\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs(blog): Note DataProvider in <Activity> fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Regenerate editor types and skill references; React-only Manager note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix: Resolve a response only into the store that fetched it\n\nA provider remounted with shared managers could get the unmounted store's\nlate response, which then settled the new store's fetch of the same key.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Framework-neutral NetworkManager.cleanup() doc\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Pass the dispatching store's controller into handleFetch; ignore legacy-only guard in coverage\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Announce NetworkManager.cleanupDate deprecation\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* test: Check the new store's fetch isn't settled by the old store's response\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Tighten remount test assertion; link NetworkManager docs\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Ignore handleFetch's fallback controller in coverage\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Drop late responses once a new store binds the NetworkManager\n\nhandleFetch() captures the bound controller and skips the response or\nerror when a remounted provider has bound a new one since. This replaces\nthe controller parameter, so overrides calling super.handleFetch(action)\n(as the docs show) stay safe. Covers late errors as well as responses.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Keep stale-store fetches and pre-reset responses out of the store\n\n- A FETCH dispatched through a store that a remounted provider replaced\n  still sends its request and resolves the caller, but its response no\n  longer lands in the new store.\n- The reducer drops a SET_RESPONSE whose fetch started before the last\n  reset. NetworkManager reads lastReset from committed state, which a\n  hidden <Activity> doesn't update, so a reset while hidden could be\n  undone by a response landing before show.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Inline NetworkManager's bound-store check to skip a closure per fetch\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* test: Expect React 16/17 to drop a fetch from the unmounted store\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Don't settle a fetch with a response to an older one\n\nNetworkManager.handleSet() now resolves the in-flight fetch only when the\nresponse's fetchedAt is at least the fetch's. A pre-reset response the\nreducer drops could otherwise settle a fetch started after the reset.\nAdds core unit tests for that, the stale-store fetch and the reducer's\nreset check, and mentions the reset behavior in the changeset.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Ignore a replaced store's reset in NetworkManager\n\nA RESET from a store that a remounted provider replaced no longer clears\nthe bound store's in-flight fetches, which would otherwise never settle.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Say which fetchedAt controller.resolve() needs\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Word the resolve() rule around requests sent, not fetches\n\nA fetch deduped onto an in-flight request shares that request's\nresponse, so the rule is about requests sent after the response's own.\nThe replaced-store reset test also checks the reset reaches its store.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: State the resolve() ordering in terms of fetchedAt\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Tighten the controller.resolve() fetchedAt note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* test: Reuse action creators and share remount setup in the Activity tests\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* test: Share the DataProvider tree between Activity test helpers\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Frame the change as supporting Activity above DataProvider\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Keep recommending DataProvider at the root\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* internal: Add the PR #4593 diagram (removed in the next commit)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* feat!: Manager.cleanup() no longer means the store is gone\n\nMark the Manager lifecycle change as breaking: a changeset, a v0.19\nmigration section, Manager docs and skill guidance (start timers and\nconnections in init()), and a clock-manager eval.\n\nAdd why-comments for the old cleanupDate and dispatch-drop behavior\n(React 16/17 unmount warning, #1085). Fix docs that assumed cleanup()\nends the store: the cross-tab example opens its channel in init(), and\nNetworkManager.clear()/clearAll() say their promises no longer settle.\n\nRemove the PR diagram; the PR links it by commit.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Fix generated types and the cross-tab example type check\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Address review of the Manager lifecycle change\n\nThe README StreamManager connects in init(), clearAll()/clear() docs say\nthey don't settle promises, the cleanupDate history moves to cleanup(),\nand the websocket eval expects the socket to open in init().\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Describe Manager cleanup() as a pause\n\nRewrite the Manager init()/cleanup() docs around the new invariants: the\nstore keeps applying actions while paused, and a new controller means a\nnew store. Add a NetworkManager cleanup() section on which responses\ncount, and say what hiding a DataProvider pauses.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix: Shrink NetworkManager's replaced-store handling\n\nOne check at the top of the middleware passes a replaced store's actions\non, instead of separate FETCH and RESET checks and still-bound checks on\nevery response. A late response resolves into the store that started it;\nthat store's middleware no longer reaches the shared fetches. A replaced\nstore's fetch is no longer sent, like any action to a store that is gone.\n\nDocs: Manager init()/cleanup() follow the Effect lifecycle; fix the\nNetworkManager cleanup() wording and say replaced-store promises never\nsettle.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* feat!: Remove NetworkManager.cleanupDate\n\nNothing reads it since responses after cleanup() are resolved, so remove\nit now instead of in a later release. The changeset and the v0.19\nmigration guide note the removal.\n\nSay \"unmounted store using the same manager\" instead of \"replaced\nstore\". Add tests: an unmounted store's response can't settle the new\nstore's fetch, and an error for a fetch started before a reset is\ndropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Split the Manager remount sentence; reuse bind() in the reset error test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Prefer DataProvider above Activity\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Say when Activity sits above DataProvider\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Tighten Manager lifecycle wording\n\nOne term per concept (Managers pause/resume; fetch, not request),\nresolve the 'store stops' vs 'store keeps applying actions' conflict,\nmove NetworkManager's reset and controller rules under middleware,\nreplace 'keep state' with 'Don't reset state ... in cleanup()', and\nnote init(state) gets the initial state even on resume.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* test: Cover StrictMode remounts and late responses after unmount\n\nGuards what cleanupDate used to protect (#1085, #2096): a response after\na real unmount logs no errors (React 16/17 run in CI), and StrictMode's\ndouble render and Effects keep NetworkManager on the store that renders.\n\nAlso: Vue-safe Manager lifecycle wording, 'now' passes actions in the\nchangeset/blog, and the real reason NetworkManager.cleanup() stops nothing.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Per-framework Manager init/cleanup wording; clearer late-response test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-06T20:56:21Z",
          "tree_id": "9954ab56d7bb3064c8c2491bf3a491855b7068b8",
          "url": "https://github.com/reactive/data-client/commit/6855822af2adcb024495a2394bcb7ce7bf7918ac"
        },
        "date": 1793998693049,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 194,
            "range": "±0.72%",
            "unit": "ops/sec",
            "extra": "90 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "a81df72907e7fd84e25a233121a9a2b72ec0d819",
          "message": "fix(vue, img): Fix Node entry points, and check every package's entry points in CI (#4617)\n\n* fix(vue): Load @data-client/vue/test from Jest and Node\n\n`require` pointed at dist/test/index.js, which was never built, and Node\n`import` went to node.mjs, which re-exports the main entry. The CommonJS\nbuild now emits dist/test.js beside dist/index.js in one Rollup build, so\nboth share the chunk holding the injection keys, and test.node.mjs gives\nNode `import` the same file.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* fix(img): Add an exports map so Node import gets the ESM build\n\nSame shape as use-enhanced-reducer's: types, react-native and default go\nto lib/, require goes to the CommonJS dist/.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Check published package entry points in CI\n\n`yarn check:package-exports` packs every published package, then runs\npublint, arethetypeswrong, and a Node import()/require() of each exports\nsubpath compared against its ESM build. The new CircleCI package-exports\njob runs it. It catches the use-enhanced-reducer Vitest 2 bug, the missing\nimg exports map, and the broken @data-client/vue/test entry.\n\nAllowed: CommonJS consumers get ESM-format types (every package with an\nexports map), and ESM-only subpaths with no require condition.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Check out the repo in package-exports so prepack finds skills\n\nCI failed because the react and vue prepack copies skills from .agents/,\nwhich setup's workspace leaves out; the job now checks out first. The\nscript prints yarn's output when packing fails, allows FalseESM only on\nexports subpaths with a require condition, and finds require conditions\nby key rather than by text.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Pack in dependency order, and build normalizr on pack\n\nFrom a clean tree (what CI's setup leaves), packing failed: normalizr\nbuilt only on prepublishOnly, so `yarn pack` shipped it without lib/ or\ndist/, and core and react bundle a dependency's lib/ that its own prepack\nbuilds. normalizr now builds on prepack like the other packages, and the\ncheck packs topologically.\n\nThe types allowances share one predicate that reads only top-level\n`require` conditions and never allows an unattributed FalseESM; a failed\npack prints yarn's error message.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Check out beside the project in package-exports\n\nCircleCI's checkout refuses ~/project once the relevance flags are\nrestored into it, so the job checks out to ~/repo and copies .agents/\ninto the attached workspace.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Ignore Node's CommonJS interop names in the export comparison\n\nOn Node 26 (CI), `export *` from a CommonJS module passes its\n`module.exports` name on, so graphql's and rest's ESM builds listed an\nexport `require()` doesn't have. Both sides now skip `__esModule` and\n`module.exports`; P4 still fails the check on Node 26.\n\nCJSResolvesToESM is again allowed only when a subpath has no `require`\ncondition at any depth (FalseESM keeps the top-level one), the types-gap\ncomment sits with that predicate, and a failed pack prints yarn's output\nonce.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Simplify the package-exports check\n\nUse Rollup's default output names for the vue CommonJS build, copy the\nwhole checkout into the CI workspace without replacing its files, and\nallow publint's types-format warning only on subpaths with a require\ncondition.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Allow publint's types-format warning only for the require condition\n\npublint reports which condition's types have the wrong format; allow only\n'require', the CommonJS-types gap, rather than any subpath that has a\nrequire condition.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Also scope publint's allowance to subpaths with a require condition\n\nMatches the FalseESM allowance, which shares the new helper.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Split the package-exports check into named steps\n\nThe top level now reads as the steps (pack, unpack, check each); one\nfunction owns which publint messages are allowed, like\nisAllowedTypesProblem for arethetypeswrong; report() returns whether the\ncheck passed instead of setting a global; checkNode takes its loaders.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Drop the Vitest 2 eval's separate normalizr build\n\nnormalizr now builds on prepack, so yarn pack builds it like the others.\nAlso note why the entry-point check runs every check before combining.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Explain the Vitest 2 eval's types build and pack order separately\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Simplify the package-exports check further\n\n- Select published packages with yarn's --no-private, like release does,\n  instead of a hand-built --include list.\n- Drop the module fallback for packages with no exports map: publint's\n  HAS_MODULE_BUT_NO_EXPORTS already fails them.\n- Pass the tarball Buffer to arethetypeswrong without copying it.\n- Drop vue's isExternal cases for ../index.js, which no source imports;\n  the shared CommonJS build is how entries share the injection keys now.\n- Drop a CI step comment that restated the script header.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n* internal: Read package manifests as utf8 in the package-exports check\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC58minXrVY2chwchj\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-07T16:39:06Z",
          "tree_id": "f91e915f7b37959cd02bc3864fb0f8155186bb7a",
          "url": "https://github.com/reactive/data-client/commit/a81df72907e7fd84e25a233121a9a2b72ec0d819"
        },
        "date": 1794069823101,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 148,
            "range": "±1.01%",
            "unit": "ops/sec",
            "extra": "83 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "855778f93c15b746849a56749b4d05c2402f47f4",
          "message": "enhance(core): Explain skipped optimistic updates once in development (#4616)\n\n* enhance(core): Explain skipped optimistic updates once in development\n\nWhen getOptimisticResponse() throws or returns a value its schema can't\nnormalize (most often an Entity without its primary key), the console\nerror now names the optimistic update and the fix, and is logged once\nper mutation instead of on every store update.\n\nDocs and the data-client-rest skill say partial Entity responses merge\nwith the cached entity and only need the primary key, and show how to\nread the key from the snapshot when args lack it.\n\nEval for bulletproof-react migration problem P11: the \"partial\nresponses\" tests in integration-optimistic-endpoint.web.tsx.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* docs(blog): Link #4616\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Address review of the skipped optimistic update message\n\n- One message for thrown and unnormalizable optimistic values, with the\n  primary key named as a common cause, so the try/catch is unchanged\n- Long message text is development only; production keeps\n  \"Error processing\"\n- Docs, skill and changeset say what users see in production too\n- Test the documented { id: user.id, ...body } pattern\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* fix(core): Reuse one optimistic action when a fetch is reduced again\n\nReact 18 StrictMode re-runs reducers, and DevToolsManager reduces each\naction into its own state. Each run of fetchReducer created a new\noptimistic action, so a failed optimistic update was reported once per\ncopy. fetchReducer now keeps one optimistic action per fetch action.\n\nFound by the bulletproof-react migration e2e (React 18.3, StrictMode).\nThe eval now runs the missing-primary-key case with and without\nStrictMode, and a reducer test checks the reuse directly.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* internal(skills): Shorten the optimistic primary-key note in data-client-rest\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Shorten the skipped optimistic update message\n\nTwo lines name the endpoint, that the UI waits for the server, and the\nlikely cause, followed by the original error. The schema dump is left\nout for optimistic failures in development.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* internal(skills): Name each Entity's key and the return shape in the optimistic note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Dedupe skipped optimistic reports in one dev-only place\n\n- Key the once-only report on endpoint key and fetch time, which stay\n  the same when React StrictMode or DevToolsManager re-create the\n  optimistic action, so fetchReducer no longer caches actions in\n  production\n- Message names the fix (read the key with snap.get() or\n  snap.getResponse()) and links the docs\n- Skill note reads the entity from getResponse().data\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* docs: Say the skipped optimistic message gives the likely fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Name a working snapshot call in the skipped optimistic message\n\nTest the once-per-fetch report in core, where React 19 CI doesn't re-create actions.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Forget an optimistic failure report when its fetch resolves\n\nKeeps dev-only tracking bounded by in-flight fetches instead of the session.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Point the skipped optimistic hint at a read endpoint with its args\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Cap dev-only optimistic report tracking instead of clearing on response\n\nClearing on response missed resets and stale DevToolsManager re-applies, and\nadded a check to every response. A size cap stays on the error path.\nThe hint now shows a concrete snapshot read, matching the docs example.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* enhance(core): Evict the oldest optimistic report instead of clearing all\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* internal(core): Test that recent optimistic reports stay deduped past the cap\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n* internal(core): Pin the 100-entry report window in the test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAy299E75fMK3f82QV\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-07T16:40:11Z",
          "tree_id": "c46d4de37833a655f865a15551b126ff30a35f29",
          "url": "https://github.com/reactive/data-client/commit/855778f93c15b746849a56749b4d05c2402f47f4"
        },
        "date": 1794069920593,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 169,
            "range": "±0.57%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "77c9e2fc66b9e68f3a0ff9f033aaef2f279aae5c",
          "message": "pkg: Update react-native packages (#4632)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-08T04:57:27Z",
          "tree_id": "5f435daa57667b459abce435e736e48550b954d4",
          "url": "https://github.com/reactive/data-client/commit/77c9e2fc66b9e68f3a0ff9f033aaef2f279aae5c"
        },
        "date": 1794114126967,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 152,
            "range": "±0.82%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da37661de7d1f3106426204f65119e37554cb040",
          "message": "pkg: Update build packages (#4631)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-08T04:57:50Z",
          "tree_id": "0f850f89f037d476f6de31d6de06b673a98de94c",
          "url": "https://github.com/reactive/data-client/commit/da37661de7d1f3106426204f65119e37554cb040"
        },
        "date": 1794114189564,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 262,
            "range": "±0.95%",
            "unit": "ops/sec",
            "extra": "90 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "528e8bb0ccedd30945a85156d4721048431f9860",
          "message": "pkg: Update all non-major dependencies (#4633)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-08T05:07:40Z",
          "tree_id": "dab0242d9d119bceed7eaa3cb5188b50275b278e",
          "url": "https://github.com/reactive/data-client/commit/528e8bb0ccedd30945a85156d4721048431f9860"
        },
        "date": 1794114751238,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 153,
            "range": "±0.53%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb708669643096f22d691a991b681689cd6a124d",
          "message": "pkg: Update all non-major dependencies (#4682)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-13T01:55:39Z",
          "tree_id": "9f29d7bad57eb0a6525f284e16b7128a434693d4",
          "url": "https://github.com/reactive/data-client/commit/eb708669643096f22d691a991b681689cd6a124d"
        },
        "date": 1794535082563,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 219,
            "range": "±0.59%",
            "unit": "ops/sec",
            "extra": "87 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "5bee7b11f95a8ea927ebb6699b05003025fc68e2",
          "message": "pkg: Update build packages (#4683)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-13T02:16:23Z",
          "tree_id": "bba0ccf6d9d8a2c97b0c160d1601c7c1cd384c44",
          "url": "https://github.com/reactive/data-client/commit/5bee7b11f95a8ea927ebb6699b05003025fc68e2"
        },
        "date": 1794536291191,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 244,
            "range": "±0.94%",
            "unit": "ops/sec",
            "extra": "90 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "008d874bb0a27969eb7cef11ad2f8927b790782a",
          "message": "pkg: Update validation packages (#4685)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-13T02:16:37Z",
          "tree_id": "4ef07bf69631a774a02b847a40d2c79b6bc4faa8",
          "url": "https://github.com/reactive/data-client/commit/008d874bb0a27969eb7cef11ad2f8927b790782a"
        },
        "date": 1794536497822,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 264,
            "range": "±0.68%",
            "unit": "ops/sec",
            "extra": "91 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "00b129c50515246826078b1285c3bd38d94a5f3d",
          "message": "internal: Publish new version (#4020)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T21:23:51Z",
          "tree_id": "f6cc87661e709a332d8b098ab48c69a5f6ab806e",
          "url": "https://github.com/reactive/data-client/commit/00b129c50515246826078b1285c3bd38d94a5f3d"
        },
        "date": 1795037143206,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 151,
            "range": "±0.59%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e42275b74993278739dd9da4c709bbdce55e3cb",
          "message": "pkg: Update all non-major dependencies (#4708)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-19T10:20:50Z",
          "tree_id": "2dcb4adfe612ee0e83d82e8e26847c00ce306ecd",
          "url": "https://github.com/reactive/data-client/commit/5e42275b74993278739dd9da4c709bbdce55e3cb"
        },
        "date": 1795083771043,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 152,
            "range": "±0.73%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "df0e60adee76733be219a5c834ad747569ef7aca",
          "message": "pkg: Update validation packages (#4715)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-26T10:49:46Z",
          "tree_id": "df5e622a5755cef19d61456c27f0f7f7cd20d6c8",
          "url": "https://github.com/reactive/data-client/commit/df0e60adee76733be219a5c834ad747569ef7aca"
        },
        "date": 1795690305127,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 153,
            "range": "±0.94%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "efeb59316a3a49d8579a1e385e79fa1c8570c702",
          "message": "pkg: Update build packages (#4716)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-26T10:55:55Z",
          "tree_id": "55d877a94944fea54a9946dfd26c4d2fad0b3adb",
          "url": "https://github.com/reactive/data-client/commit/efeb59316a3a49d8579a1e385e79fa1c8570c702"
        },
        "date": 1795690666973,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 194,
            "range": "±0.89%",
            "unit": "ops/sec",
            "extra": "91 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "da79b187f470b527d260c6eca855ec955d993620",
          "message": "internal: Publish new version (#4719)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-29T23:35:38Z",
          "tree_id": "2eff9bc9ce3a88e74b571c39c2fbb88dc625c99b",
          "url": "https://github.com/reactive/data-client/commit/da79b187f470b527d260c6eca855ec955d993620"
        },
        "date": 1795995445659,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 195,
            "range": "±0.51%",
            "unit": "ops/sec",
            "extra": "91 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34028ee58fb3ab5bc57352fcb332e075d1cae419",
          "message": "pkg: Update `tar` to v8 [SECURITY] (#4724)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T17:19:08Z",
          "tree_id": "b3d0e5d76e1b424aa64fe920925069378602c8e5",
          "url": "https://github.com/reactive/data-client/commit/34028ee58fb3ab5bc57352fcb332e075d1cae419"
        },
        "date": 1796236103677,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 150,
            "range": "±0.92%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6234d79778ebf6964449bdcb29e625f393c26f6",
          "message": "pkg: Fix security audit dependencies (#4732)\n\nClear the open security-audit findings with lockfile bumps where parent\nranges already allow the patched release. Raise three resolutions where\na parent pins a vulnerable version: DOMPurify, editorconfig's minimatch,\nand sockjs's websocket-driver.\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-12-09T18:16:55Z",
          "tree_id": "76eb9e6f02a3721073f1d320117f8a31996c52f3",
          "url": "https://github.com/reactive/data-client/commit/b6234d79778ebf6964449bdcb29e625f393c26f6"
        },
        "date": 1796840342498,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 257,
            "range": "±1.10%",
            "unit": "ops/sec",
            "extra": "89 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66414cd262746767829959c7b9a94fd49c1a5168",
          "message": "pkg: Update build packages (#4738)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T14:34:38Z",
          "tree_id": "d9d320c5c8cb579a98e915944ac2795114f69c1f",
          "url": "https://github.com/reactive/data-client/commit/66414cd262746767829959c7b9a94fd49c1a5168"
        },
        "date": 1797345400493,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 154,
            "range": "±0.72%",
            "unit": "ops/sec",
            "extra": "87 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "e7b9303d0557454bb88352d843c3309f49867a32",
          "message": "pkg: Update validation packages (#4739)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T14:42:53Z",
          "tree_id": "c8ed08c1289d8cbcac84becd6c58b708363baa15",
          "url": "https://github.com/reactive/data-client/commit/e7b9303d0557454bb88352d843c3309f49867a32"
        },
        "date": 1797346069325,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 169,
            "range": "±0.76%",
            "unit": "ops/sec",
            "extra": "86 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e621704f1654e9b172f72acf1578ffe4c8bf6391",
          "message": "internal: Publish new version (#4735)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T15:46:33Z",
          "tree_id": "3ce9ac22f91cce11ccfc6e0d8f57d57b4ff915d2",
          "url": "https://github.com/reactive/data-client/commit/e621704f1654e9b172f72acf1578ffe4c8bf6391"
        },
        "date": 1797349697610,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 251,
            "range": "±1.03%",
            "unit": "ops/sec",
            "extra": "89 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b306ed59c284cc8529a5ea8e64570130970607c",
          "message": "pkg: Update all non-major dependencies (#4717)\n\n* pkg: Update all non-major dependencies\n\n* internal: Regenerate Playground editor types\n\n* pkg: Update example Data Client dependencies to 0.19.3\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>",
          "timestamp": "2026-12-15T16:09:47Z",
          "tree_id": "207e4fb009e09910608bda13f386bea28273974c",
          "url": "https://github.com/reactive/data-client/commit/7b306ed59c284cc8529a5ea8e64570130970607c"
        },
        "date": 1797351101492,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 151,
            "range": "±0.86%",
            "unit": "ops/sec",
            "extra": "85 samples"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b77f8f590cc68e33af771d93eef196d5287b8bc",
          "message": "pkg: Update build packages (#4746)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T05:47:23Z",
          "tree_id": "cb5997fdd0a0538110b3c7c99d418cace3e2fb1d",
          "url": "https://github.com/reactive/data-client/commit/9b77f8f590cc68e33af771d93eef196d5287b8bc"
        },
        "date": 1797573147843,
        "tool": "benchmarkjs",
        "benches": [
          {
            "name": "setOneEntity in 10k entity store",
            "value": 268,
            "range": "±0.49%",
            "unit": "ops/sec",
            "extra": "92 samples"
          }
        ]
      }
    ]
  }
}