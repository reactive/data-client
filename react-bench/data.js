window.BENCHMARK_DATA = {
  "lastUpdate": 1797573255571,
  "repoUrl": "https://github.com/reactive/data-client",
  "entries": {
    "Benchmark React": [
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
          "id": "57b2f975c81e9fa9d4d9d2f36dbc93e719549e05",
          "message": "demo(benchmark-react): collapse outer/inner loops into convergent single-page mode (#3812)\n\nTiming scenarios (navigation + mutation) now run on a single page load\nwith adaptive convergence instead of reloading the page per outer round.\nEach sub-iteration produces one sample and convergence is checked inline,\neliminating page-reload overhead for ~3x faster runs with tighter CIs.\n\n- Add CONVERGENT_CONFIG with per-size warmup/measurement/target settings\n- Add runScenarioConvergent() with inline stat-sig convergence\n- Extract shared helpers (setupBenchPage, runPreMount, runIteration,\n  classifyAction) to eliminate duplication between both runner paths\n- Add periodic GC (every 15 iterations) to prevent heap pressure\n- Fix tracing index to fire early so early convergence doesn't skip it\n- Memory and ref-stability scenarios unchanged (need clean page / single run)\n- Update README methodology and measured results tables\n\nMade-with: Cursor",
          "timestamp": "2026-03-22T19:34:35-04:00",
          "tree_id": "7d65715c38afbdc77dc9e16b0b5ff255d403d7c6",
          "url": "https://github.com/reactive/data-client/commit/57b2f975c81e9fa9d4d9d2f36dbc93e719549e05"
        },
        "date": 1774222615655,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 169.49,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 46.95,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 400,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.52,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.14,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 109.89,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 48.54,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 317.54,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 434.78,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 212.86,
            "range": "± 6.3%",
            "unit": "ops/s"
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
          "id": "7d1363be1e5f6913e52ac874789882ff6ea01504",
          "message": "pkg: Update `typescript` to v6.0.2 (#3814)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-23T18:50:35-04:00",
          "tree_id": "2e3fa17dcd61aad37ad3b22c187da241ead6409b",
          "url": "https://github.com/reactive/data-client/commit/7d1363be1e5f6913e52ac874789882ff6ea01504"
        },
        "date": 1774306371027,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 178.57,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.86,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 476.19,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 392.31,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.05,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 370.37,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 400,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.56,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 101.02,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 48.08,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 322.58,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 454.55,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 227.27,
            "range": "± 3.9%",
            "unit": "ops/s"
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
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "distinct": true,
          "id": "b75d858b04bd31fdadaee925694f37c78432ab44",
          "message": "demos(benchmark-react): baseline should also use resources",
          "timestamp": "2026-03-23T18:56:11-04:00",
          "tree_id": "c48c87c09ad56b8468e8af2577ec638c9d906ca0",
          "url": "https://github.com/reactive/data-client/commit/b75d858b04bd31fdadaee925694f37c78432ab44"
        },
        "date": 1774306708166,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 166.67,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 40.82,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 400,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 393.52,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.25,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.58,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 85.47,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 43.48,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 285.71,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 408.33,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 208.42,
            "range": "± 4.4%",
            "unit": "ops/s"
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
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "distinct": true,
          "id": "e6f05d727bc755369050a9f2df9c1fbbc1fed814",
          "message": "docs: Improve benchmark explanation clarity",
          "timestamp": "2026-03-23T18:56:31-04:00",
          "tree_id": "61dc43a7731808f8dc4d0e8da4542145991f47d5",
          "url": "https://github.com/reactive/data-client/commit/e6f05d727bc755369050a9f2df9c1fbbc1fed814"
        },
        "date": 1774306844880,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 173.93,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 45.05,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 513.16,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 454.55,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.75,
            "range": "± 1.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 416.67,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 384.62,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.24,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 107.53,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 50.77,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 307.77,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 384.62,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 232.56,
            "range": "± 5.6%",
            "unit": "ops/s"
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
          "id": "b3b1b618c61f6d8b09237714195400c06c3b7ba7",
          "message": "pkg: Switch from @js-temporal/polyfill to temporal-polyfill (#3815)\n\ntemporal-polyfill is 60% smaller (19.8 KB vs 51.9 KB gzip), same spec\ncompliance, and avoids JSBI. Website playground now uses native Temporal\nAPI when available (Chrome/Firefox/Edge) with polyfill fallback for\nSafari and older browsers.\n\nMade-with: Cursor",
          "timestamp": "2026-03-24T17:48:14-04:00",
          "tree_id": "be65be9d448f776575a0203e360c5ef5b9a17f8c",
          "url": "https://github.com/reactive/data-client/commit/b3b1b618c61f6d8b09237714195400c06c3b7ba7"
        },
        "date": 1774389037954,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 166.67,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.86,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 454.55,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 417.39,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.25,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.03,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 90.5,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 47.62,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 312.5,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 357.14,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 204.08,
            "range": "± 5.0%",
            "unit": "ops/s"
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
            "email": "me@ntucker.me",
            "name": "Nathaniel Tucker",
            "username": "ntucker"
          },
          "distinct": true,
          "id": "85c9ce31ef45d77fa0c37a7628c564fcc8286d69",
          "message": "internal: Improve bench precision",
          "timestamp": "2026-03-25T08:57:09-04:00",
          "tree_id": "c716085838823417fff829c5670a52758b1a5658",
          "url": "https://github.com/reactive/data-client/commit/85c9ce31ef45d77fa0c37a7628c564fcc8286d69"
        },
        "date": 1774443583644,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 186.93,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 44.25,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 444.66,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.51,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 384.62,
            "range": "± 11.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.29,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 101.01,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 45.45,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 263.16,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 434.78,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 232.56,
            "range": "± 3.4%",
            "unit": "ops/s"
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
          "id": "869f28fc651ca5e8b0f935089fc0b8d8ce8585cb",
          "message": "fix(normalizr): Add entity depth limit to prevent stack overflow in denormalization (#3823)\n\n* fix(normalizr): Add entity depth limit to prevent stack overflow in denormalization\n\nLarge bidirectional entity graphs (e.g., Department → Building → Department)\nwith thousands of unique entities cause RangeError: Maximum call stack size\nexceeded during denormalization. The existing same-pk cycle detection doesn't\nhelp because every entity in the chain has a unique pk.\n\nAdd a depth counter (limit 128) at the entity boundary in unvisit. Entities\nbeyond the limit are returned via createIfValid without resolving nested\nschema fields. A console.error is emitted once per denormalize call in dev mode.\n\nBenchmarked with no measurable regression on denormalizeLong (~538 ops/sec\nbefore and after, well within 1-3% run-to-run variance).\n\nCloses #3822\n\nMade-with: Cursor\n\n* test: Improve depth limit coverage for #3822\n\nExpand bidirectional entity graph tests to cover uncovered branches in\ndepthLimitEntity: missing entity at depth boundary, validation failure\nat depth limit, console.error assertion, MemoCache truncation behavior,\nand full resolution within the limit.\n\nMade-with: Cursor\n\n* internal: Include transitive deps in changeset\n\n* internal: Test coverage",
          "timestamp": "2026-03-26T18:33:25-04:00",
          "tree_id": "0149816c8b1ee7ffc09aa2bfa6d99386839ad727",
          "url": "https://github.com/reactive/data-client/commit/869f28fc651ca5e8b0f935089fc0b8d8ce8585cb"
        },
        "date": 1774564547517,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 175.44,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.19,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.76,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 370.37,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 363.76,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.35,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 99.02,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 49.75,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 277.78,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 212.77,
            "range": "± 8.5%",
            "unit": "ops/s"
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
          "id": "be9c53156fdea8c7476c5c0c727e73adcca8ea99",
          "message": "feat(normalizr): Add configurable maxEntityDepth on Entity (#3834)\n\nAllow per-Entity configuration of the denormalization depth limit via\n`static maxEntityDepth`. This lets users lower the limit (default 128)\non entities that participate in deep bidirectional relationships,\nwithout requiring any provider or controller configuration.\n\nThe depth check in `getUnvisit()` now reads `schema.maxEntityDepth`\nwith a fallback to the existing 128 default.\n\nMade-with: Cursor",
          "timestamp": "2026-03-29T14:52:59-04:00",
          "tree_id": "17d2a1eb3ddd74a2c9b8321c513a27ac4ccee6b7",
          "url": "https://github.com/reactive/data-client/commit/be9c53156fdea8c7476c5c0c727e73adcca8ea99"
        },
        "date": 1774810507094,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 181.82,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 48.79,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 48.54,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 339.08,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 416.67,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.35,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 93.03,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 54.95,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 303.03,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 416.67,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 232.56,
            "range": "± 5.2%",
            "unit": "ops/s"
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
          "id": "63633c714b5c041e04891255683e5a899c3d3f22",
          "message": "feat: add Lazy schema for deferred relationship denormalization (#3829)\n\n* feat: add Lazy schema class for deferred relationship denormalization\n\nIntroduces schema.Lazy(innerSchema) that:\n- normalize: delegates to inner schema (entities stored normally)\n- denormalize: no-op (returns raw PKs unchanged)\n- .query getter: returns LazyQuery for use with useQuery()\n\nLazyQuery resolves entities lazily:\n- queryKey: delegates to inner schema if it has queryKey, otherwise passes through args[0]\n- denormalize: delegates to inner schema via unvisit (full entity resolution)\n\nNo changes needed to EntityMixin or unvisit - Lazy.denormalize as no-op\nmeans the existing denormalize loop works without any special handling.\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* test: add comprehensive tests for Lazy schema\n\nTests cover:\n- Normalization: inner entities stored correctly through Lazy wrapper\n- Denormalization: Lazy field leaves raw PKs unchanged (no-op)\n- LazyQuery (.query): resolves array of IDs, delegates to Entity.queryKey,\n  handles missing entities, returns empty for empty IDs\n- Memoization isolation: parent denorm stable when lazy entity changes\n- Stack safety: 1500-node bidirectional graph does not overflow\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* docs: add API documentation for Lazy schema\n\nDocuments the Lazy schema class including:\n- Constructor and usage patterns (array, entity, collection)\n- .query accessor for useQuery integration\n- How normalization/denormalization works\n- Performance characteristics\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* test: rewrite Lazy tests with full scenario coverage\n\nReplaced shallow tests with thorough scenario-based tests (27 total):\n\n- Round-trip: normalize API data → denormalize parent (Lazy stays raw) →\n  LazyQuery resolves to full entities with all fields checked\n- Mixed schema: non-Lazy Manager resolves alongside Lazy buildings on\n  same entity; verified instanceof, field values, paths\n- Dependency tracking: parent paths include Manager but exclude Building;\n  LazyQuery paths include Building PKs but exclude Department\n- LazyQuery edge cases: subset IDs, empty array, missing entity IDs\n  filtered out, single Entity delegation via Building.queryKey\n- Memoization isolation: parent ref equality preserved when Building\n  changes; LazyQuery result updates when entity changes; ref equality\n  maintained on unchanged state\n- Nested Lazy: resolved Building still has its own Lazy rooms as raw IDs;\n  second-level LazyQuery resolves Room entities\n- Bidirectional Lazy: 1500-node chain no overflow; step-through resolution\n  verifying each level's Lazy field stays raw while resolved entity is correct\n- Lazy.queryKey returns undefined (not queryable directly)\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* fix: lint errors and add changeset for Lazy schema\n\n- Prefix unused params with _ to satisfy @typescript-eslint/no-unused-vars\n- Fix prettier formatting (auto-fixed via eslint --fix)\n- Fix import order in schema.d.ts\n- Remove unused imports in test file\n- Add changeset for @data-client/endpoint, rest, graphql (minor)\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* fix: LazyQuery.queryKey skips delegation for non-keyed schemas (Array, Values)\n\nWhen the inner schema is an explicit class instance (e.g. new schema.Array(Building)),\nLazyQuery.queryKey would delegate to the inner schema's queryKey which always returns\nundefined for Array and Values schemas. This caused MemoCache.query to short-circuit\nand return no data, because the args[0] fallback was never reached.\n\nFix: only delegate to inner schema's queryKey when schema.key exists (Entity, Collection),\nwhich distinguishes schemas with meaningful queryKey logic from container schemas\n(Array, Values) that have no-op stubs.\n\nAlso fixes pre-existing TypeScript errors in Lazy.test.ts and adds tests for explicit\nschema.Array and schema.Values inner schemas.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* internal: lint\n\n* enhance: Stricter args typing\n\n* docs: Docs updates\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-03-29T17:53:21-04:00",
          "tree_id": "0724fc3bf227352af400ec1afc5703fe76b58235",
          "url": "https://github.com/reactive/data-client/commit/63633c714b5c041e04891255683e5a899c3d3f22"
        },
        "date": 1774821367500,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 169.49,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.48,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 400,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 51.29,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 350.99,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 357.14,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.85,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 93.46,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 47.96,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 270.27,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 350.99,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 202.04,
            "range": "± 7.3%",
            "unit": "ops/s"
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
          "id": "e54c9b6e6a48939263f41496a90387ee614d35f5",
          "message": "feat(core): Expose __DC_CONTROLLERS__ for programmatic store access via MCP (#3753)\n\n* feat: Expose __DC_CONTROLLERS__ for MCP integration into devtools\n\n* internal(skill): Add devtools debugging reference\n\n* fix(core): guard DevtoolsManager cleanup with identity check\n\nWhen multiple DataProviders use the default DevToolsManager (same\ndevtoolsName), cleanup() unconditionally deleted the __DC_CONTROLLERS__\nmap entry by name. If Provider A unmounts first, it would remove\nProvider B's still-active controller from the map.\n\nAdd an identity check (map.get(name) === this.controller) before\ndeleting so only the instance that currently owns the entry removes it.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* docs: Update skill and blog\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-03-31T09:16:39-04:00",
          "tree_id": "e7cd19090f1f0774819598c48b10d4c8b1538435",
          "url": "https://github.com/reactive/data-client/commit/e54c9b6e6a48939263f41496a90387ee614d35f5"
        },
        "date": 1774963135746,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 178.57,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 46.62,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 384.62,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.25,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 92.6,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 51.28,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 322.58,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 416.67,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 219.81,
            "range": "± 5.7%",
            "unit": "ops/s"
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
          "id": "7727af9a63ec5bab28e3cb73f81e81b0f0d57aec",
          "message": "internal: Publish new version (#3754)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-31T09:24:39-04:00",
          "tree_id": "c788f6ad5ea698aa07b5b80be143c824a518ee83",
          "url": "https://github.com/reactive/data-client/commit/7727af9a63ec5bab28e3cb73f81e81b0f0d57aec"
        },
        "date": 1774963661175,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 172.41,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 40.33,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 425.72,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 384.62,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 51.55,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 370.37,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 363.76,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.34,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 116.28,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 49.51,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 281.75,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 434.78,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 210.55,
            "range": "± 4.5%",
            "unit": "ops/s"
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
          "id": "9b6c7f4ab82dc45d71dc0e31f5611a532bc6c759",
          "message": "internal: Publish new version (#3846)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-01T09:36:46-04:00",
          "tree_id": "30c87ecdcbb3fcc89308f09a614dc233919f6c30",
          "url": "https://github.com/reactive/data-client/commit/9b6c7f4ab82dc45d71dc0e31f5611a532bc6c759"
        },
        "date": 1775050753884,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 178.57,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 47.28,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 454.55,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 416.67,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.63,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 400,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.33,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 94.34,
            "range": "± 1.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 51.81,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 312.5,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 232.56,
            "range": "± 5.6%",
            "unit": "ops/s"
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
          "id": "80a6e187efe7f75ecff282de81307fb356b6e6f2",
          "message": "internal: Publish new version (#3853)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-02T21:48:41-04:00",
          "tree_id": "9d31494e55c39f5d9df13e052d55ebdcb10f6968",
          "url": "https://github.com/reactive/data-client/commit/80a6e187efe7f75ecff282de81307fb356b6e6f2"
        },
        "date": 1775181064373,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 172.41,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 44.05,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 400,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 51.42,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 384.62,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.5,
            "range": "± 11.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 100,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 50.25,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 303.03,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 416.67,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 232.56,
            "range": "± 4.0%",
            "unit": "ops/s"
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
          "id": "9f6caa55ed0f152b13c2a687657d1831c7946780",
          "message": "pkg: Update playwright monorepo to v1.59.1 (#3854)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-03T07:25:01-04:00",
          "tree_id": "2c4dcd13c13234a390ed2f1d8580b722c72edaaf",
          "url": "https://github.com/reactive/data-client/commit/9f6caa55ed0f152b13c2a687657d1831c7946780"
        },
        "date": 1775215632990,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 180.19,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 48.31,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 526.32,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 476.19,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.29,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 434.78,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 434.78,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.58,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 105.26,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 53.48,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 363.76,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 434.78,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 210.55,
            "range": "± 8.8%",
            "unit": "ops/s"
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
          "id": "b3054413396cbc6355e885d6cba6f947a8511cec",
          "message": "pkg: Update `@tanstack/react-query` to v5.96.2 (#3856)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-03T09:48:19-04:00",
          "tree_id": "ac62dec1e39c0200dafb6641c1ec38eb1aee1630",
          "url": "https://github.com/reactive/data-client/commit/b3054413396cbc6355e885d6cba6f947a8511cec"
        },
        "date": 1775224245318,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 169.49,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 44.05,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 400,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.53,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 357.14,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.74,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 86.21,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 48.91,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 285.71,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 384.62,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 250,
            "range": "± 3.5%",
            "unit": "ops/s"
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
          "id": "53c70910dd4be4e2da5904a7d88212d1c1345df7",
          "message": "internal: Publish new version (#3859)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-03T16:00:27-04:00",
          "tree_id": "92ab65dc3a9d5c8cf3e7f81d74b11a356f6b22db",
          "url": "https://github.com/reactive/data-client/commit/53c70910dd4be4e2da5904a7d88212d1c1345df7"
        },
        "date": 1775246576132,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 172.41,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 49.64,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 500,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 425.72,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.75,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 416.67,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.32,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 103.09,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 49.76,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 277.78,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 253.21,
            "range": "± 3.0%",
            "unit": "ops/s"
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
          "id": "17d938bc768b52ac7830978d9ba9f152ed37e680",
          "message": "pkg: Update all non-major dependencies (#3861)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-03T16:36:19-04:00",
          "tree_id": "13b6f920194d6683f8e57777bf01631c26fd4c82",
          "url": "https://github.com/reactive/data-client/commit/17d938bc768b52ac7830978d9ba9f152ed37e680"
        },
        "date": 1775248713527,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 162.61,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.74,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 51.68,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.76,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 91.74,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 50.38,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 294.12,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 235.33,
            "range": "± 2.8%",
            "unit": "ops/s"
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
          "id": "aa54c4c8eea9a1ed2b6176d358dadfc75ab7cc01",
          "message": "internal: Publish new version (#3864)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-03T17:58:35-04:00",
          "tree_id": "06349dbc3437cec47a64912299c7cdb5ed15b708",
          "url": "https://github.com/reactive/data-client/commit/aa54c4c8eea9a1ed2b6176d358dadfc75ab7cc01"
        },
        "date": 1775253659369,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 178.57,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 47.39,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 500,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 465.37,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.36,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 454.55,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 400,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.8,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 104.17,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 54.79,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 344.83,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 416.67,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 238.1,
            "range": "± 4.6%",
            "unit": "ops/s"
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
          "id": "be8f8d0990ccf0bdf08a736f2694e97beb8e3946",
          "message": "internal: Publish new version (#3870)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-05T12:40:46-04:00",
          "tree_id": "59557378ffe91c94fc0b774db79f28fe5c06d6c2",
          "url": "https://github.com/reactive/data-client/commit/be8f8d0990ccf0bdf08a736f2694e97beb8e3946"
        },
        "date": 1775407388200,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 170.95,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 48.78,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 500,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 500,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.26,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 384.62,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.87,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 104.17,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 50.38,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 281.75,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 232.56,
            "range": "± 5.8%",
            "unit": "ops/s"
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
          "id": "467a5f6f9d4cdaf0927fa7e22520c5d2c1462ff5",
          "message": "fix(normalizr): Use Object.keys() in deepClone to avoid inherited properties (#3875)\n\n* fix(normalizr): Use Object.keys() in deepClone to avoid inherited properties\n\nfor...in iterates inherited properties, which could copy polluted\nObject.prototype entries. Object.keys() restricts to own enumerable\nproperties only.\n\nMade-with: Cursor\n\n* internal: Add changeset for deepClone fix\n\nMade-with: Cursor",
          "timestamp": "2026-04-05T16:06:36-04:00",
          "tree_id": "ce62ab9140628d97e477d5266a27ffb97a04b2ae",
          "url": "https://github.com/reactive/data-client/commit/467a5f6f9d4cdaf0927fa7e22520c5d2c1462ff5"
        },
        "date": 1775419746241,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 196.08,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 46.73,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 425.72,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.14,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 370.88,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 363.76,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.8,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 91.74,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 45.56,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 250,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 384.62,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 243.9,
            "range": "± 3.4%",
            "unit": "ops/s"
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
          "id": "f5797b4deb2b1c24534e29bf7e8b61e9918b20d0",
          "message": "internal(bench-react): Add V8 opt/deopt investigation (#3874)\n\n* internal(bench-react): Add V8 opt/deopt investigation\n\nAdd BENCH_V8_TRACE and BENCH_V8_DEOPT env vars to the React benchmark\nrunner. Trace mode uses launchServer to pipe Chromium's --trace-opt\n--trace-deopt output to v8-trace.log. Deopt mode passes --prof to\nwrite per-process V8 profiling logs to v8-logs/. Convenience scripts\nbench:trace and bench:deopt default to data-client small scenarios.\n\nMade-with: Cursor\n\n* fix: Bugbot\n\n* fix: Stale V8 logs corrupt \"largest file\" heuristic",
          "timestamp": "2026-04-05T16:48:49-04:00",
          "tree_id": "a4f875fc74491bd9c45dc9c098c2501087edae2b",
          "url": "https://github.com/reactive/data-client/commit/f5797b4deb2b1c24534e29bf7e8b61e9918b20d0"
        },
        "date": 1775422267360,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 170.95,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 47.17,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 444.66,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 416.67,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.49,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 416.67,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 400,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.06,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 94.34,
            "range": "± 0.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 51.55,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 303.03,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 202.04,
            "range": "± 6.1%",
            "unit": "ops/s"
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
          "id": "7d28629d07f6cade43e36f3cf1956f175f98d84f",
          "message": "enhance(normalizr): Pre-allocate dependency slot to avoid Array.unshift() (#3876)\n\nGlobalCache.getResults() called unshift() on every cache-miss denormalization,\nwhich is O(n) because it shifts all existing elements. Pre-allocate slot 0\nwith a placeholder and fill it in-place, turning the operation into O(1).\n\nBenchmarks showed 1.3–3.2% improvement on cold-denormalize paths\n(denormalizeLong variants).\n\nMade-with: Cursor",
          "timestamp": "2026-04-05T21:24:23-04:00",
          "tree_id": "6927928cda221adf761afedef72e8a894ce01c4c",
          "url": "https://github.com/reactive/data-client/commit/7d28629d07f6cade43e36f3cf1956f175f98d84f"
        },
        "date": 1775438799559,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 186.93,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.55,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 384.62,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.78,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 90.91,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 47.85,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 270.27,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 357.14,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 183.5,
            "range": "± 8.0%",
            "unit": "ops/s"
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
          "id": "98a78318770feaa8433708693bec90b81cbcb1b2",
          "message": "enhance(normalizr): Avoid hidden class mutation in normalize() result (#3878)\n\nThe normalize() return object was constructed with result: '' as any,\nthen mutated via ret.result = visit(...). This causes a V8 hidden class\ntransition when the property type changes from string to the actual\nresult type (array/object/string), triggering \"field type constness\nchanged\" invalidations that deoptimize code depending on this object\nshape.\n\nRestructured to compute the result first and construct the final\nNormalizedSchema in a single step, keeping the object shape stable from\ncreation.\n\nMade-with: Cursor",
          "timestamp": "2026-04-05T21:24:45-04:00",
          "tree_id": "1662fd6671638e3cc96d93dbabd1c59c9870afee",
          "url": "https://github.com/reactive/data-client/commit/98a78318770feaa8433708693bec90b81cbcb1b2"
        },
        "date": 1775438932877,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 177.01,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 48.47,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.13,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 384.62,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.87,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 99.01,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 50.76,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 333.33,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 416.67,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 227.27,
            "range": "± 3.3%",
            "unit": "ops/s"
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
          "id": "f57e9256b8dcc53865e27992edbff0e6a73b7ef8",
          "message": "enhance(normalizr,endpoint): Reduce allocations in hot cache paths (#3879)\n\n* enhance(normalizr,endpoint): Reduce allocations in hot cache paths\n\nInline getCacheKey in GlobalCache to avoid eagerly creating both\nlocalCache and cycleCache Maps per entity type. Replace push(...spread)\nwith an indexed for-loop when copying cached entity dependencies.\n\nPre-create _removeSchema in Collection.CreateMover so normalizeMove\nno longer calls Object.create on every invocation, eliminating hidden\nclass polymorphism that caused V8 \"wrong call target\" deoptimizations.\n\nMade-with: Cursor\n\n* docs: Add optimization rationale comments\n\nMade-with: Cursor\n\n* refactor: Extract getOrCreateLocalCache for readability\n\nMade-with: Cursor",
          "timestamp": "2026-04-06T09:07:09-04:00",
          "tree_id": "0153b754bb74b63d7602339066ffe88456be65e7",
          "url": "https://github.com/reactive/data-client/commit/f57e9256b8dcc53865e27992edbff0e6a73b7ef8"
        },
        "date": 1775480963414,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 173.93,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 49.75,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 513.16,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 454.55,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.48,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 384.62,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.17,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 101.53,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 56.82,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 322.58,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 434.78,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 263.16,
            "range": "± 5.0%",
            "unit": "ops/s"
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
          "id": "cc330d669df5e58e19e86746f28c085cdd5d8ec3",
          "message": "internal(bench): Reduce benchmark variance for tighter CI results (#3880)\n\n* internal(bench-react): Reduce benchmark variance for tighter CI results\n\nTighten convergent config (15/10 warmup, 80/60 max iterations, 2%/3% CI\ntargets), add Chromium stability flags, double-GC between scenarios with\nlonger pauses, tune CI system (CPU governor, swap off, robust server wait).\n\nMade-with: Cursor\n\n* internal(bench): Add system tuning to Node benchmark CI\n\nSame CPU governor and swap tuning as bench-react for consistent results.\n\nMade-with: Cursor\n\n* internal(bench): Pin benchmarks to CPU cores via taskset\n\nConfig tuning alone didn't reduce variance — CI runner noise from CPU\nmigration and shared-infrastructure scheduling is the dominant factor.\nPin benchmark processes to cores 0,1 via taskset to eliminate L1/L2\ncache thrashing from core migration. Moderate warmup/iteration counts\nback to reasonable levels since extra iterations can't fix environmental\nnoise.\n\nMade-with: Cursor",
          "timestamp": "2026-04-06T09:32:37-04:00",
          "tree_id": "17fb6b15fcecdab9719cf3ce8e60bc8c805fe318",
          "url": "https://github.com/reactive/data-client/commit/cc330d669df5e58e19e86746f28c085cdd5d8ec3"
        },
        "date": 1775482560596,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 142.86,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 38.24,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 344.83,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 384.62,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.74,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 357.14,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.88,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 81.3,
            "range": "± 15.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.59,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 227.27,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 196.08,
            "range": "± 5.9%",
            "unit": "ops/s"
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
          "id": "7df6a49ee9fcdac10f9f24ec48c4df0931efa0b0",
          "message": "enhance(normalizr): Lazy-clone entity tables to fix getNewEntities deopt (#3884)\n\ngetNewEntities eagerly cloned entity and meta table POJOs on first\naccess per key, causing a Maglev bailout (\"Insufficient type feedback\nfor generic named access\") because this.entities lacked stable type\nfeedback at optimization time.\n\nMove the clone to setEntity (lazy, on first write per entity type) so\ngetNewEntities stays a pure Map operation that Maglev can optimize and\nkeep optimized. Also extract MetaEntry type alias to reduce repetition.\n\nMade-with: Cursor",
          "timestamp": "2026-04-07T08:40:42-04:00",
          "tree_id": "a4a8c3d5ccbb87c340ca42ffc1320681fdd14a56",
          "url": "https://github.com/reactive/data-client/commit/7df6a49ee9fcdac10f9f24ec48c4df0931efa0b0"
        },
        "date": 1775565830713,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 141.85,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 39.45,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.2,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.86,
            "range": "± 10.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 80.01,
            "range": "± 14.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.84,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 232.56,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 196.08,
            "range": "± 6.0%",
            "unit": "ops/s"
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
          "id": "d23cd80bbbe21d54100ec484c8ec606abdef9523",
          "message": "chore: React Native 0.85, @react-native/jest-preset, React 19.2.3 alignment (#3890)\n\n* pkg: Update react to v19.2.5\n\n* chore: upgrade React Native 0.85, align Jest preset, pin React 19.2.3\n\nBump react-native to 0.85.0, babel-plugin-syntax-hermes-parser to ^0.35.0,\nand add @react-native/jest-preset for the ReactNative Jest project (resolver,\nsetup, env, asset transformer, react-native subpath mapper). Pin react,\nreact-dom, and react-test-renderer to 19.2.3 to match react-native-renderer.\nFix subscriptions.native test import to use @data-client/test.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* chore: remove changeset for internal RN/Jest CI update\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* fix: align package-lock.json react versions to 19.2.3 to match package.json\n\nThe lockfiles for github-app, nextjs, and todo-app had react and react-dom\nat 19.2.5 while their package.json files pinned 19.2.3. This mismatch\nwould cause npm ci to fail. Regenerated lockfiles to resolve correctly.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* fix: remove redundant slash in react-native moduleNameMapper replacement\n\nThe capture group ($|/.*) already includes the leading slash for sub-path\nimports like react-native/Libraries/Text, so the extra / in the\nreplacement template produced double slashes (e.g. <rnDir>//Libraries/Text).\n\nRemoving the redundant / fixes both bare react-native (empty capture)\nand sub-path imports.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* fix(jest): avoid double slash in react-native moduleNameMapper replacement\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-04-09T09:21:35-04:00",
          "tree_id": "1eb6855d9591302e87b00ac8c0ffefe55e639cbc",
          "url": "https://github.com/reactive/data-client/commit/d23cd80bbbe21d54100ec484c8ec606abdef9523"
        },
        "date": 1775741094020,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 134.23,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 39.22,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 333.33,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 327.96,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.76,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.04,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 75.76,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.13,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 222.22,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 312.5,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 177.01,
            "range": "± 6.4%",
            "unit": "ops/s"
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
          "id": "e66cc9872f97955e6804b36f947a8c3007130b17",
          "message": "pkg: Update build packages (#3896)\n\n* pkg: Update build packages\n\n* fix: resolve webpackbar to ^7.0.0 for webpack 5.106 compatibility\n\nWebpack 5.106 enables ProgressPlugin schema validation by default.\nwebpackbar 6.0.1 extends ProgressPlugin and leaks custom options (name,\ncolor, reporters, reporter) into the super constructor, which now fails\nvalidation. webpackbar 7.0.0 properly separates ProgressPlugin options\nfrom its own options.\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>",
          "timestamp": "2026-04-10T09:12:51-04:00",
          "tree_id": "34fdcc48cbee0fc034f7b2d3a546d852e9c403ee",
          "url": "https://github.com/reactive/data-client/commit/e66cc9872f97955e6804b36f947a8c3007130b17"
        },
        "date": 1775826976411,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.06,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 40.73,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 294.12,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 333.33,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.76,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 6.46,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.12,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 33.9,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 172.41,
            "range": "± 6.2%",
            "unit": "ops/s"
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
          "id": "5e0b02c50479263fb0a02ec7f1abb69cc34992c4",
          "message": "test(endpoint): add process normalize sequencing tests (#3909)\n\nAdd comprehensive tests verifying that nested entity process() is\ncalled with correct parent, key, and args during normalize, covering\npk derivation, invalidation, validation, deep nesting, and circular\nreferences.\n\nMade-with: Cursor",
          "timestamp": "2026-04-15T09:23:55-04:00",
          "tree_id": "fa0b71b9ded41e1e29b877c3cdebe3d274176f6e",
          "url": "https://github.com/reactive/data-client/commit/5e0b02c50479263fb0a02ec7f1abb69cc34992c4"
        },
        "date": 1776259608469,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 38.61,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 363.76,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.1,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 298.57,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 10.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.07,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 70.67,
            "range": "± 14.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.34,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 185.19,
            "range": "± 5.3%",
            "unit": "ops/s"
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
          "id": "7f5611aa750b5f6b04003a2b209c85dfd6689255",
          "message": "internal: Publish new version (#3873)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-15T09:50:09-04:00",
          "tree_id": "e118d625aaf915b92c3529b69d52b4c36831f314",
          "url": "https://github.com/reactive/data-client/commit/7f5611aa750b5f6b04003a2b209c85dfd6689255"
        },
        "date": 1776261213058,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 38.03,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 312.5,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.92,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 270.27,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 303.03,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.25,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.91,
            "range": "± 11.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.97,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 266.71,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 180.19,
            "range": "± 6.2%",
            "unit": "ops/s"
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
          "id": "4f5b6b6717c403657deb0bdaadce12b80ced6713",
          "message": "internal: Publish new version (#3913)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-15T22:15:21-04:00",
          "tree_id": "0753fb4e2c973e60efafbae161b641f5a497af66",
          "url": "https://github.com/reactive/data-client/commit/4f5b6b6717c403657deb0bdaadce12b80ced6713"
        },
        "date": 1776306220858,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 141.85,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.24,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 377.49,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.74,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 377.49,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.8,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 79.68,
            "range": "± 14.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.36,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 227.27,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 289.92,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 192.31,
            "range": "± 4.5%",
            "unit": "ops/s"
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
          "id": "a196c0f7d5695c1cd39d8a3fb9c6d24f4c7a17a2",
          "message": "internal: Publish new version (#3915)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-16T07:17:38-04:00",
          "tree_id": "8bb4493dde371b9d3faa6dbb638c5719268b4c2b",
          "url": "https://github.com/reactive/data-client/commit/a196c0f7d5695c1cd39d8a3fb9c6d24f4c7a17a2"
        },
        "date": 1776338454430,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.06,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.1,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.57,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 307.77,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.59,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.63,
            "range": "± 12.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.09,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 289.92,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 183.5,
            "range": "± 5.3%",
            "unit": "ops/s"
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
          "id": "ce993593a71ff0473c52de2ad320050a7853e2e8",
          "message": "pkg: Update all non-major dependencies (#3917)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-16T20:50:44-04:00",
          "tree_id": "e37ad6e10edc6e5e6f10179f7b5222021080c438",
          "url": "https://github.com/reactive/data-client/commit/ce993593a71ff0473c52de2ad320050a7853e2e8"
        },
        "date": 1776387240572,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.85,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 333.33,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 46.08,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 317.54,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.48,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.91,
            "range": "± 14.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.1,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 5.0%",
            "unit": "ops/s"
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
          "id": "84078d7d36bf5cf0fd16a479ce16c48c5d804f32",
          "message": "feat(endpoint): add Scalar schema for lens-dependent entity fields (#3887)\n\n* feat(endpoint): add Scalar schema for lens-dependent entity fields\n\nIntroduces Scalar + ScalarCell classes following the Union pattern:\n- Scalar (SchemaSimple, not entity-like) routes normalize/denormalize\n- ScalarCell (entity-like, internal) stores grouped cell data\n- EntityMixin.normalize: if/else to pass whole entity to Scalar\n- EntityMixin.denormalize: completely unchanged (Union-like wrapper)\n- Entity stores lens-independent {id,field} wrappers\n- Denormalize joins correct cell based on endpoint args\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* test(endpoint): add Scalar schema tests\n\nTests cover:\n- normalize stores wrapper refs in entity, cell data in ScalarCell\n- multiple entities, different lenses produce separate cells\n- denormalize joins correct cell based on lens args\n- different lens args produce different results from same entity\n- missing lens returns undefined for scalar fields\n- column-only fetch via Values stores cells without modifying entities\n- column fetch cells joinable via denormalize with Company schema\n- merge accumulation updates existing cells\n- Scalar constructor and queryKey\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* docs(rest): add Scalar schema API documentation\n\nCovers usage (full entity + column-only endpoints), constructor options,\nnormalize/denormalize flow, normalized storage model, and related APIs.\n\nCo-authored-by: natmaster <natmaster@gmail.com>\n\n* Remove dead _lastCpk field from Scalar class\n\n_lastCpk was declared and initialized but never read or written\nelsewhere in the codebase.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* enchance: Better design\n\n* enhance(endpoint): clean up Scalar parent-entity context plumbing\n\nReplace the encoded-key hack with a direct `parentEntity` argument:\n- `EntityMixin.normalize` now dispatches schemas marked `acceptsPrimitives`\n  directly (bypassing `visit`'s primitive short-circuit) and passes `this`\n  as the 7th arg.\n- `Scalar.normalize` reads `parentEntity` to derive entity key and pk; no\n  more parsing `'<entityKey>|<entityPk>|<fieldName>'` out of the visit key.\n- `parent` is now the entity data row (standard `Visit` contract), not the\n  Entity class.\n- `getVisit` and the `SchemaSimple` interface are unchanged — zero impact\n  on the normalize hot path (verified at parity with HEAD across 8-run A/B\n  benchmarks).\n\nMade-with: Cursor\n\n* enhance(normalizr): track parentEntity in visit walker\n\nMove parent-entity context tracking into `getVisit` itself, eliminating\nthe per-schema-type dispatch in `EntityMixin`. The walker now:\n- Maintains a `currentEntity` closure variable, save/restored around\n  every entity visit (schemas with `pk`).\n- Passes it as a 7th `parentEntity` arg to every `schema.normalize` call.\n- Honors a new `acceptsPrimitives` opt-in marker so schemas like `Scalar`\n  receive primitive values instead of being short-circuited.\n\n`EntityMixin.normalize`'s field loop is now a single uniform `visit(...)`\ncall — no more conditional branch for Scalar fields. `Scalar.normalize`\nreads `parentEntity` from the standard 7th arg; `parent` is the entity\ndata row as the standard `Visit` contract specifies.\n\nTrade-off: ~3% normalize-throughput cost on the hot path (closure\nsave/restore around every entity visit). Validated with 8-run A/B\nbenchmarks. Buys a uniform schema contract — Scalar (and any future\ncontext-dependent schema) needs no special case in `EntityMixin`.\n\nMade-with: Cursor\n\n* refactor(normalizr): collapse entity/non-entity branches in visit walker\n\nBoth branches called `schema.normalize` with the same args except for the\nparent-entity context. Snapshot `prev = currentEntity` first, then\nconditionally update `currentEntity = schema` for entities. Pass `prev` —\nwhich equals the prior entity for entities and the still-current entity\nfor non-entities — and unconditionally restore. One call site instead of\ntwo, no behavior change. 8-run A/B benchmarks at parity with the prior\nversion (within noise).\n\nMade-with: Cursor\n\n* internal: Update website types\n\n* fix: visit edge case\n\n* fix(normalizr): tighten table-resident schema check in unvisit\n\nThe `else if` branch for table-resident schemas without `pk` was matching\nany schema exposing a `key` property. `Invalidate` extends PolymorphicSchema\nand exposes `key` via a getter, so it was being routed into `unvisitEntity`\n-> `unvisitEntityObject`, which calls `schema.createIfValid()` -- a method\n`Invalidate` does not implement. This caused `TypeError` on basic Invalidate\ndenormalization and broke deletion/symbol propagation.\n\nSwitch the discriminator to `typeof createIfValid === 'function'`, which is\nthe precise capability `unvisitEntityObject` requires. This matches Scalar\n(which now implements Mergeable) and regular entities, but not Invalidate,\nQuery, Union, etc. -- they continue falling through to their own\n`denormalize` methods.\n\nMade-with: Cursor\n\n* fix: edge cases\n\n* docs: updates\n\n* test(endpoint): cover Scalar merge, denormalize edge cases\n\nAdd direct tests for merge/shouldReorder/mergeWithStore/mergeMetaWithStore\nand denormalize passthroughs (falsy, symbol, object, missing-lens, missing\ncell, cpk string + Values round-trip) to bring Scalar.ts to 100% coverage.\n\nMade-with: Cursor\n\n* docs: Fix\n\n* fix(core): handle Scalar/wrapper schemas in skip-denormalize check\n\n`getResponseMeta` short-circuits `denormalize()` when the endpoint\nschema doesn't transform the response. The previous check\n(`schemaHasEntity`) had two bugs surfaced by Scalar:\n\n1. For `Values(Scalar)` it walked `Object.values(scalarInstance)`,\n   recursed into the `lensSelector` function, and looped forever.\n2. Scalar is table-resident without `pk`, so it was not detected as\n   needing denormalize — the raw cpk strings were returned instead of\n   the joined cell data.\n\nReplace with `requiresDenormalize`, which mirrors `getVisit.ts`:\nschemas that define `normalize` always need denormalize to reconstruct\nthe response. This collapses the entity check, the Scalar special-\ncase, the wrapper `.schema` recursion, and the self-loop guard into a\nsingle early-exit, so schema class instances never fall through to\n`Object.values()` traversal of their instance fields.\n\nAdds regression tests for both `Values(Scalar)` (column-only endpoint)\nand Entity-with-Scalar-fields, with a hard 2s timeout so a re-\nintroduced infinite recursion fails fast rather than hanging Jest.\n\nNet: -89B minified, neutral-to-positive on `core ^get` benchmarks.\nMade-with: Cursor\n\n* docs: Fix types\n\n* internal: Update tests for check for memoization paths\n\n* fix: cache busting with args\n\n* fix: does not over-denormalize a schema map containing string values\n\n* docs: Release notes and migration for breaking changes\n\n* docs(blog): Conform v0.17 release post to blog style guide\n\nAdd nonFilterArgumentKeys feature, embed a Scalar HooksPlayground demo\n(replacing dead imports), recategorize binary auto-detection under\nOther Improvements, and link PR #3887 for the Scalar / denormalize\ndelegate work.\n\nMade-with: Cursor\n\n* internal: Bench and upgrade skill\n\n* refactor(normalizr): drop precomputed key from Dep, pass args to set\n\nMakes the `Dep` shape strictly monomorphic (`{path, entity}` only) by\nremoving the optional `key` field and having `WeakDependencyMap.set`\nre-evaluate `path(args)` when the path is a `KeyFn`. Callers in\n`globalCache` now forward `this._args` to `set`.\n\nBenefits:\n- Eliminates the `wrong map` deopts observed on `WeakDependencyMap.set`\n  and `GlobalCache#paths` caused by the previously polymorphic Dep shape.\n- Simpler, tighter interface -- one fewer field to keep in sync at each\n  `argsKey` call site.\n- Slightly smaller gzipped esm bundle (-17 B); cjs flat.\n\nMacro throughput is statistically unchanged vs the prior shape across\nthe denormalize/normalize suites (all deltas well within 95% CI over\n5 runs). The change is a clarity + deopt-cleanup refactor, not a perf\noptimization.\n\nMade-with: Cursor\n\n* internal: Add WeakDependencyMap microbenchmarks\n\nMade-with: Cursor\n\n* bench: isolate Scalar MemoCache from shared priming\n\nPreviously, the shared `memo` used by Project/User/AllProjects/Values\nbenches was also primed with StockSchema (scalar) entries during suite\nsetup. Cross-schema priming in a single MemoCache perturbs V8\nhidden-class state for downstream cached-path benches — masking real\ndeltas by ~15% on `denormalizeLong Values withCache` and adding\nsystematic noise to other withCache benches.\n\nMove Stock priming to a dedicated `memoStock` MemoCache instance used\nonly by the two Scalar withCache benches. Non-Scalar benches now see\nthe same `memo` shape they did prior to the Scalar PR, so measurements\nare comparable against master.\n\nVerified with 5x full suite runs:\n  denormalizeLong Values withCache: 7273 -> 8674 ops/sec (+19%)\n  other benches within run-to-run noise.\n\nMade-with: Cursor\n\n* perf: restore entity-only fast paths in denormalize cache\n\nRecovers the 3–7% regressions introduced by \"fix: cache busting with\nargs\" (acdb4b161c) on cached denormalize benches. Root cause: `argsKey`\nsupport added unconditional `typeof === 'function'` branches, dynamic\n`push`-based path materialization, and post-hoc filter scans to the\nhot `WeakDependencyMap.get` / `GlobalCache.paths` / `GlobalCache.getResults`\npaths — every caller paid the cost, even entity-only chains.\n\nChanges\n-------\nnormalizr/memo/WeakDependencyMap\n  * Sticky `hasStr` flag: set true only when a `KeyFn` dep is stored.\n  * `get` uses the pre-acdb entity-only loop when `hasStr` is false\n    (common case), and a separate `_getMixed` slow path otherwise.\n  * Expose `hasStringDeps` for consumers to gate their own work.\n\nnormalizr/memo/globalCache\n  * Per-frame `_hasArgsKey` flag set in `argsKey()`.\n  * `paths()` restores pre-allocated `new Array(n)` + indexed writes\n    when no function-typed dep was pushed this frame.\n  * `getResults` skips the function-strip scan on cache hit unless the\n    result WDM has ever stored a string dep.\n\nnormalizr/denormalize/unvisit + schemas/{Array,Object}, endpoint/schemas/\n{Array,Object,Values,EntityMixin}\n  * Hoist `delegate.args` / `delegate.unvisit` out of per-entity and\n    per-array-element loops so hot denormalize walks read a closure\n    local instead of doing a property load per call.\n\nMeasurements (5-run medians, ops/sec, vs a9e9… pre-acdb baseline)\n-----------------------------------------------------------------\n                                           pre   at-acdb   HEAD\n  denormalizeShort 500x                   1234    1198    1583   +28.3%\n  denormalize bidirectional 50            8549    7922   10801   +26.3%\n  denormalizeLong                          437     424     552   +26.3%\n  denormalizeLong with mixin Entity        411     396     515   +25.3%\n  denormalizeLong All withCache          10479   10401   12242   +16.8%\n  denormalizeLong Values                   380     359     439   +15.5%\n  denormalizeLong Query-sorted withCache 10858   10763   12305   +13.3%\n  query All withCache                    11071   10619   12387   +11.9%\n  denormalizeLong withCache              12119   11708   12514   + 3.3%\n  denormalizeLong Values withCache        8879    8692    8875     0.0%\n  queryShort 500x withCache               4792    4556    4494   - 6.2%\n  denormalizeShort 500x withCache        13126   12364   12397   - 5.6%\n\nThe short 500x benches amplify per-call overhead ~500×; the residual\nregression there reflects the unavoidable delegate-object indirection\nstill required for `argsKey` support. Aggregate across the suite is\nstrongly net-positive vs pre-acdb.\n\nTests: packages/normalizr + packages/endpoint — all 680 pass.\nMade-with: Cursor\n\n* docs: Update docs\n\n* internal: More tests\n\n* fix(normalizr): propagate argsKey flag on entity-cache hit\n\nWhen the result cache missed (new input ref) but every entity ref was\nunchanged, `GlobalCache.getEntity` replayed cached deps without running\n`computeValue`, leaving `_hasArgsKey` false. `paths()` then took its\nfast path and leaked function-typed (`argsKey`) deps from the replayed\nchain into the returned `EntityPath[]` subscription list.\n\nSet `_hasArgsKey` on cache hit when the per-entity `WeakDependencyMap`\nhas ever stored a function dep (`hasStringDeps`), keeping the single\nbranch outside the push loop to preserve hidden-class stability on the\nhot path.\n\nMade-with: Cursor\n\n* internal: TODO on Scalar pk context mismatch\n\nScalar.normalize re-derives the enclosing entity's pk without the\n`parent`/`key` context that EntityMixin.normalize uses, so any custom\npk() reading those args would key the Scalar cell under a different id\nthan the entity is stored under.\n\nMade-with: Cursor\n\n* internal: clarify intent of Scalar.denormalize falsy guard\n\nMade-with: Cursor\n\n* internal: trim Scalar.denormalize guard comment\n\nMade-with: Cursor\n\n* docs: Tuning\n\n* docs: Update agents to latest design\n\n* fix(endpoint): guard Scalar.denormalize against truthy non-string primitives\n\nTruthy non-string primitives (e.g. `0.5`, `true`, `42`) previously fell\nthrough the falsy/symbol guard and into `delegate.unvisit(this, input)`.\nSince Scalar has no `pk`, `unvisit`'s `createIfValid` fast path only\nmatches string inputs, so non-string primitives re-dispatched to\n`Scalar.denormalize` — infinite recursion / stack overflow. This can\nsurface during schema migration when Scalar is added to an entity that\nstill has cached raw numeric or boolean field values in the store.\n\nTighten the guard to pass through any non-string, non-object input so\nstale values degrade gracefully instead of crashing.\n\nMade-with: Cursor\n\n* enhance: entityPk + queryKey\n\n* fix(endpoint): scope Scalar.entityPk surrounding-key heuristic to authoritative map keys\n\nPreviously `entityPk` returned any non-undefined `key`, but\n`Array.normalize` forwards the *parent's* field name as `key` to every\nelement. When `[Scalar]` or `Collection([Scalar])` was nested under a\nplain object schema like `{ stock: [Scalar] }`, every item received the\nsame field-name pk, collapsing all cells onto one compound pk and\nsilently corrupting data.\n\nTrust `key` only when the enclosing container literally maps it to the\ncell — `parent[key] === input` — which holds for `Values(Scalar)` (the\nintended use of the surrounding-key heuristic) but not for arrays.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-04-28T01:10:04-04:00",
          "tree_id": "9f89073c4c6c55366699e9011782efac2326c655",
          "url": "https://github.com/reactive/data-client/commit/84078d7d36bf5cf0fd16a479ce16c48c5d804f32"
        },
        "date": 1777353192852,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 142.86,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.38,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 377.49,
            "range": "± 10.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.95,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.18,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 95.7,
            "range": "± 12.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 39.22,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 243.9,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 196.08,
            "range": "± 10.0%",
            "unit": "ops/s"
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
          "id": "6e8e499441741b58ad35127b517e8d83fc7a58fd",
          "message": "fix(normalizr): do not mutate cached journey on result-cache hit (#3925)\n\n* chore: rebase PR #3925 onto latest master\n\n* pkg: Bump peerdeps of @data-client/react to support 0.17 (#3927)\n\n* pkg: Bump peerdeps of @data-client/react to support 0.17\n\n* pkg: Update yarn.lock for peerdep bump\n\n* perf(normalizr): store consumer-facing journey at write time (#3928)\n\nMove the per-hit paths.slice(1) (and the hasStringDeps filter loop)\nout of GlobalCache.getResults and into the cache write.\n\nGlobalCache.paths() already produces the placeholder-free,\nfunction-free shape every consumer needs. Hand it to\nWeakDependencyMap.set as the journey, and the cache-hit branch can\nreturn that array by reference - no per-hit allocation, no per-hit\ntypeof === 'function' walk.\n\nSafety: paths is now a shared reference held by every subsequent\nhit. The contract that consumers must not mutate it was established\nby the journey-mutation fix (PR #3925) and is exercised by the\nexisting globalCache.test.ts regression test.\n\n* fix: Scalar reversion\n\n* test(core): add getResponseMeta-paths integration test (non-GC angle) (#3929)\n\n* test(core): replace getResponseMeta-countRef with getResponseMeta-paths\n\nThe previous integration test poked GCPolicy['entityCount'] directly to\nprove the journey-mutation bug. Replace it with a test that asserts the\npublic-API consequence the bug creates outside of GC: every subscriber\nto the same endpoint must observe the same expiresAt from\nController.getResponseMeta().\n\nThis is the property the bug actually broke for non-GC users: with the\nbuggy paths.shift(), entityExpiresAt(paths, …) iterates a\nprogressively-shorter list, dropping the entity with the earliest\nexpiry first. Subscriber 2 observes a too-late expiresAt; subscriber 3+\nobserve Infinity and never refetch. Fires under ImmortalGCPolicy too,\nsince entityExpiresAt is unconditional whenever the endpoint has no\ntop-level meta.expiresAt — typical for state populated via\ncontroller.set(Entity, …), SSR hydration, or useQuery.\n\nVerified the assertion fails on the buggy paths.shift() (m3.expiresAt\nreturns FOO_2_EXPIRY instead of FOO_1_EXPIRY) and passes on the fix.\n\n* test(core): keep existing countRef integration test alongside paths test\n\nRestore the GC-side getResponseMeta-countRef.ts integration test that\nthe prior commit replaced. The two tests cover the journey-mutation\nbug from complementary angles:\n\n- getResponseMeta-countRef.ts: GC consumer of paths (entityCount\n  under-counting → premature reaping under default GCPolicy).\n- getResponseMeta-paths.ts: non-GC consumer of paths\n  (entityExpiresAt → suppressed entity-expiry refetch; fires under\n  ImmortalGCPolicy too).\n\nBoth pass on the fix; both fail on the buggy paths.shift().",
          "timestamp": "2026-04-28T09:16:36-04:00",
          "tree_id": "74a366bf6fd771c76515b36a56378481b06c06bf",
          "url": "https://github.com/reactive/data-client/commit/6e8e499441741b58ad35127b517e8d83fc7a58fd"
        },
        "date": 1777382408425,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 129.87,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 39.6,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 303.03,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 312.5,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.02,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 250,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 277.78,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.91,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 71.18,
            "range": "± 11.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.42,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 200,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 263.16,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 165.3,
            "range": "± 9.5%",
            "unit": "ops/s"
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
          "id": "959465a064db687176e483932987b083f19718eb",
          "message": "feat(endpoint): allow shared Collection context keys (#3931)\n\nAllow one Collection schema to provide both argsKey and nestKey so it can be reused top-level and nested while preserving shared collection state.\n\nMade-with: Cursor",
          "timestamp": "2026-04-29T09:36:03-04:00",
          "tree_id": "46ad6841bc13544e7202ff45695eb8bba118d12d",
          "url": "https://github.com/reactive/data-client/commit/959465a064db687176e483932987b083f19718eb"
        },
        "date": 1777469965467,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 122.7,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 39.37,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 285.71,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 285.71,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 37.74,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 256.41,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 259.78,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 6.71,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 65.15,
            "range": "± 12.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 32.1,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 185.19,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 243.9,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 149.25,
            "range": "± 7.7%",
            "unit": "ops/s"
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
          "id": "396d163e6f4991818519ec33d903a85437483dfd",
          "message": "Move normalize args and visit into delegate (#3934)\n\n* Move normalize args and visit into delegate\n\n* Document normalize delegate migration\n\n* Update v0.18 normalize migration codemod\n\n* Fix normalize delegate entity type import\n\n* Fix normalize delegate type validation\n\n* Add normalize changeset migration example\n\n* docs: tighten v0.18 migration skill and anchor Collection section\n\n- Document codemod import gate, class-field/const gaps, and TS key rules\n- Correct denormalize type matching (interface method vs declare/property)\n- Expand skipped cases; shorten Collection cleanup with blog deep link\n- Add stable blog anchor for Collection consolidation heading\n\n* docs: move custom schema API to dedicated page\n\n* docs: align custom schema page structure",
          "timestamp": "2026-04-30T09:41:11-04:00",
          "tree_id": "ce0d76e53817a75bf328e746a04a88d283966c6e",
          "url": "https://github.com/reactive/data-client/commit/396d163e6f4991818519ec33d903a85437483dfd"
        },
        "date": 1777556672797,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 131.58,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 38.84,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 333.33,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.75,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 274.02,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 270.27,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.13,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 71.18,
            "range": "± 14.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.72,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 202.04,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 263.16,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 163.93,
            "range": "± 9.6%",
            "unit": "ops/s"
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
          "id": "be1659373065c82147e80836b760abc6b11cf85b",
          "message": "internal: Publish new version (#3926)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-30T22:10:47-04:00",
          "tree_id": "3a721704e21d78140bb777a0428a4fd179fc8e15",
          "url": "https://github.com/reactive/data-client/commit/be1659373065c82147e80836b760abc6b11cf85b"
        },
        "date": 1777601639980,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 142.86,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.48,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 400,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 416.67,
            "range": "± 11.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 46.84,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.35,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 99.01,
            "range": "± 11.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.99,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 253.21,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 312.5,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 194.19,
            "range": "± 9.6%",
            "unit": "ops/s"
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
          "id": "ea6f86fa122bfbf9e917640ddf630e6aad3ed7c4",
          "message": "pkg: Update build packages (#3935)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-01T01:50:01-04:00",
          "tree_id": "bb1ae874bb8b4d582d586a0a3b0cd2cb23d10182",
          "url": "https://github.com/reactive/data-client/commit/ea6f86fa122bfbf9e917640ddf630e6aad3ed7c4"
        },
        "date": 1777614791071,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.57,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.92,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 345.24,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.16,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.74,
            "range": "± 14.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.39,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 224.75,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 185.25,
            "range": "± 9.9%",
            "unit": "ops/s"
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
          "id": "dee601ebc8ebfeb76d0c33b9756273154d435737",
          "message": "pkg: Update build packages (#3940)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-03T16:01:03-04:00",
          "tree_id": "ab590522ece9b397d1534b3200f6bee96cddfe21",
          "url": "https://github.com/reactive/data-client/commit/dee601ebc8ebfeb76d0c33b9756273154d435737"
        },
        "date": 1777838654380,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 143.89,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 37.74,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 333.33,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.6,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 39.71,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 307.77,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.22,
            "range": "± 11.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 80.32,
            "range": "± 15.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.36,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 185.25,
            "range": "± 8.5%",
            "unit": "ops/s"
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
          "id": "154585e12a2ee9ce9dbdbd916419830716b1764d",
          "message": "pkg: Update node (#3955)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-09T14:48:00-04:00",
          "tree_id": "a2946525875d875846cfb003478e4255216148cf",
          "url": "https://github.com/reactive/data-client/commit/154585e12a2ee9ce9dbdbd916419830716b1764d"
        },
        "date": 1778352678789,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.29,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 11.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 350.99,
            "range": "± 10.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.08,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.34,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 77.52,
            "range": "± 14.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.4,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 208.33,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 180.19,
            "range": "± 8.6%",
            "unit": "ops/s"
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
          "id": "dfa657eb419641845bc7c39abe52189905773190",
          "message": "fix(core): treat only undefined as missing for passthrough endpoint cache (#3960)\n\n* fix(core): treat only undefined as missing for passthrough endpoint cache\n\ngetResponseMeta used !cacheEndpoints, so falsy cached values ('', 0, false, null) were marked Invalid and hooks refetched indefinitely.\n\nUse cacheEndpoints === undefined to match shouldQuery semantics.\n\nAdd regression tests for schema-less endpoints; changeset for @data-client/core.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n* chore: add linked packages to falsy-cache changeset\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n* chore: rephrase changeset from user-facing outcome\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n---------\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-05-13T08:38:58-04:00",
          "tree_id": "8b50ea70261cedc707954ea314505fbe816d34c1",
          "url": "https://github.com/reactive/data-client/commit/dfa657eb419641845bc7c39abe52189905773190"
        },
        "date": 1778676136292,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 135.14,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.84,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.58,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 303.03,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 298.57,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.09,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 68.97,
            "range": "± 12.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.15,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 8.7%",
            "unit": "ops/s"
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
          "id": "bf7b1c28187e3eb2caa100da31095b35c4846075",
          "message": "internal: Publish new version (#3942)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-13T08:58:11-04:00",
          "tree_id": "443bd9b4c73e6e2a7f5d3d2ca7ed60a45b3bbaa3",
          "url": "https://github.com/reactive/data-client/commit/bf7b1c28187e3eb2caa100da31095b35c4846075"
        },
        "date": 1778677302895,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 38.31,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 312.5,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.58,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 277.78,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 285.71,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.19,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 69.44,
            "range": "± 13.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 33.78,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 204.08,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 160.01,
            "range": "± 10.3%",
            "unit": "ops/s"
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
          "id": "b1d71114311094164e2a7d1e11620059a0c785bf",
          "message": "pkg: Update all non-major dependencies (#3961)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-16T21:37:12-04:00",
          "tree_id": "e793376870c99d16246936964b5afe4c4405009a",
          "url": "https://github.com/reactive/data-client/commit/b1d71114311094164e2a7d1e11620059a0c785bf"
        },
        "date": 1778982021409,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.93,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 400,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 40.74,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 370.37,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.35,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 89.29,
            "range": "± 11.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.09,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 303.03,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 10.0%",
            "unit": "ops/s"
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
          "id": "2b44f27176cbc2714b7e80e710d28bd32f7219a2",
          "message": "pkg: Update playwright monorepo to v1.60.0 (#3962)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-19T05:44:54-04:00",
          "tree_id": "b4a35e58de7f1af2fc4fe3e49f8ee910fb82b108",
          "url": "https://github.com/reactive/data-client/commit/2b44f27176cbc2714b7e80e710d28bd32f7219a2"
        },
        "date": 1779184099641,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 125,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 39.68,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 312.5,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 285.71,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.93,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 263.16,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 277.78,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 6.46,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 71.69,
            "range": "± 14.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 33.61,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 190.49,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 253.21,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 158.73,
            "range": "± 8.3%",
            "unit": "ops/s"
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
          "id": "5c8ae10b3daab6d22989f97d707e113942577815",
          "message": "pkg: Update all non-major dependencies (#3973)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-23T19:51:14-04:00",
          "tree_id": "18d153f0d61f00f5128667bb7e483cc9b1508f49",
          "url": "https://github.com/reactive/data-client/commit/5c8ae10b3daab6d22989f97d707e113942577815"
        },
        "date": 1779580464419,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 130.72,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.07,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.15,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.1,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.35,
            "range": "± 13.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.46,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 168.08,
            "range": "± 10.0%",
            "unit": "ops/s"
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
          "id": "2591197642bf65444c7e1396f47c2d32b2c1018b",
          "message": "pkg: Update build packages (#3995)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-23T07:58:23-04:00",
          "tree_id": "2a9e8c80047fc1d5547b9670a7c44fc474e511e1",
          "url": "https://github.com/reactive/data-client/commit/2591197642bf65444c7e1396f47c2d32b2c1018b"
        },
        "date": 1782216089731,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 141.85,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.86,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.14,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 46.95,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 392.31,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 6.96,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 96.15,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.32,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 222.22,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 186.93,
            "range": "± 8.4%",
            "unit": "ops/s"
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
          "id": "5e50a34e7624ab71bb92ed5988ecb7736bee1d80",
          "message": "pkg: Update actions/checkout action to v7 (#3997)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-23T07:58:49-04:00",
          "tree_id": "2b05acc806d7a3cb43f0d86cd5a9c070e18acf80",
          "url": "https://github.com/reactive/data-client/commit/5e50a34e7624ab71bb92ed5988ecb7736bee1d80"
        },
        "date": 1782216297997,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 140.87,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.19,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 317.54,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.3,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 294.12,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.06,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.35,
            "range": "± 13.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.83,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 204.08,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 163.93,
            "range": "± 9.7%",
            "unit": "ops/s"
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
          "id": "5c6d212cc00699d036f491d6a9bff10f816186da",
          "message": "pkg: Update playwright monorepo to v1.61.0 (#3998)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-23T08:22:47-04:00",
          "tree_id": "a0990a6e01210a6c0db9cdaa370be5493398a0f2",
          "url": "https://github.com/reactive/data-client/commit/5c6d212cc00699d036f491d6a9bff10f816186da"
        },
        "date": 1782217551755,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 143.89,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.58,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 9.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.14,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.77,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 357.14,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.63,
            "range": "± 10.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 70.67,
            "range": "± 12.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.5,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 222.22,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 175.49,
            "range": "± 11.1%",
            "unit": "ops/s"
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
          "id": "3da237c148b2f49e07b6ee099aff51aeaf52139b",
          "message": "pkg: Update all non-major dependencies (#4003)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-27T09:39:41-04:00",
          "tree_id": "535930f42d8e34bb13cad2e64313f8baabe7dd37",
          "url": "https://github.com/reactive/data-client/commit/3da237c148b2f49e07b6ee099aff51aeaf52139b"
        },
        "date": 1782567787772,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 135.14,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.01,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 10.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 39.87,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 285.71,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 298.57,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.16,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 73,
            "range": "± 11.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 37.74,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 208.33,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 274.02,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 10.3%",
            "unit": "ops/s"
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
          "id": "c264f15bc46dbd4407498f5e5163e2aaed58691a",
          "message": "pkg: Update playwright monorepo to v1.61.1 (#4006)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-28T09:14:45-04:00",
          "tree_id": "9850bb9ad295e33dfb4b5a0128f38eeb8b9fd5f8",
          "url": "https://github.com/reactive/data-client/commit/c264f15bc46dbd4407498f5e5163e2aaed58691a"
        },
        "date": 1782652674287,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 133.33,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 44.15,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 350.99,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.81,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 303.03,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.8,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.05,
            "range": "± 12.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.63,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 196.08,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 263.16,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 173.93,
            "range": "± 9.1%",
            "unit": "ops/s"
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
          "id": "ad1fcbdd0d6f1c415d97cbc1b482716985680d49",
          "message": "internal: Cut CI wall-clock latency on the validation critical path (#4007)\n\n* internal: Cut CircleCI validation critical path latency\n\n- Compute esmodule relevance once in setup and persist a flag file;\n  downstream jobs read the flag instead of doing a full checkout + git\n  diff each (removes dead time from both hops of the esmodule chain)\n- Run ci:build:types and ci:build-test-lib concurrently in setup (they\n  are independent; babel/rollup compile from src, not tsc output)\n- Pin Jest --maxWorkers to the resource class vCPUs; os.cpus() reports\n  the docker host's CPUs, oversubscribing workers\n- Remove no-op checkout depth parameter (built-in checkout ignores it)\n\n* internal: Cache Playwright browsers in benchmark-react workflow\n\nKeyed on the resolved playwright version so Renovate bumps invalidate\nthe cache automatically. On cache hit only system deps are installed.\n\n* internal: retrigger CI to check unit_tests-native flakiness\n\n* fix(ci): esmodule relevance diff silently failed on PR branches\n\ngit fetch --depth=1 of the base branch severs the merge base, making\nthe three-dot diff error out; with the old '|| true' fallback the\nchanged-file list came back empty and every esmodule job halted on PR\nbranches. Fetch with full history and fail open (treat as relevant)\nwhen the diff cannot be computed.\n\n* fix(ci): Don't cap Jest workers for ReactNative suites\n\nThe native suites are dominated by fake-timer waits rather than CPU;\ncapping to 4 workers serialized the heavy hook suites (16s -> 26s) and\nflaked integration-garbage-collection's 5s timeout in two consecutive\nruns. Coverage/DOM runs keep the cap where it measurably helps\n(unit_tests-latest 49s -> 33s).\n\n* internal: Simplify CI relevance detection and Playwright caching\n\n- Unify fail-open handling in the esmodule detect step: one\n  ESMODULE_RELEVANT boolean instead of a sentinel filename that\n  depended on the grep regex matching it; identical diff-failure\n  behavior on default-branch and PR paths\n- Fetch base branch with --filter=blob:none (commit graph only is\n  needed for --name-only diffs; degrades to full fetch when the\n  server ignores the filter)\n- Add examples/normalizr-relationships/ to the relevance regex; it is\n  built by validate-esmodule-browser-build\n- Log fail-open explicitly when the relevance flag is missing\n- Replace inline PID juggling with run-p via new ci:build:setup script\n  (npm-run-all already a dev dependency; runnable locally)\n- Merge identical ^17/^18 Jest branches\n- Merge conditional Playwright install steps into one; resolve the\n  playwright version from the workspace explicitly so hoisting changes\n  can't break the cache key\n- Document worker pinning and the relevance flag in AGENTS.md\n\n* internal: Move CI guidance from AGENTS.md to glob-scoped cursor rule\n\nOnly attaches when editing .circleci/** or .github/workflows/*.yml\ninstead of costing context on every conversation.\n\n* internal: Halt esmodule jobs before attach_workspace\n\nTransport the relevance flag via save_cache/restore_cache (keyed on\nCIRCLE_SHA1) instead of the workspace. Halted jobs previously paid\n13-16s attaching the ~1.3GB workspace before reading the flag; a\ncache restore of one file takes ~1s. Cache miss fails open (jobs\nrun). Detection is deterministic per commit, so the immutable cache\nkey is safe across reruns.",
          "timestamp": "2026-07-04T14:05:00-04:00",
          "tree_id": "52d5f3d9a4968a30036ee98815f6cdc88e421b53",
          "url": "https://github.com/reactive/data-client/commit/ad1fcbdd0d6f1c415d97cbc1b482716985680d49"
        },
        "date": 1783188486770,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 144.93,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 45.98,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 400,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 377.49,
            "range": "± 10.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 48.78,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.28,
            "range": "± 10.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 98.52,
            "range": "± 10.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 40.33,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 243.9,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 312.5,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 192.31,
            "range": "± 9.6%",
            "unit": "ops/s"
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
          "id": "78d8a309524d6f37fd748d059d9c8486b550e882",
          "message": "pkg: Update all non-major dependencies (#4011)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-11T21:57:05-04:00",
          "tree_id": "62a45977568e04ee389c741eed58b15de55b6dea",
          "url": "https://github.com/reactive/data-client/commit/78d8a309524d6f37fd748d059d9c8486b550e882"
        },
        "date": 1783821602332,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 135.14,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 46.73,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 350.99,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 47.74,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 303.03,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.95,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 98.04,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 39.53,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 227.27,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 188.68,
            "range": "± 9.1%",
            "unit": "ops/s"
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
          "id": "aa15f29f6b0a3b4ae655e2d114a419a3fc94ac7e",
          "message": "pkg: Update `typescript` to v7 (#4019)\n\n* pkg: Update `typescript` to v7\n\n* pkg: Complete TypeScript 7 upgrade\n\nShip package.json exports `types` conditions required by TS7 resolution,\ndual-install the TS6 Compiler API for eslint/ts-jest/rollup-plugin-dts,\nand pin `tsc --build --builders 1` so parallel project builds do not race.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-07-12T09:00:19-04:00",
          "tree_id": "9439555a315a79efb09fa67f5a92493e797f4604",
          "url": "https://github.com/reactive/data-client/commit/aa15f29f6b0a3b4ae655e2d114a419a3fc94ac7e"
        },
        "date": 1783861412911,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 132.46,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 40.9,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 303.03,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 303.03,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.66,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 303.03,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 303.03,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.14,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 69.2,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.43,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 198.04,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 156.25,
            "range": "± 10.0%",
            "unit": "ops/s"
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
          "id": "d432eba98aba5841e608a90afd872b236ad0ed0d",
          "message": "pkg: Update validation packages (#3996)\n\n* pkg: Update validation packages\n\n* fix: Align prettier and jest-environment-node for validation upgrades\n\nPrettier 3.9 reformats union types; force jest-environment-node@30.4.1 so React Native's Jest preset no longer ships a 29.x mocker that lacks clearMocksOnScope under Jest 30.4.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n---------\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-07-12T10:26:45-04:00",
          "tree_id": "cdc0243a22ebb3d172e9b12898b0c050de167e79",
          "url": "https://github.com/reactive/data-client/commit/d432eba98aba5841e608a90afd872b236ad0ed0d"
        },
        "date": 1783866593810,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.67,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 350.99,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 46.62,
            "range": "± 9.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 307.77,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.13,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.91,
            "range": "± 13.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 37.66,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 215.08,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 250.16,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 169.49,
            "range": "± 11.0%",
            "unit": "ops/s"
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
        "date": 1783870440839,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 129.87,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.07,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 312.5,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.86,
            "range": "± 10.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 303.03,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 285.71,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.2,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 68.03,
            "range": "± 12.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.78,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 200,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 263.16,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 162.61,
            "range": "± 8.0%",
            "unit": "ops/s"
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
          "id": "93555f877ac658aa3a178226d8c8ba8a53a8e8e5",
          "message": "pkg: Update build packages (#4029)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-12T15:34:31-04:00",
          "tree_id": "fe4f4b68935d5a1ba6a7cf51d170dd075c3b1d80",
          "url": "https://github.com/reactive/data-client/commit/93555f877ac658aa3a178226d8c8ba8a53a8e8e5"
        },
        "date": 1783885075684,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 121.95,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 40.65,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 285.71,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 307.77,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.02,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 270.27,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 277.78,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 6.96,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 63.9,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 30.58,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 185.19,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 227.27,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 141.85,
            "range": "± 6.9%",
            "unit": "ops/s"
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
          "id": "14d6f56984bb612b076125f09baad99c99bbd1d7",
          "message": "pkg: Update all non-major dependencies (#4054)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-25T07:08:37-04:00",
          "tree_id": "b84a18c71922e603507ca7b2676488c2ba632fd7",
          "url": "https://github.com/reactive/data-client/commit/14d6f56984bb612b076125f09baad99c99bbd1d7"
        },
        "date": 1784977904237,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 142.86,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.92,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.25,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 327.96,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.65,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.74,
            "range": "± 13.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.23,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 178.57,
            "range": "± 10.1%",
            "unit": "ops/s"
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
          "id": "3fa47c8d3cdf05aa2af335e46d760b479fdb5c84",
          "message": "pkg(security): Bump transitive CVEs and non-major deps (#4068)\n\n* pkg(security): Bump transitive CVEs and non-major deps\n\nForce patched versions via yarn resolutions and example npm overrides,\nrefresh lockfiles, and fold in open Renovate/Dependabot dependency bumps.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n* fix(ci): Keep antd at 6.5.2 to avoid Yarn quarantine\n\nantd@6.5.4 is quarantined by Yarn's time gate, which broke the CircleCI\nsetup job when github-app is added to the workspace.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n* fix(ci): Deduplicate @types/react for website typecheck\n\nForce a single @types/react/@types/react-dom version via resolutions so\nDocusaurus nested types match the workspace after the 19.2.18 bump.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n* internal(pkg): Drop unnecessary resolution and override pins\n\nKeep lockfile-driven CVE bumps and only retain package.json changes that\nupdate existing entries or are required (@types/react dedupe).\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n* fix(ci): Revert @types/react 19.2.18 for TS 4.0 matrix\n\nThe forced 19.2.18 resolution blocked esmodule-types-4.0 from installing\n@types/react@ts4.0, so tsc 4.0 failed on template literal types.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>\n\n---------\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-08-07T18:19:52-04:00",
          "tree_id": "5608f76ee3a7e15fc4e1ae323d0921cefa1bbc8b",
          "url": "https://github.com/reactive/data-client/commit/3fa47c8d3cdf05aa2af335e46d760b479fdb5c84"
        },
        "date": 1786141369213,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 137.94,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 44.05,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.11,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 327.96,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.9,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 72.2,
            "range": "± 14.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 37.67,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 219.81,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 177.01,
            "range": "± 7.9%",
            "unit": "ops/s"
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
          "id": "a76996a5ed350ce1869a438aab88bf72cdb1ed52",
          "message": "test(react): Lock concurrent rendering GOALS on public APIs (#4094)\n\n* test(react): Add commit-priority probe and streaming SSR harness\n\nInstall a DevTools hook before react-dom/client so suites can record\nscheduler priority, and share two-phase renderToPipeableStream replay\nhelpers for hydrateRoot tests.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Add concurrent probe control suite\n\nCalibrate Immediate vs Normal commits, document discrete-event SyncLane,\nand show that recreating Suspense elements client-renders a pending\nboundary so streamed nodes are not adopted.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Lock startTransition over useSuspense\n\nKeep the committed UI, accept urgent input, and require non-Immediate\nstore publishes for transition/default setResponse without flushSync or\nuseSyncExternalStore.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Add hydrateRoot streaming hydration suite\n\nLock gate-before-consumer identity and in-place reveal, and record\nper-version outcomes for read-then-suspend and two-pending public\nDataProvider topologies.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Assert public cache reads skip useSyncExternalStore\n\nHoist a throwing useSyncExternalStore wrapper so public hooks cannot\ncapture the real API, and label the React 19 use() vs React 18\nuseContext fallback.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* ci: Add React 19.3 ReactDOM matrix row\n\nDelete root React resolutions, install 19.3.0, and run the concurrent\nrendering suites so latest React is locked in CI rather than the 19.2.3 pin.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Run streaming hydration suites on React 18\n\nLoad renderToPipeableStream from the Node server build, hoist React 18\n$RC function declarations onto the global, and lock 18.3/19.2/19.3\nshape 2–3 rows. React 18 default-lane publishes still client-render a\npending sibling; transition publishes keep it dehydrated without host text.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Deduplicate concurrent rendering test harness\n\nShare replayRest, getHydrateRoot, and probe calibration helpers so the\nsuites stop copying stream install and notify-store boilerplate. Keep\nreactCommitProbe as the first import so the DevTools hook still installs\nbefore react-dom/client.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Allow React 18 hydration-update warning in recreate control\n\nThe recreate-Suspense probe client-renders the pending sibling on 18, which\nlogs the pre-hydration update warning. Expect that warning in this case only;\nleave other suites' empty-console afterEach asserts unchanged.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Discover pending Suspense ids and install DevTools in setup\n\nDiscover template[id] from the installed shell (fallback-text + <!--$?-->\nif missing) so React HTML-protocol numbering does not brick the suites.\nInstall __REACT_DEVTOOLS_GLOBAL_HOOK__ in ReactDOM testSetup.js and attach\nthe commit recorder to that object. Share Todo/Endpoint/mockInitialState\nvia concurrentFixtures.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* test(react): Apply follow-up harness to concurrent suites\n\nDrop the import/order ritual and duplicate Immediate/Normal calibration\nfrom hydration/transition. Keep fail-loud calibration in probe-controls.\nPreserve the React 18 hydration-update allowlist.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* docs: Add fully concurrent rendering GOALS bullet\n\nLock the public @data-client/react concurrent-rendering goal with the\ntests on this PR. Same wording as HOLD 4090, without adapter APIs:\nuseTransition/startTransition over useSuspense, streaming SSR, hydration;\nstore reads must not force SyncLane; older React may use a labeled fallback.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-09-18T11:16:54-04:00",
          "tree_id": "8d43aaa79433987fcf0dc3330c110b138d71dff8",
          "url": "https://github.com/reactive/data-client/commit/a76996a5ed350ce1869a438aab88bf72cdb1ed52"
        },
        "date": 1789744811389,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 125,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 39.84,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 312.5,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 294.12,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.39,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 263.16,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 277.78,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.22,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 71.43,
            "range": "± 12.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 32.95,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 188.68,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 250,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 158.77,
            "range": "± 8.3%",
            "unit": "ops/s"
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
          "id": "f343f9d42a12f3ad763fac96362166d3b3156b69",
          "message": "fix(core): Allow controller.set() with Array schemas (#4103)\n\n* fix(core): Allow controller.set() with Array schemas\n\ncontroller.set([Entity], rows) and controller.set(new schema.Array(Entity), rows)\nalready batch-write at runtime (one SET action, one normalize), but the\nQueryable constraint rejected Array schemas because their queryKey is undefined.\nAdd an overload for Array schemas that takes only the value.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* chore: Format controller-set-array changeset\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* docs(skills): Teach controller.set([Entity], rows) batch writes\n\nAdd a short batch-write gotcha to the data-client-manager and\ndata-client-react skills, with evals that fail a per-row\ncontroller.set(Entity, ...) loop or a setResponse/push-endpoint\nworkaround and pass controller.set([Entity], rows).\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* fix(core): Keep Entities off the Array set() overload\n\nEntity's any-typed normalize/queryKey matched the Array overload, so\ncontroller.set(Entity, [row]) typechecked but was a runtime no-op.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* docs: Tighten controller.set Array wording in docs, skills, and evals\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* docs: Document batch set() for streams; batch coin-app ticker writes\n\n- managers.md: add \"Batching high-frequency updates\" with a buffered\n  set([Entity], rows) flush; fix stream example's controller reference\n- Controller.md: anchor the Array form, note pk()/process() get no args\n- Array.md: show ctrl.set([User], rows)\n- DevTools predicate examples also skip batched [Ticker] writes\n- coin-app StreamManager buffers ticker messages and flushes them with\n  one set([Ticker], rows) per 50ms; Ticker.process tolerates empty args\n- skills: fold batch-write guidance into one line each; drop evals\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n* fix(coin-app): Reset stream buffer state on cleanup so re-init flushes\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n* docs(blog): Start draft v0.19 release post with batch Controller.set()\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n* docs: Show before/after for batch set() in changeset and blog\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n* bench: Compare per-row set() to batch set([Entity], rows); chart in v0.19 post\n\nAdds core suite benchmarks 'setMany {50,500}x one-per-row' and\n'setMany {50,500} batch' writing into a 500-entity store. Locally the\nbatch is ~20x faster for 50 rows and ~95x for 500 rows.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n* docs: Show set([Entity], rows) signature in Controller docs; restore skill evals\n\nAddresses staff review: the Controller.set heading only showed the\n...args form, and the skill evals belong with this change.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n* docs: Note same-pk rows in a batch skip shouldReorder; keep latest ticker per product\n\nCoin-app buffers only the latest message per product so batched writes keep\nTicker.shouldReorder() ordering. Clarify the DevTools tip applies to [Ticker].\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01QygSDvhjbnZRtLhyLvuBB8\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-03T18:56:16-04:00",
          "tree_id": "63c79a12d7a83f28b16ab23a015659d908a845c2",
          "url": "https://github.com/reactive/data-client/commit/f343f9d42a12f3ad763fac96362166d3b3156b69"
        },
        "date": 1791068346411,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 163.93,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 54.35,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.88,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 54.06,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 377.49,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.84,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 80.01,
            "range": "± 14.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 44.44,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 333.33,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 194.19,
            "range": "± 8.7%",
            "unit": "ops/s"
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
          "id": "8b3bb892b61bf433abed923e33446f3d6be16e5d",
          "message": "fix(core): Type batch controller.set() rows; allow Union and Invalidate (#4130)\n\n* fix(core): Type batch controller.set() rows and reject multi-Entity arrays\n\nThe Array overload of controller.set() accepted any Schema[] with untyped\nrows, so [User, Admin] (throws in dev, uses User in prod), [[User]],\n[() => 1] and [{ bogus: 1 }] typechecked, as did ctrl.set([User], [1]).\n\nNow the schema must hold a single Entity or Union, in an array, a\nschema.Array, or a schema.Values (which takes rows keyed by id). Rows are\ntyped by the Entity's fields, with number/string coercion; object values\nstay open since rows are raw input. Polymorphic rows may carry a\ndiscriminator that is not an Entity field, and untyped Entities like\nEntityMixin accept any row.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MbthieGWrKshPjDkH7mGz2\n\n* refactor(core): Simplify batch set() types\n\nName the Entity map shape once, drop constraint members the value type\nalready enforces, reuse Denormalize<> for Array/Values rows, and collapse\nSetField's tail branches.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MbthieGWrKshPjDkH7mGz2\n\n* fix(core): Keep schema.Object off the batch set() overload\n\nRestore the schemaKey() member; schema.Object's queryKey() returns any, so\nqueryKey(): undefined alone no longer excluded it. Adds type tests for\nschema.Object with keyed rows and schema.Lazy.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MbthieGWrKshPjDkH7mGz2\n\n* test(react): Construct schema.Lazy correctly in batch set() type tests\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MbthieGWrKshPjDkH7mGz2\n\n* feat(core): Allow batch delete with set([Invalidate(Entity)], rows)\n\nType batch set() elements by what makes them writable: one row normalizes to\none stored entity (_normalizeNullable() returns an entity ref). That admits\nEntity, Union and Invalidate, and keeps out Query/All (lists) and\nCollection (keyed by args). Docs lead with Union and Invalidate examples.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MbthieGWrKshPjDkH7mGz2\n\n* refactor(core): Move batch set() types to setManyTypes.ts\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01MbthieGWrKshPjDkH7mGz2\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-04T11:12:39-04:00",
          "tree_id": "292ca611e7d07e8482f72780cfeee9b0bfd5e59b",
          "url": "https://github.com/reactive/data-client/commit/8b3bb892b61bf433abed923e33446f3d6be16e5d"
        },
        "date": 1791126932554,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 175.44,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 52.22,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 55.26,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 339.08,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.58,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 79.68,
            "range": "± 10.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 46.73,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 250,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 333.33,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 192.31,
            "range": "± 8.7%",
            "unit": "ops/s"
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
        "date": 1791127411956,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 212.77,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 63.7,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 465.37,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 454.55,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 63.9,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 408.33,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 444.66,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.2,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 114.29,
            "range": "± 13.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 58.49,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 294.12,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 416.67,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 243.9,
            "range": "± 8.8%",
            "unit": "ops/s"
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
          "id": "cc57a77d2e563071926f50cb9054516d2ab9101e",
          "message": "fix(endpoint): Make Entity classes assignable to EntityInterface (#4149)\n\n* fix(endpoint): Make Entity.pk() args readonly to match EntityInterface\n\nEntity classes now satisfy normalizr's EntityInterface, so Controller\ndrops its private EntityLike workaround. Endpoint's own EntityInterface\nalso takes readonly args, so both contracts match.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01F92DVcdVpL6sVLSA69App5\n\n* docs(changeset): Only static pk() overrides need readonly args\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01F92DVcdVpL6sVLSA69App5\n\n* fix(endpoint): Keep Entity.pk() readonly-args change non-breaking\n\nDeclare static pk() with method syntax so subclass overrides that type\nargs as a mutable array still compile. Revert endpoint EntityInterface\nand keep core's loose EntityLike so mixed package versions keep working.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01F92DVcdVpL6sVLSA69App5\n\n* fix(core): Use EntityInterface for batch set() schemas\n\nEntity now satisfies EntityInterface, so the private EntityLike type is\nno longer needed. Batch set() is unreleased, so this only requires\nmatching endpoint versions for a new feature.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01F92DVcdVpL6sVLSA69App5\n\n* docs: Track deferred Entity pk() cleanups; recommend readonly args\n\nAdd plans/next-breaking-release.md for the compatibility shims, and note\nin the v0.19 blog and changeset that static pk() overrides should type\nargs as readonly ahead of that release.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01F92DVcdVpL6sVLSA69App5\n\n* internal: Document breaking change strategy as a cursor rule\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01F92DVcdVpL6sVLSA69App5\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-04T12:55:04-04:00",
          "tree_id": "0ba57b8ca10b5708f473051ae78a3ab0312c7e10",
          "url": "https://github.com/reactive/data-client/commit/cc57a77d2e563071926f50cb9054516d2ab9101e"
        },
        "date": 1791133090275,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 140.85,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.1,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.96,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.77,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 72.2,
            "range": "± 14.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.03,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 208.33,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 173.93,
            "range": "± 9.8%",
            "unit": "ops/s"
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
          "id": "74e67fa2c4f9f104f5b7a49e877a48e5963e4bd2",
          "message": "fix: Deleted entities return undefined instead of an internal Symbol (#4150)\n\n* fix(core): Return undefined instead of INVALID symbol from getResponseMeta\n\nDeleted entities leaked the internal INVALID symbol as data through\ngetResponse()/fetchIfStale() and into useCache()/useDLE() (React and Vue)\nand Vue useSuspense(). Map it to undefined like get() and getQueryMeta().\n\nAlso share the Vue useCache()/useDLE() response logic in useCacheResponse().\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LJicJQAHR76VGM7mYL6Ygt\n\n* test: share errored state in getResponse tests; blog: note deleted entity fix\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LJicJQAHR76VGM7mYL6Ygt\n\n* refactor(vue): Drop useSuspense INVALID check now that getResponseMeta maps it\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LJicJQAHR76VGM7mYL6Ygt\n\n* refactor(vue): Share response setup across Vue composables (#4152)\n\n* refactor(vue): Share response setup across useSuspense, useFetch, useCacheResponse\n\nExtract stateRef/controller/resolvedArgs/argsKey/responseMeta and the GC\nrefcount watch into useResponseMeta(). Vue useFetch() now holds GC refs\nwhile mounted, like React useFetch().\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KfSmjsGHGGSxfsj8ve7NHA\n\n* refactor(vue): Share GC refcount watch with useQuery\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KfSmjsGHGGSxfsj8ve7NHA\n\n* refactor(vue): Share isStale() across useSuspense, useFetch, useDLE\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KfSmjsGHGGSxfsj8ve7NHA\n\n* docs(blog): Note Vue useFetch GC fix\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KfSmjsGHGGSxfsj8ve7NHA\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>\n\n* docs(changeset): Show the user-facing impact of the deleted entity Symbol\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LJicJQAHR76VGM7mYL6Ygt\n\n* docs(blog): Explain deleted entity fix impact and workaround removal\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LJicJQAHR76VGM7mYL6Ygt\n\n* docs(blog): Use DiffEditor for deleted entity workaround removal\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LJicJQAHR76VGM7mYL6Ygt\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-04T13:46:08-04:00",
          "tree_id": "2a989f85741e34cd04a01750a9c2b0480476a9a0",
          "url": "https://github.com/reactive/data-client/commit/74e67fa2c4f9f104f5b7a49e877a48e5963e4bd2"
        },
        "date": 1791136130963,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 192.31,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 58.82,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 526.32,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 571.9,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 58.66,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 454.55,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 500,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 14.2,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 131.58,
            "range": "± 16.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 53.33,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 322.58,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 434.78,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 277.78,
            "range": "± 8.5%",
            "unit": "ops/s"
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
          "id": "a82758cd1998e58d7ad280407db28bd84f5d7b18",
          "message": "fix(core): Type controller.set() values by schema (#4133)\n\n* fix(core): Type controller.set() values by schema\n\ncontroller.set() typed its value (and updater return) as `{}`, so\n`set(new schema.All(User), 42)` or `set(UserResource.getList.schema, 'x')`\ntypechecked. Values are now the raw input the schema normalizes: Entity\nfields, rows for Collection/All, and a Query's inner schema input.\nBatch set() shares the same row typing.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01BN4uSb49CL2pwcZFnTCJkc\n\n* enhance(core): Simplify controller.set() value types\n\nOne overload for value or updater; SetRow handles primitives; rename the\nQuery unwrap to InputSchema and exclude Entity with pk?: never.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01BN4uSb49CL2pwcZFnTCJkc\n\n* enhance(core): Speed up controller.set() value type checking\n\n- Infer S from the schema only (SkipInfer), so TS doesn't walk the value\n  against every conditional in SetValue\n- Merge a Union's members into one row type instead of a union of rows,\n  so each row is one comparison rather than one per member\n- Keep string/number literal fields exact\n\nOn a 30-member Union with 1000 updater calls, check time drops from\n16.8s to 4.7s (master, with untyped values: 3.3s); other extreme cases\nare now at or below master.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01BN4uSb49CL2pwcZFnTCJkc\n\n* fix(core): Unwrap nested Queries in set() value types; document Union row tradeoff\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01BN4uSb49CL2pwcZFnTCJkc\n\n* docs(blog): Interactive demo of typed controller.set() values\n\nRegenerate the playground's @data-client editor types so the demo\nreflects v0.19 set() typing.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01BN4uSb49CL2pwcZFnTCJkc\n\n* docs(blog): Move typed set() section under Other improvements\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01BN4uSb49CL2pwcZFnTCJkc\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-04T14:08:40-04:00",
          "tree_id": "eb6fbc6feb6b0f23f1cb3943a6d6e90ccdf6a367",
          "url": "https://github.com/reactive/data-client/commit/a82758cd1998e58d7ad280407db28bd84f5d7b18"
        },
        "date": 1791137464418,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 200,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 67.11,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 526.32,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 476.19,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 67.57,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 416.67,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 526.32,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 23.56,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 119.05,
            "range": "± 11.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 55.71,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 303.03,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 256.41,
            "range": "± 7.8%",
            "unit": "ops/s"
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
          "id": "b23988347fcb403b402a1aaffe69f98140e5e8f2",
          "message": "internal(react): Type hook implementation return values (#4147)\n\n* internal(react): Type hook implementation return values\n\nOverloaded useSuspense, useDLE and useLive declared their implementation\nsignature `: any`, so TypeScript never checked the overloads against the body.\nDeclare the real container type (with `unknown` inner values) and drop casts\nthat only existed for the old `any`. useDLE now keeps the cached value and the\nloading-adjusted value in separate consts, since reassigning `data` widened it.\n\nAdd a no-restricted-syntax lint rule against `any` (or `Promise<any>`) on\noverload implementation signatures in packages/*/src. Vue is excluded until\n#4114 and #4125 land.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KQdp9wSRM7XD2RXNrrKTCc\n\n* internal: Simplify overload lint rule and cover class methods\n\nCollapse the selectors into one, match `any` anywhere in the implementation's\nreturn annotation, and cover class method overloads. That flagged\nCollection.denormalize, which now returns `unknown`.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KQdp9wSRM7XD2RXNrrKTCc\n\n* internal(react): Add compile-time tests for hook return types\n\nPin every useSuspense, useLive and useDLE overload (schema and plain\nendpoints, null args, DLE discrimination), including that none resolve to\n`any`. Implementation signatures aren't visible to callers, so these guard\nthe public types the lint rule can't see.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KQdp9wSRM7XD2RXNrrKTCc\n\n* internal(react): Move hook type tests to typescript-tests\n\nFollow the repo's convention for compile-time-only tests (checked by\ntsconfig.test.json, not run by jest). Drop the notAny helper since each\n@ts-expect-error already fails on `any`, and make the useLive and plain\nuseDLE cases match the others.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KQdp9wSRM7XD2RXNrrKTCc\n\n* internal(react): Limit compile tsconfig to src\n\nAdding typescript-tests to the package tsconfig broke `tsc --build`, since\nthe compile config inherited that include despite rootDir src. Match\nendpoint's tsconfig.compile.json.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01KQdp9wSRM7XD2RXNrrKTCc\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-04T14:32:32-04:00",
          "tree_id": "1155495d57cea0a3871609a14c7f346ba43d1128",
          "url": "https://github.com/reactive/data-client/commit/b23988347fcb403b402a1aaffe69f98140e5e8f2"
        },
        "date": 1791138924441,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 175.44,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 55.71,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 454.55,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 454.55,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 56.03,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 408.33,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 416.67,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 14.71,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 85.84,
            "range": "± 16.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 47.96,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 263.16,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 357.14,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 212.77,
            "range": "± 8.3%",
            "unit": "ops/s"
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
          "id": "159c9633679d95427fe4f626aec341c76e4578f8",
          "message": "fix(core): Speed up Redux DevTools serialization of timestamps (#4163)\n\n* fix(core): Reuse DevTools date formatter instead of creating one per timestamp\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJNAqsGkg5XHQYV9Bp5DXx\n\n* docs(blog): Note DevTools serialization speedup in v0.19\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJNAqsGkg5XHQYV9Bp5DXx\n\n* docs(blog): Chart the DevTools serialization speedup in v0.19\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJNAqsGkg5XHQYV9Bp5DXx\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T04:12:32-04:00",
          "tree_id": "fddbf1b3203341bcac2411bf8378905db86b94a0",
          "url": "https://github.com/reactive/data-client/commit/159c9633679d95427fe4f626aec341c76e4578f8"
        },
        "date": 1791188137075,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 137.94,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 44.55,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 43.01,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 298.57,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 317.54,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.29,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 79.06,
            "range": "± 15.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 37.31,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 170.95,
            "range": "± 7.6%",
            "unit": "ops/s"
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
          "id": "eb8aacdfc0ecd381c41165e5504f35f5eeaf88fe",
          "message": "pkg: Update non-major dependencies (excluding React Native) (#4187)\n\nThe non-React Native half of Renovate's #4059. yarn.lock regenerated with\nyarn (dedupe --strategy highest); example npm lockfiles regenerated with\nnpm 11.\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-10-05T13:16:00-04:00",
          "tree_id": "ccad8ceb4d58738994c881bf3feb0afd7f42a72f",
          "url": "https://github.com/reactive/data-client/commit/eb8aacdfc0ecd381c41165e5504f35f5eeaf88fe"
        },
        "date": 1791220747667,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 132.46,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.29,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.64,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 303.03,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 357.14,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.23,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 77.52,
            "range": "± 14.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.42,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 194.19,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 243.9,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 166.67,
            "range": "± 9.3%",
            "unit": "ops/s"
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
          "id": "10e15cccf43a2bdbc9b48a65d9d3f2cc72847a89",
          "message": "enhance(core): Check set() Union rows per member (#4179)\n\n* enhance(core): Check set() Union rows per member\n\nA Union row is now checked against the member its discriminator selects,\nwithout the index signature that let a row fall through to another member.\nSpread updaters on a 30-member Union check about 3x faster than before\n(TS 6: 9.4s to 3.3s per 1000 calls), and rows that mix members' fields or\ncarry unknown keys are now errors.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01GzkTc2gisCbeWKi5F3v472\n\n* docs(blog): Link the set() updater speedup\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01GzkTc2gisCbeWKi5F3v472\n\n* docs: Note Union rows need literal discriminators to check per member\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01GzkTc2gisCbeWKi5F3v472\n\n* internal: Update type-check budget for per-member Union rows\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01GzkTc2gisCbeWKi5F3v472\n\n* docs(blog): Re-time Typical app row over 10 runs\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01GzkTc2gisCbeWKi5F3v472\n\n* docs(blog): Re-time every type-check benchmark over 10 runs\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01GzkTc2gisCbeWKi5F3v472\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T14:00:35-04:00",
          "tree_id": "89aad3a637a6ae92691b04845f2725031c9decd5",
          "url": "https://github.com/reactive/data-client/commit/10e15cccf43a2bdbc9b48a65d9d3f2cc72847a89"
        },
        "date": 1791223410353,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 173.93,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 53.76,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 425.72,
            "range": "± 10.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 55.26,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 408.33,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.71,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 84.03,
            "range": "± 15.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 45.98,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 263.16,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 333.33,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 204.17,
            "range": "± 9.8%",
            "unit": "ops/s"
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
          "id": "0ca688fa18f02fc120ab5722aeab5a2e56b1ae6e",
          "message": "ci: Queue benchmark master push runs instead of cancelling them (#4211)\n\nBenchmark workflows share one concurrency group for master pushes. With\nGitHub's default single pending slot, a third quick push cancels the\npending one and marks master red. Push runs now use queue: max; PR runs\nkeep cancel-in-progress.\n\n\nClaude-Session: https://claude.ai/code/session_01FbcU32urUKzbRdg672xQUG\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T19:57:04-04:00",
          "tree_id": "54e9afa7ab7bb474602d2387108db5b1dc63fe31",
          "url": "https://github.com/reactive/data-client/commit/0ca688fa18f02fc120ab5722aeab5a2e56b1ae6e"
        },
        "date": 1791244819980,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.96,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.95,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 312.5,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.86,
            "range": "± 9.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 69.93,
            "range": "± 14.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.85,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 208.33,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 263.16,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 172.47,
            "range": "± 10.1%",
            "unit": "ops/s"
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
        "date": 1791246169841,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.92,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.83,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 344.83,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 327.96,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.2,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 312.5,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.89,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.64,
            "range": "± 16.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.78,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 208.33,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 168.08,
            "range": "± 10.0%",
            "unit": "ops/s"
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
        "date": 1791246366056,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 140.85,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.86,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 350.99,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.14,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.51,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.31,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.63,
            "range": "± 14.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.3,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 215.08,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 173.93,
            "range": "± 10.5%",
            "unit": "ops/s"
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
          "id": "47502c664df913297fba3e5011a975dfd01c0d8d",
          "message": "fix: Type FETCH action.meta.promise as Promise (#4227)\n\n* fix: Type FETCH action.meta.promise as Promise\n\ncreateFetch always creates a real Promise, so managers can now call\n.finally()/.catch() on it. Restores the .finally MetricsManager docs example.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01T7W8qPpSd8d4KvckzscoNv\n\n* docs: Catch the derived finally() promise in the MetricsManager example\n\nA bare .finally() rejects again on a failed fetch, causing an unhandled\nrejection in apps that copy the example.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01T7W8qPpSd8d4KvckzscoNv\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T20:34:16-04:00",
          "tree_id": "fd97ca4d05921306a54e33ee6a16ea70dfe8228f",
          "url": "https://github.com/reactive/data-client/commit/47502c664df913297fba3e5011a975dfd01c0d8d"
        },
        "date": 1791247042973,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 160.01,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 52.49,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 55.56,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 370.37,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 384.62,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 14.09,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 83.34,
            "range": "± 13.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 46.08,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 312.5,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 188.68,
            "range": "± 7.5%",
            "unit": "ops/s"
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
          "id": "46f1f24bcb04824805747ed2a1effe7baece337c",
          "message": "fix(core): Type controller.set() with a single Invalidate (#4230)\n\n* fix(core): Type controller.set() with a single Invalidate\n\n`ctrl.set(new Invalidate(Post), { id: '5' })` worked at runtime but\nfailed to type-check, since Invalidate isn't Queryable. The batch set()\noverload now also accepts Invalidate schemas, typing the row by the\nEntity's fields. It takes no args and no updater, like batch set().\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Qp3vZmf4Z7EDq4zKUvfDfJ\n\n* chore(website): Regenerate playground editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Qp3vZmf4Z7EDq4zKUvfDfJ\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T20:40:43-04:00",
          "tree_id": "56f1fea2096a6327d7cd6bca34e229ddfe945a04",
          "url": "https://github.com/reactive/data-client/commit/46f1f24bcb04824805747ed2a1effe7baece337c"
        },
        "date": 1791247440207,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.64,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.15,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 289.92,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 277.78,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.31,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.63,
            "range": "± 11.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.9,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 200,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 158.73,
            "range": "± 9.2%",
            "unit": "ops/s"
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
          "id": "b55696c72ad3e73e0a2f50d3751c7104cd4ad9ee",
          "message": "fix: Accept Controller subclasses in DataProvider and DataClientPlugin types (#4228)\n\n* fix: Accept Controller subclasses in DataProvider and DataClientPlugin types\n\nA plain `class MyController extends Controller` failed to type-check as\nthe Controller option, since `typeof Controller` has a generic\nconstructor. Type the option as a constructor taking { gcPolicy } and\nreturning a Controller, and drop the generic workaround in ActController.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01RQRrz45Jpij7MBho8N4Xj5\n\n* fix: Accept Controller subclasses in MockController(); blog entry\n\nAlso align the Controller option headings in the DataProvider and\nDataClientPlugin docs with their interface blocks.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01RQRrz45Jpij7MBho8N4Xj5\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T20:43:59-04:00",
          "tree_id": "9dd4a7d841c65b6c1390cb46796fefb9a47747df",
          "url": "https://github.com/reactive/data-client/commit/b55696c72ad3e73e0a2f50d3751c7104cd4ad9ee"
        },
        "date": 1791247638265,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 133.33,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 45.05,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 327.96,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 333.33,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 39.14,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 357.14,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 350.99,
            "range": "± 10.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.38,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 77.82,
            "range": "± 14.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 37.38,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 294.12,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 165.3,
            "range": "± 9.7%",
            "unit": "ops/s"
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
          "id": "31b182033106d5ce44352481577d3c321e39ebe9",
          "message": "fix: Parse declarations on TypeScript 4.0–4.4 (#4232)\n\n* fix: Parse @data-client declarations on TypeScript 4.0-4.4\n\nEmit separate `import type` statements instead of inline `type`\nspecifiers, which TypeScript < 4.5 can't parse even with skipLibCheck.\nLint against inline type specifiers, type-check react subpaths and\n@data-client/test on every TS in CI, and add a Vue typetest (TS >= 4.5).\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01RcdHPq6pDjEct8MLnsMeSf\n\n* internal: Parse every published declaration on each matrix TypeScript\n\nCatches syntax newer than the supported TypeScript on entry points no\ntypetest imports. Also reuse the libcheck tsconfig for the Vue typetest\nand move the Vue TypeScript note into the TypeScript section.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01RcdHPq6pDjEct8MLnsMeSf\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T21:28:48-04:00",
          "tree_id": "b2ac419b32f8ab9c003b6dd79c493ef37c062837",
          "url": "https://github.com/reactive/data-client/commit/31b182033106d5ce44352481577d3c321e39ebe9"
        },
        "date": 1791250332116,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 132.46,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.46,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 307.77,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 38.91,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 303.03,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.91,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.07,
            "range": "± 13.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.65,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 200,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 256.41,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 166.67,
            "range": "± 9.1%",
            "unit": "ops/s"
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
          "id": "954b1e9041ba47b39b9ffdd53a55b0b16adc8675",
          "message": "fix(react): Type prepareStore()'s store as a redux Store (#4238)\n\n* fix(react): Type prepareStore()'s store as a redux Store\n\nreact-redux's <Provider> rejected prepareStore()'s store, typed as a\nminimal { getState, subscribe }. Type it as the vendored redux Store and\nrestore replaceReducer() and [Symbol.observable]() in the vendored\ncreateStore so the type matches what it returns.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01YY2pHnmcWHzdQTJcPopPKQ\n\n* test(react): Run react-redux Provider test on React 18+; simplify\n\nreact-redux 9 needs React 18, so the React 17 CI job can't render\n<Provider>. Drop a redundant typed local and keep the vendored\nobservable() verbatim from redux 5.0.1.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01YY2pHnmcWHzdQTJcPopPKQ\n\n* fix(react): Stub replaceReducer and observable instead of vendoring them\n\nreact-redux's types need the members but never call them, so throwing\nstubs typed as never keep the type honest without the extra bytes.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01YY2pHnmcWHzdQTJcPopPKQ\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-05T23:24:30-04:00",
          "tree_id": "e013867055510a8d5db2a336601189ef633104ec",
          "url": "https://github.com/reactive/data-client/commit/954b1e9041ba47b39b9ffdd53a55b0b16adc8675"
        },
        "date": 1791257264003,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 173.93,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 51.95,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 408.33,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 363.76,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.3,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 370.37,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 14,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 81,
            "range": "± 15.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 43.67,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 322.58,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 200,
            "range": "± 10.9%",
            "unit": "ops/s"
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
        "date": 1791300492801,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 139.87,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.75,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 312.5,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.3,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 298.57,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 303.31,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 6.71,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 70.92,
            "range": "± 11.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.4,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 192.31,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 168.08,
            "range": "± 9.9%",
            "unit": "ops/s"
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
          "id": "fc4b015ca0899a2685af881d17f765dce27ffc1a",
          "message": "fix(test): Fixture args accept readonly tuples (#4250)\n\nFixtures written with `args: [...] as const` were rejected because\n`args` was typed as the mutable `Parameters<E>`. Type it as\n`Readonly<Parameters<E>>` in @data-client/core/mock and @data-client/test,\nrestore `as const` in the docs examples #4246 dropped, and add a\n`fixtures` typeperf scenario.\n\n\nClaude-Session: https://claude.ai/code/session_01K9dm6BAco8rRjbd6aLcJZB\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-06T12:15:55-04:00",
          "tree_id": "66dde639d9ebf8e2fe87c9815e4de35db520bd95",
          "url": "https://github.com/reactive/data-client/commit/fc4b015ca0899a2685af881d17f765dce27ffc1a"
        },
        "date": 1791303570780,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 169.49,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 51.95,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.62,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 416.67,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.38,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 80.65,
            "range": "± 15.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 46.73,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 250,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 322.58,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 192.31,
            "range": "± 8.0%",
            "unit": "ops/s"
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
        "date": 1791414698317,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 135.14,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.24,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 392.31,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 363.76,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.05,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.47,
            "range": "± 10.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.13,
            "range": "± 14.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.3,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 289.92,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 8.7%",
            "unit": "ops/s"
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
        "date": 1791429773240,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 117.65,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.29,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 333.33,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.25,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 317.54,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.12,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 75.76,
            "range": "± 10.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.91,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 188.68,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 190.49,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 169.49,
            "range": "± 7.7%",
            "unit": "ops/s"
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
        "date": 1791602883812,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.86,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.67,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 327.96,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.39,
            "range": "± 10.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 96.15,
            "range": "± 11.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.91,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 219.81,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 303.03,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 183.5,
            "range": "± 9.3%",
            "unit": "ops/s"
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
          "id": "2df300abae32b55031f3d0ea7ff167f66b8852b5",
          "message": "fix(normalizr): set([Entity], rows) types with exactOptionalPropertyTypes (#4312)\n\n* fix(normalizr): set([Entity], rows) types with exactOptionalPropertyTypes\n\nEntityInterface's optional maxEntityDepth and cacheWith now accept undefined,\nso Entity classes (which declare maxEntityDepth?: number | undefined) satisfy it\nwhen exactOptionalPropertyTypes is on, as in the website's playground editor.\n\nThe docs example checker now uses the editor's exactOptionalPropertyTypes for\nReact examples, so this class of editor-only error fails CI.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01URQtAdEQvgzt8KxtmdEvSE\n\n* chore: regenerate skill references\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01URQtAdEQvgzt8KxtmdEvSE\n\n* refactor(website): share the playground editor's type-check flags with the docs example check\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01URQtAdEQvgzt8KxtmdEvSE\n\n* chore(ci): run the docs example check when the editor's type-check flags change\n\nAlso restores why noImplicitAny is off, next to the shared flags.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01URQtAdEQvgzt8KxtmdEvSE\n\n* docs(website): checkExamples header says only React examples match the editor\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01URQtAdEQvgzt8KxtmdEvSE\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-11T17:25:44Z",
          "tree_id": "ed2ec70c4d3d927ce689b1def480b280a8f0815a",
          "url": "https://github.com/reactive/data-client/commit/2df300abae32b55031f3d0ea7ff167f66b8852b5"
        },
        "date": 1791739799545,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 173.93,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 53.48,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 416.67,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 55.71,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 344.83,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 377.49,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.44,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 86.21,
            "range": "± 15.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 46.51,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 243.9,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 333.33,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 196.15,
            "range": "± 9.1%",
            "unit": "ops/s"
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
          "id": "cb6d9f21ae73ab79ac5f1d6aea04f68d7c2c6336",
          "message": "enhance(rest): Type getOptimisticResponse() returns by schema (#4198)\n\n* enhance(rest): Type getOptimisticResponse() returns by schema\n\ngetOptimisticResponse() returned ResolveType<F>, which is `any` for any\nendpoint without a typed process(), so its return was never checked.\nIt now returns the raw input the schema normalizes (like a\nController.set() value) in those cases.\n\n- Move SetValue types from core into normalizr, mirrored in endpoint\n- EndpointExtraOptions takes the schema as an optional second param\n- resource().extend({...}): endpoints whose options set no generic\n  member (only getOptimisticResponse) fall back to the endpoint's args\n- resource().extend(key) no longer retypes an existing key from `get`\n  when its own overload fails, which hid errors\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* internal: Share IsUnion in rest types, drop dead test lines\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* docs(blog): Link optimistic response types PR\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* internal: Fail CI when endpoint's SetValue mirror drifts from normalizr's\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* internal: Move IsUnion to its own file so the TS 4.0 types see it\n\nThe hand-written ts4.0 utiltypes override doesn't export it.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* internal: Regenerate playground editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* internal: Cover Invalidate in the SetValue mirror test\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* fix(rest): Type object-form extend getOptimisticResponse with an overridden schema\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* internal: Regenerate playground editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* fix(endpoint): Type Endpoint.extend getOptimisticResponse by its schema\n\nEndpoint.extend() constrained options with the default schema, so\ngetOptimisticResponse() went unchecked when the fetch resolves any; it now\nuses the options' schema, else the endpoint's. The TS 4.2 overlay also\npasses the schema to EndpointExtraOptions.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n* fix(endpoint): Keep getOptimisticResponse() untyped for schema: null\n\nnormalize() treats null like undefined (no schema), so getOptimisticResponse()\nreturns the fetch's resolved type for both. Also cover resource().extend()'s\nnew-key and function forms.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01TZb5b5RZW46WNQRDrBWFC4\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-12T04:09:50Z",
          "tree_id": "d15f0f32523f48c436acf6abe29f8afa12191e16",
          "url": "https://github.com/reactive/data-client/commit/cb6d9f21ae73ab79ac5f1d6aea04f68d7c2c6336"
        },
        "date": 1791778565609,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 129.04,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.59,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 312.5,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 327.96,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 41.41,
            "range": "± 11.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 327.96,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.11,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 70.42,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.01,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 196.08,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 256.41,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 166.67,
            "range": "± 9.3%",
            "unit": "ops/s"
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
        "date": 1791842460436,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 217.39,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 68.97,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 645.83,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 555.56,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 71.69,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 476.19,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 500,
            "range": "± 12.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.49,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 118.35,
            "range": "± 13.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 59.88,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 322.58,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 250.16,
            "range": "± 11.3%",
            "unit": "ops/s"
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
        "date": 1791930793916,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 129.87,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 40.98,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 322.58,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.25,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 285.71,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 285.71,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 7.07,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 69.69,
            "range": "± 12.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.09,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 202.04,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 263.16,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 161.29,
            "range": "± 9.5%",
            "unit": "ops/s"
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
        "date": 1791935953684,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 173.93,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 49.63,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.14,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.76,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 317.54,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.23,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 90.09,
            "range": "± 14.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 43.86,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 224.75,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 322.58,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 6.7%",
            "unit": "ops/s"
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
          "id": "4829b1033a24f52e2a1d0e5a03532f9cfa4f525f",
          "message": "pkg: Update react-native to 0.87.1 (#4355)\n\n* pkg: Update react-native to 0.87.1\n\nReact Native 0.87 removed InteractionManager, which the native useSuspense,\nuseFetch, useDLE, GCPolicy and IdlingNetworkManager used. Keep using it where\nReact Native still provides it, and fall back to requestIdleCallback.\n\nMap react-native/setup-env for jest (only exposed via package exports in\n0.87) and polyfill requestIdleCallback in the native jest environment.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0168AAhQCiVrG1C6JWvjQZUY\n\n* fix(react): Read InteractionManager through a default import\n\nA namespace import of react-native enumerates every export, which evaluates\nall of its lazy getters under Metro's experimentalImportSupport and skips the\nnon-enumerable InteractionManager stub in 0.87.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0168AAhQCiVrG1C6JWvjQZUY\n\n* enhance: Simplify idleCallback InteractionManager detection\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0168AAhQCiVrG1C6JWvjQZUY\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-14T00:08:10Z",
          "tree_id": "51a7db8001fbfae65ca873ec8c1e18c7bf0aa3da",
          "url": "https://github.com/reactive/data-client/commit/4829b1033a24f52e2a1d0e5a03532f9cfa4f525f"
        },
        "date": 1791936741507,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 138.89,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.48,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 363.76,
            "range": "± 12.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.14,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.66,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 350.99,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.36,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.34,
            "range": "± 13.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.39,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 222.22,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 178.57,
            "range": "± 9.1%",
            "unit": "ops/s"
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
        "date": 1791942653080,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 132.46,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.37,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 333.33,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 45.77,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 303.03,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.2,
            "range": "± 11.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 77.52,
            "range": "± 12.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.34,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 270.27,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 168.08,
            "range": "± 9.6%",
            "unit": "ops/s"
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
        "date": 1791942850155,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 144.93,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 45.25,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 416.67,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 392.31,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 47.96,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 357.14,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 377.49,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.67,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 95.7,
            "range": "± 13.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 40,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 243.9,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 322.58,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 186.93,
            "range": "± 10.7%",
            "unit": "ops/s"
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
        "date": 1791943375086,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 43.57,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 344.83,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 303.03,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 44.55,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 285.71,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 307.77,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.05,
            "range": "± 11.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 72.99,
            "range": "± 11.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.03,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 277.78,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 172.41,
            "range": "± 10.2%",
            "unit": "ops/s"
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
          "id": "2830db290c502691490d9a66004a7265a11fbd53",
          "message": "pkg: Update `@types/node` to v26 (#4365)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T02:19:12Z",
          "tree_id": "bee5b363e89de57886e69aa097169d1ea853bbf2",
          "url": "https://github.com/reactive/data-client/commit/2830db290c502691490d9a66004a7265a11fbd53"
        },
        "date": 1791944603897,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.06,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.5,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 344.83,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 312.5,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 42.57,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 277.78,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 285.71,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.37,
            "range": "± 11.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 69.93,
            "range": "± 14.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.46,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 185.19,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 281.75,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 166.67,
            "range": "± 10.6%",
            "unit": "ops/s"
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
        "date": 1791945679781,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 232.56,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 75.19,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 666.67,
            "range": "± 11.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 588.24,
            "range": "± 10.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 72.2,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 606.62,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 555.56,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 22.1,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 126.58,
            "range": "± 14.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 60.61,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 370.37,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 476.19,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 277.78,
            "range": "± 7.8%",
            "unit": "ops/s"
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
        "date": 1791946275759,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 136.99,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 42.64,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 350.99,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 40.82,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 333.33,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 327.96,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.48,
            "range": "± 11.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.74,
            "range": "± 14.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 35.91,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 212.77,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 285.71,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 172.41,
            "range": "± 10.4%",
            "unit": "ops/s"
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
        "date": 1791947337419,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 200,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 63.9,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 500,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 476.19,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 73.53,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 454.55,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 434.78,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 22.19,
            "range": "± 12.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 114.29,
            "range": "± 12.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 54.65,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 303.03,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 243.9,
            "range": "± 9.5%",
            "unit": "ops/s"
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
          "id": "5b1c7b8bd385f87e2d5e91a72dfa9b4d3eb4fd53",
          "message": "fix: Managers without middleware, React Native focus refetch, fetchIfStale docs (#4378)\n\n* fix(core): Managers without middleware pass actions through\n\napplyManager called manager.middleware() unconditionally, though Manager\ntypes middleware as optional, so a Manager with only init/cleanup threw.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* fix(react): Native focus refetch uses current expiry and args\n\nThe useFocusEffect in the native useSuspense/useFetch/useDLE had [] deps,\nso it compared against the first render's expiresAt and args, refetching\nfresh data on every refocus. Also refetch Invalid data, like the render path.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* docs(core): fetchIfStale returns cached data when fresh\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* chore: regenerate skill references\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* docs(blog): note Manager and native focus fixes\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* fix(core): Managers must define middleware\n\nReplace the pass-through with a clear development error naming the\nManager, and plan making middleware required in the type. Also cover\nuseDLE and useFetch in the native refocus test.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-14T07:46:17Z",
          "tree_id": "920022ca5ba447d99cf3648f295ad1c6be779013",
          "url": "https://github.com/reactive/data-client/commit/5b1c7b8bd385f87e2d5e91a72dfa9b4d3eb4fd53"
        },
        "date": 1791964336787,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 161.29,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 53.06,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 344.83,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.22,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.33,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 86.58,
            "range": "± 10.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 41.58,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 227.27,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 317.54,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 190.49,
            "range": "± 8.1%",
            "unit": "ops/s"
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
          "id": "31f3ddbc178ade2a7f59f7029a54c416df70e003",
          "message": "BREAKING: Manager.middleware is required; remove getMiddleware() (#4382)\n\n* BREAKING: Manager.middleware is required; remove getMiddleware()\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* docs(blog): link #4382\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* fix(website): Playground reports Managers without middleware\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n* test(website): give the swap fixture a middleware\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018H8V1uRUssFCPyAjSupYgi\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-14T13:58:32Z",
          "tree_id": "8b136073b3b2663c05e94df6a357ffd43aef7fa1",
          "url": "https://github.com/reactive/data-client/commit/31f3ddbc178ade2a7f59f7029a54c416df70e003"
        },
        "date": 1791986559507,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 170.95,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 51.02,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 54.06,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 344.83,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.38,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 95.24,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 45.35,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 224.75,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 333.33,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 9.7%",
            "unit": "ops/s"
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
          "id": "140fab3b579d3afdb6790824b69744a45333d265",
          "message": "pkg: Update playwright monorepo to v1.64.0 (#4383)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T19:44:24Z",
          "tree_id": "e33e6caa88e39aa7b0a45dfff979c981cd72422e",
          "url": "https://github.com/reactive/data-client/commit/140fab3b579d3afdb6790824b69744a45333d265"
        },
        "date": 1792007474842,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 165.3,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 53.48,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 408.33,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 454.55,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 55.56,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 357.14,
            "range": "± 10.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 363.76,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.62,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 90.5,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 43.57,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 263.16,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 322.58,
            "range": "± 9.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 204.08,
            "range": "± 6.3%",
            "unit": "ops/s"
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
        "date": 1792244232484,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 151.52,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 52.91,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 339.08,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 384.62,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.22,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 281.75,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.8,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 85.11,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 41.5,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 227.27,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 363.76,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 183.5,
            "range": "± 6.7%",
            "unit": "ops/s"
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
        "date": 1792264886703,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 157.49,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 49.38,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 357.14,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.63,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 318.18,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.07,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 76.05,
            "range": "± 10.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 41.84,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 274.02,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 298.57,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 185.19,
            "range": "± 6.8%",
            "unit": "ops/s"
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
          "id": "a32740d14de86b7006ccc497484dd52c0bc54c23",
          "message": "feat(core): Log recent actions on __DC_ACTIONS__ and give same-named stores unique keys (#4393)\n\n* feat(core): Log recent actions on __DC_ACTIONS__ and give same-named stores unique keys\n\nDevToolsManager now records each store's recent actions in development,\nfrom startup and with or without the Redux DevTools extension, on\nglobalThis.__DC_ACTIONS__ (keyed like __DC_CONTROLLERS__). A store whose\ndevtools name is taken registers as 'name (2)' instead of replacing the\nfirst. The debugging skill uses the built-in log and falls back to\nwrapping dispatch on older versions.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Keep replacing same-named stores when server rendering\n\nPer-request SSR stores (e.g. Vue's DataClientPlugin with default managers)\nnever run cleanup, so suffixing their keys would keep every request's\nstore alive in development. Unique keys now apply only on a page.\n\nAlso covers the third-collision key and the cleanup guard in tests.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Detect server rendering with typeof window, keeping unique keys on React Native\n\nReact Native has no document but does define window, so the document\ncheck made same-named React Native stores replace each other.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* test(core): Cover unique keys where window exists without document\n\nPins the React Native case, and words the docs and comment as the\ncondition the code checks.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* feat(core): Keep __DC_ACTIONS__ small: summarize old actions, cap polling keys\n\nOnly the newest 20 actions keep args and response; older ones keep type,\nkey, endpoint, meta and error responses. While an endpoint polls, the log\nkeeps only its last maxPollingActions (default 4) actions.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Type the polling scan without narrowing the log\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Trim a key's older actions when it starts polling\n\nAlso say the polling cap is per key (endpoint and args), and rename the\nsubscriber count map.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* test(core): Polling cap holds across unsubscribe and resubscribe\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Track polling for skipped subscribes; keep a held registry key on re-init\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Forget polling keys on cleanup\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* fix(core): Fresh action log for a reused manager; treat pollFrequency 0 as polling\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* docs(skills): Lead devtools debugging with a symptom table, drop unused sections\n\nSkill evals (with and without the skill on three bugs) showed agents never\nused the polling pattern, checklist or network-correlation sections, and\nasked for a symptom-to-first-check hint.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* docs(skills): Cover reverting changes, stored-only errors and invalidation loops in devtools debugging\n\nHarder evals (refetch loop, wrapped mutation response, stale list cache) on\nSonnet and Haiku showed: normalization errors live only in meta, so the\nerrors snippet missed them; agents sliced the trimmed log by index; and one\nrun never opened the reference.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* refactor(core): Keep the DevToolsManager action log out of production builds\n\nMove trackPolling and logAction into the development-only prototype block and\ncreate their state in a development-only constructor branch, so production\nbundles drop them (DevToolsManager's minified gzip size goes from +381 B over\nmaster to +35 B). Share one polling test setup.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* chore: Regenerate website editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* refactor(core): Keep DevToolsManager log helpers private to the middleware\n\ntrackPolling and logAction are only called from the middleware, so they\nbecome local functions there instead of protected prototype members,\ndropping them from the published types. Comments in init() now sit by\nthe statements they explain.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n* docs(skills): Tighten the devtools-debugging Where to Start table\n\nSplit the request-rate row so a request that never fires points at\nmeta.expiresAt and a missing rdc/subscribe, point meta errors at the\nsnippet that reads them, and cover a created item missing from a list.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01U7fXTuhewgyp2SGAqY6LgJ\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-17T19:26:30Z",
          "tree_id": "327487de7a0f13e3fc96fccdbdbcf7fc02206e93",
          "url": "https://github.com/reactive/data-client/commit/a32740d14de86b7006ccc497484dd52c0bc54c23"
        },
        "date": 1792265533861,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 149.25,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 41.76,
            "range": "± 12.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 392.31,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 54.95,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 317.54,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.08,
            "range": "± 10.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 91.33,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 38.99,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 256.41,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 317.54,
            "range": "± 10.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 192.31,
            "range": "± 9.4%",
            "unit": "ops/s"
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
        "date": 1792329684984,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 163.98,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 52.08,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 370.37,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.91,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 384.62,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 384.62,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.62,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 92.59,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 42.02,
            "range": "± 5.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 312.5,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 190.49,
            "range": "± 7.6%",
            "unit": "ops/s"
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
          "id": "dc61f24185a12d1e13323d397a0514ec925bdb3c",
          "message": "docs: Note Vue's mounted useSuspense keeps data after invalidate (#4411)\n\n* docs: Note Vue's mounted useSuspense keeps data after invalidate\n\nVue can't re-suspend a mounted component, so useSuspense keeps returning\nits current data while an invalidated endpoint refetches. Add that\ncarve-out to the invalidate/invalidateAll JSDoc, the useSuspense\nbehavior table, and Controller's ExpiryStatus.Invalid notes.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Tj5PXbDEpJbnwML9CXTHFb\n\n* chore: Regenerate website editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Tj5PXbDEpJbnwML9CXTHFb\n\n* docs: Tighten Vue invalidate carve-outs\n\nFold the Vue caveat into the invalidate JSDoc's first sentence and point\nthe footnotes at expiry-policy instead of restating the reason.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Tj5PXbDEpJbnwML9CXTHFb\n\n* docs: Show how to re-suspend a Vue component after invalidate\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Tj5PXbDEpJbnwML9CXTHFb\n\n* docs: Name the Vue remount key for its purpose\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Tj5PXbDEpJbnwML9CXTHFb\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-19T16:43:31Z",
          "tree_id": "46ba51e4983ed13c9f32c68e736ee4c6f9b083a2",
          "url": "https://github.com/reactive/data-client/commit/dc61f24185a12d1e13323d397a0514ec925bdb3c"
        },
        "date": 1792428450690,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 194.19,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 76.92,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 555.56,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 666.67,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 74.36,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 513.16,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 555.56,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.86,
            "range": "± 10.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 111.12,
            "range": "± 17.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 59.53,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 339.08,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 540.94,
            "range": "± 12.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 270.27,
            "range": "± 6.1%",
            "unit": "ops/s"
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
          "id": "c3b8c54bc3062cf082e67c215310cb98b3a03078",
          "message": "fix(core): Resolve mock fixture types without @data-client/endpoint (#4420)\n\n* fix(core): Resolve mock fixture types without @data-client/endpoint\n\ncore/mock fixture types imported EndpointInterface and ResolveType from\n@data-client/endpoint, which core doesn't depend on; import them from\ncore itself. Also raise @data-client/test's @data-client/react peer floor\nto ^0.15.3, the first release whose /mock subpath loads under CommonJS.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01DWrXQsPLEpjGyPxXxv8Yhc\n\n* fix(core): Import mock fixture types from normalizr, like the rest of core\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01DWrXQsPLEpjGyPxXxv8Yhc\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-19T17:49:54Z",
          "tree_id": "e4558db663a1ebc41a0f5b50015e7ba49db54c89",
          "url": "https://github.com/reactive/data-client/commit/c3b8c54bc3062cf082e67c215310cb98b3a03078"
        },
        "date": 1792432531070,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 224.75,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 76.64,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 400,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 555.56,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 79.05,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 416.67,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 444.66,
            "range": "± 12.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 23.5,
            "range": "± 11.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 112.36,
            "range": "± 8.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 58.65,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 333.33,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 243.9,
            "range": "± 6.7%",
            "unit": "ops/s"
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
          "id": "ebf3c6893ed49efd7e1f90b3b7997f8a923ed4b6",
          "message": "fix(core): Keep extended endpoint schema when polling (#4437)\n\n* fix(core): Keep extended endpoint members when polling\n\nPollingSubscription built its poll endpoint with Object.assign, which\nonly copies own properties. Endpoints made with .extend() keep schema\nand methods on the prototype, so polls stored responses un-normalized.\nInherit from the endpoint instead.\n\nFixes REACT-4\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01XXCKK3t5oPaCQYGuW5FkBY\n\n* docs(blog): Note polling extended endpoint fix\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01XXCKK3t5oPaCQYGuW5FkBY\n\n* test: Cover polled useLive list of an extended endpoint\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01XXCKK3t5oPaCQYGuW5FkBY\n\n* refactor: Inherit poll endpoint name instead of copying it\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01XXCKK3t5oPaCQYGuW5FkBY\n\n* chore: Clarify poll endpoint name inheritance\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01XXCKK3t5oPaCQYGuW5FkBY\n\n* test: Always clean up the poll subscription\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01XXCKK3t5oPaCQYGuW5FkBY\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-20T23:17:45Z",
          "tree_id": "c90aa5ac2f6774cb7b0d385e6be2fea27d65ae4a",
          "url": "https://github.com/reactive/data-client/commit/ebf3c6893ed49efd7e1f90b3b7997f8a923ed4b6"
        },
        "date": 1792538619640,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 175.44,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 62.11,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 400,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 476.19,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 61.92,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 392.31,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 425.72,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 16.26,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 98.05,
            "range": "± 10.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 51.68,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 266.71,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 400,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 222.22,
            "range": "± 9.1%",
            "unit": "ops/s"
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
          "id": "b091c5f21a14321393315193642242d8e97c1acd",
          "message": "enhance(core): Add globalThis.__DC__ to read a store's Controller and action log (#4435)\n\n* enhance(core): Add globalThis.__DC__ to read a store's Controller and action log in development\n\nSummarized actions keep args, so logged keys can be read back with getResponse.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* docs(core): Read only endpoint-backed actions in the __DC__ example\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* enhance(core): Keep only side-effect-free args in summarized actions\n\nMutation args hold request bodies, which the summaries exist to drop.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* docs(core): Find logged actions that kept their args\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* enhance(core): Document __DC__ as the one debug entry point\n\nAdds __DC__.stores and folds the action log changeset into one __DC__ changeset;\n__DC_ACTIONS__ is now undocumented storage.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* enhance(core)!: Keep the debug registry on __DC__ alone\n\n__DC__.registry replaces __DC_CONTROLLERS__ and __DC_ACTIONS__, so __DC__ is the\nonly debug global.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* fix(core): Keep deprecated __DC_CONTROLLERS__ synced with the debug registry\n\nThe registry values are { controller, actions }, so the shipped Map cannot be\nthat same instance. It is a live view that returns each Controller and follows\nregistry updates, and its global type is marked @deprecated.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* docs: Note that __DC_CONTROLLERS__ is deprecated, not removed\n\nThe patch notes, DevToolsManager docs, and the coding-agents draft point at\n__DC__ and keep the old Map as a development alias. Removing it is tracked\nfor the next breaking release.\n\nCo-authored-by: Nathaniel Tucker <me@ntucker.me>\n\n* enhance(core)!: Drop the __DC_CONTROLLERS__ alias; __DC__ is the only debug global\n\nReverts c07b0301 and fc684fb3. Only debugging agents read these dev-only\nglobals and they learn __DC__ from the skills, so the changeset is a\nbreaking minor with a migration guide entry instead of keeping a shim.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* docs(core): Skip mutations in the __DC__ response recipe\n\nThe newest action under '/todos' can be a PATCH or POST, whose response\nisn't the list; match only endpoints without side effects.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n* internal: Simplify __DC__ store lookup\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VvySSBgX1ZiMWZ31xzFRLa\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-10-21T01:58:01Z",
          "tree_id": "adf582e1084ada87a3d747c2898db66f1c691113",
          "url": "https://github.com/reactive/data-client/commit/b091c5f21a14321393315193642242d8e97c1acd"
        },
        "date": 1792548218038,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 238.1,
            "range": "± 10.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 79.37,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 625,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 690.48,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 69.5,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 526.32,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 588.24,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 143.89,
            "range": "± 11.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 65.36,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 400,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 588.24,
            "range": "± 9.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 322.58,
            "range": "± 8.0%",
            "unit": "ops/s"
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
          "id": "3e45bac4bc06e9bfd3a38cc1b2118e5eee126a2e",
          "message": "fix(react): Only warn about DataProvider SSR when a fetch starts (#4449)\n\nDataProvider warned on every server render, even for pages that only\nload data after mount, such as Expo Router's static web output. Warn\nonce, from a dev-only middleware, the first time a fetch is dispatched\nduring SSR, since only that data is lost.\n\n\nClaude-Session: https://claude.ai/code/session_01WBaTij4gPJo7ymy384kK4E\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-23T17:18:57Z",
          "tree_id": "3c21b6023de50c13f7cc0bfc9324bd4e75af0442",
          "url": "https://github.com/reactive/data-client/commit/3e45bac4bc06e9bfd3a38cc1b2118e5eee126a2e"
        },
        "date": 1792776179939,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 148.16,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 49.39,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 298.57,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 350.99,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.2,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 303.31,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.86,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 74.07,
            "range": "± 11.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 39.14,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 227.27,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 370.37,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 165.3,
            "range": "± 6.1%",
            "unit": "ops/s"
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
          "id": "2c260a97b2d5b482de9de4b960d52b5c7f579777",
          "message": "fix(react): Don't warn \"Uncaught suspense\" for discarded SSR fallbacks (#4450)\n\nReact 19's streaming server renderer also renders the fallback of a\nboundary with over 500 bytes of content so it can outline it, then\nthrows it away. BackupLoading warned from useMemo during render, so\nSSR logged \"Uncaught suspense\" when nothing suspended. Warn from an\neffect instead, as the native version already does.\n\n\nClaude-Session: https://claude.ai/code/session_01WBaTij4gPJo7ymy384kK4E\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-23T18:25:48Z",
          "tree_id": "675b1dae1e3dbc3feadebedf002a80ca71da8bbc",
          "url": "https://github.com/reactive/data-client/commit/2c260a97b2d5b482de9de4b960d52b5c7f579777"
        },
        "date": 1792780326253,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 153.85,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 47.3,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 384.62,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 392.31,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.5,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 327.96,
            "range": "± 12.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 307.77,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.7,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 82.99,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 36.76,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 243.9,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 303.03,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 185.19,
            "range": "± 7.2%",
            "unit": "ops/s"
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
        "date": 1792814402152,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 222.22,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 73.27,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 666.67,
            "range": "± 6.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 625,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 64.78,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 444.66,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 555.56,
            "range": "± 7.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.64,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 125.79,
            "range": "± 11.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 60.61,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 384.62,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 555.56,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 307.77,
            "range": "± 6.0%",
            "unit": "ops/s"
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
          "id": "17458fb27503c6c93b2b8cc9bff72abe372bfbfa",
          "message": "fix(core): Type push/unshift with a list in ctrl.fetch() and ctrl.set() (#4421)\n\n* fix(core): Type ctrl.fetch() of push/unshift with a list body as a list\n\nCollection.push/unshift schemas are typed as the Collection adders they\nare at runtime, marking that a list body resolves a list. Controller.fetch\ngets two overloads for those endpoints (single and list body), which\nother endpoints skip by arity so their errors are unchanged.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* docs: Format changeset\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* docs(blog): Note list result type for push\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(endpoint): Export CollectionArrayAdder so inferred resource types can be emitted\n\nDeclaration emit of an inferred resource() type needs to name the push/unshift\nschema (TS2883 otherwise). Also share the Array Collection guard between push\nand unshift, and cover ctrl.set with unshift and a plain Collection's push.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(endpoint): Keep casts between Collection types comparable on TS < 6\n\nThe adder's _denormalizeNullable() typed as DenormalizeNullable<S['schema']>\nmade TypeScript 4.x-5.x reject casts like Collection<[T]> -> Collection<T[]>\n(github-app's Base.ts, esmodule-types CI). Inferring the schema keeps them\ncomparable with the same result type.\n\nAlso covers Values Collections having no push/unshift.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(endpoint): Type polymorphic Collection adders by the Collection's items\n\npush/unshift on a polymorphic Collection (schema.Array of an entity map)\ndenormalized to the map's shape; they now resolve the Collection's own item\ntype (e.g. Todo | Group), for one item or a list. Also keeps a non-adder's\nown result when ctrl.fetch() gets a union with an adder.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(endpoint): Keep adder's nullable result as before; share fetch result type\n\nRestores the adder's _denormalizeNullable() to DenormalizeNullable of the\nitem, which keeps nested fields nullable (as on master) and Collection casts\ncomparable on TS 4-5. Also covers polymorphic unshift and Denormalize, and\nnotes polymorphic results in the changeset.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(endpoint): Type a polymorphic adder's nullable result as one of its entities\n\nDenormalizeNullable of a polymorphic Collection's push/unshift gave the\nentity map's shape; it now gives one of its entities or undefined, like\nschema.Array. Single-entity adders keep DenormalizeNullable of the entity.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* feat(endpoint): Type ctrl.set() of Collection push/unshift with a list\n\nCollection.push and unshift take one row or a list of rows in ctrl.set(),\nread from the same _denormalizeList schema marker ctrl.fetch() uses.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* chore: Release normalizr with the ctrl.set list typing\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* test(rest): Type-test ctrl.set() of Collection unshift with a list\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(core): Reject updater functions in ctrl.set() of Collection push/unshift\n\nAn adder has no previous value, so setReducer returned early and the\nupdater never ran. Also keeps ControllerFetch out of the package exports.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(core): Keep a schema-less endpoint's result when fetched in a union with an adder\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* fix(endpoint): Don't throw when Collection.push/unshift writes without args\n\nThe default collection filter read args[0][key], so ctrl.set(collection.push, row)\nthrew once a filtered list was in the store, and the write was dropped.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* docs(changeset): Scope the argless push fix to the default filter\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* refactor: Simplify adder args typing and its tests\n\nSplit list/single args only for adder endpoints, drop unshift type\ntests that repeat push's, and build the argless push test's state\nwith normalize().\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* docs(blog): Add before/after for pushing a list of items\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* refactor: Name AdderArgs's list-body flag\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* chore: Regenerate playground editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n* docs(core): Note why fetch's list signatures are a TypeScript workaround\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_012mADYcnnaj6N19k7H6nHte\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-27T02:31:13Z",
          "tree_id": "819f80e7a5b6c948a4f4f4106dcea04365efa221",
          "url": "https://github.com/reactive/data-client/commit/17458fb27503c6c93b2b8cc9bff72abe372bfbfa"
        },
        "date": 1793068611822,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 250,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 81.63,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 555.56,
            "range": "± 11.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 690.48,
            "range": "± 12.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 71.69,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 526.32,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 500,
            "range": "± 13.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 22.08,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 109.89,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 68.03,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 400,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 555.56,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 259.78,
            "range": "± 7.9%",
            "unit": "ops/s"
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
        "date": 1793123141037,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 175.44,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 59.35,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 370.37,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 50.27,
            "range": "± 11.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 322.58,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.07,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 90.09,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 47.62,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 256.41,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 363.76,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 208.33,
            "range": "± 6.7%",
            "unit": "ops/s"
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
        "date": 1793131307704,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 156.29,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 50,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 327.96,
            "range": "± 7.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 281.75,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.49,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 281.75,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 298.57,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.25,
            "range": "± 11.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 72.46,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 41.07,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 5.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 317.54,
            "range": "± 9.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 172.41,
            "range": "± 7.2%",
            "unit": "ops/s"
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
          "id": "7b5e2bb5ef9e79df6c5c2c586ff5cee242c8481e",
          "message": "docs: Show useCancelling as an inbox you skim on a slow connection (#4516)\n\n* docs: Show useCancelling as an inbox you skim on a slow connection\n\nThe abort guide and the useCancelling() page showed a todo pager with\n« » buttons. Its only cue was the Store, and clicking fast could leave\nit loading forever.\n\nThe demo is now an inbox. The autorun clicks down five messages. Each\nmessage is a 150 KB download over a 100 KB/s link that open downloads\nshare. Without cancelling (new first demo on the abort guide), the one\nit stops on opens about 5 s after the last click. With useCancelling(),\nit opens in about 1.5 s. The Store lists each skipped download as\ncancelled.\n\n- useCancelling(): a suspended render's retry rebuilt its memo and\n  aborted the request it was waiting on, so with slow requests the\n  component could stay suspended forever. The controller is now kept per\n  params key in a ref. Regression test included.\n- Fixtures: a fetch's AbortSignal rejects the fixture delay with an\n  AbortError. fetchResponse() interceptors can be async and read\n  init.signal.\n- Store inspector: aborted responses read \"cancelled\" instead of a red\n  error.\n- Design system: `.split` (list beside what it opens when there's room)\n  and button rows with an `aria-current` wash.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: One useCancelling demo per page, without autoplay; simplify cleanups\n\nDrops the abort guide's duplicate \"without\" demo and the autorun.\nCleanups: fixture-abort tests reuse ArticleResource and createFetch;\nslowLink removes its abort listener once a download finishes; the\nbutton-row hover and focus ring join the existing rules; Fixtures.md\nkeeps its original wrapping.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Count fetches in flight in the useCancelling demo; open message on a tinted pane\n\nPlaygrounds take `inFlight`: a header badge counting requests in\nflight, one per endpoint key from its fetch until its response or abort.\nSkimming the inbox keeps it at 1 with useCancelling(); without it, every\nskipped message piles on. The open message sits on a tinted pane, apart\nfrom the list.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Regenerate skill references for async fetchResponse\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-28T23:33:52Z",
          "tree_id": "5792a6a78af1736b2cb903e6c52b04ce387dacf8",
          "url": "https://github.com/reactive/data-client/commit/7b5e2bb5ef9e79df6c5c2c586ff5cee242c8481e"
        },
        "date": 1793230848052,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 150.38,
            "range": "± 9.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 46.73,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 307.77,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 322.58,
            "range": "± 6.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 49.54,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 277.99,
            "range": "± 7.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 281.75,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 9.02,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.12,
            "range": "± 9.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 34.72,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 217.39,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 274.02,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 181.82,
            "range": "± 6.8%",
            "unit": "ops/s"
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
          "id": "90462bc43fce5ec31a574860a3a6cea0d212580f",
          "message": "fix: Mocked fetches reject when already aborted; useCancelling demo polish (#4518)\n\n* docs: Show useCancelling as an inbox you skim on a slow connection\n\nThe abort guide and the useCancelling() page showed a todo pager with\n« » buttons. Its only cue was the Store, and clicking fast could leave\nit loading forever.\n\nThe demo is now an inbox. The autorun clicks down five messages. Each\nmessage is a 150 KB download over a 100 KB/s link that open downloads\nshare. Without cancelling (new first demo on the abort guide), the one\nit stops on opens about 5 s after the last click. With useCancelling(),\nit opens in about 1.5 s. The Store lists each skipped download as\ncancelled.\n\n- useCancelling(): a suspended render's retry rebuilt its memo and\n  aborted the request it was waiting on, so with slow requests the\n  component could stay suspended forever. The controller is now kept per\n  params key in a ref. Regression test included.\n- Fixtures: a fetch's AbortSignal rejects the fixture delay with an\n  AbortError. fetchResponse() interceptors can be async and read\n  init.signal.\n- Store inspector: aborted responses read \"cancelled\" instead of a red\n  error.\n- Design system: `.split` (list beside what it opens when there's room)\n  and button rows with an `aria-current` wash.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: One useCancelling demo per page, without autoplay; simplify cleanups\n\nDrops the abort guide's duplicate \"without\" demo and the autorun.\nCleanups: fixture-abort tests reuse ArticleResource and createFetch;\nslowLink removes its abort listener once a download finishes; the\nbutton-row hover and focus ring join the existing rules; Fixtures.md\nkeeps its original wrapping.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Count fetches in flight in the useCancelling demo; open message on a tinted pane\n\nPlaygrounds take `inFlight`: a header badge counting requests in\nflight, one per endpoint key from its fetch until its response or abort.\nSkimming the inbox keeps it at 1 with useCancelling(); without it, every\nskipped message piles on. The open message sits on a tinted pane, apart\nfrom the list.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Regenerate skill references for async fetchResponse\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* fix: Mocked fetches reject when already aborted; in-flight badge repaints on mount and reset\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Line the open message up with the inbox rows; count in-flight fetches per store\n\nThe reading pane bleeds as far as the rows' highlights, the badges stay on\none line, and a Reset's new store keeps its own in-flight count instead of\nthe old store's cleanup clearing it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Line the stacked message's text up with the inbox avatars; test the in-flight badge\n\nMocked fetches also reject when aborted during an async fetchResponse that\nignores the signal.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Changeset covers aborts during an async fetchResponse\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Side by side, the open message sits as far from the inbox as from the edge\n\nBelow the wrap point the pane is forced onto its own line, so the stacked\ninset and the layout switch at the same width.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Read the sheet inset through a design-system token\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Simplify the in-flight badge's reveal\n\nKeep whether a fetch has happened as one flag instead of reading it back\nfrom the badge's hidden attribute, make the Manager's required cleanup an\nexplicit no-op, and say why the fixture checks for an abort up front.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Stacked, the open message's text sits an even inset from every edge\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: When to use useCancelling() vs useDebounce()\n\nCompares when each starts a fetch, what it sends and what it adds to the\nwait, shows them combined for a search, and fixes useDebounce()'s React\nreturn type (a [value, isPending] tuple).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Stacked, the open message docks under the inbox\n\nA tinted band across the sheet's whole width and down to its foot, in\nplace of a card floating inside it; side by side keeps the card.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Cut useCancelling() vs useDebounce() to the rule\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Regenerate skill references for useDebounce()\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n* docs: Title the section Cancel vs Debounce\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9gQVAeRRVdEHvTjRW\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-29T01:03:40Z",
          "tree_id": "5e611388f226db6cec41d97c57b60ad4b3b7aa0f",
          "url": "https://github.com/reactive/data-client/commit/90462bc43fce5ec31a574860a3a6cea0d212580f"
        },
        "date": 1793236051142,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 166.67,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 53.05,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 344.83,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 408.33,
            "range": "± 9.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 52.26,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 285.71,
            "range": "± 8.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 317.54,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.53,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 81.97,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 41.32,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 256.41,
            "range": "± 0.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 333.33,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 196.08,
            "range": "± 7.7%",
            "unit": "ops/s"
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
        "date": 1793251827310,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 250,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 79.37,
            "range": "± 6.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 714.29,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 571.9,
            "range": "± 12.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 74.91,
            "range": "± 10.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 588.24,
            "range": "± 11.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 606.62,
            "range": "± 11.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 24.6,
            "range": "± 12.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 123.48,
            "range": "± 12.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 66.89,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 400,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 588.24,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 294.12,
            "range": "± 7.1%",
            "unit": "ops/s"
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
        "date": 1793564987512,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 155.12,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 51.02,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 357.14,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 400,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 53.62,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 312.5,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 333.33,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 11.01,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 78.43,
            "range": "± 10.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 41.93,
            "range": "± 5.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 238.1,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 357.14,
            "range": "± 11.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 192.31,
            "range": "± 6.7%",
            "unit": "ops/s"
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
          "id": "6c0d662843b5eb1a6d4dd719e7038e2637b6ec83",
          "message": "fix(endpoint): Apply Collection updates to a newer stored list (#4566)\n\n* fix: Collection updates apply to a newer stored list\n\nAn older push/unshift added at the wrong end and duplicated items the\nnewer list had; an older remove/move emptied the list (REACT-20).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Regenerate skill references for Collection docs\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* test: Cover Union refs and older list responses in Collection reorder\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* enhance: Simplify Collection reorder merges\n\nisShallowEqual no longer matches two id-less members, so addWithStore\nreuses removeMerge.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* fix(rest): Append an older getPage response to a newer stored list\n\nA page whose request started before a list refetch put its items at the\nstart of the list, because Collection's mergeWithStore swapped the merge.\npaginatedMerge already skips ids the stored list has, so a page now\nalways merges into the stored list.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs: Describe getPage's merge with a refetched list\n\n- RestEndpoint getPage docs say a page adds to the end of the current\n  list and skips items it has, even after a refetch.\n- Release blog draft lists the Collection and getPage race fix.\n- paginatedMergeWithStore's comment names the swap it prevents.\n- rest declares @data-client/normalizr, which its new test imports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs(endpoint): Say why Values adders keep the Collection merge swap\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* enhance: Simplify Collection reorder tests and pagination merge\n\n- Tests start from the newer list directly, and the skip test covers\n  each refetch timing as its own case.\n- paginatedMergeWithStore calls this.merge, like removeWithStore.\n- removeMerge names its params by role, since addWithStore calls it\n  with the incoming list first.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* enhance: Check string refs with includes() in Collection dedupes\n\naddWithStore and CreateDropper ask whether a list has a ref. For a\nstring ref that is a plain ===, so the native includes() replaces a\nclosure per stored item: the dedupe step runs about 2x faster on a\n100-item list. removeMerge keeps its loop, which measured faster for\nremoving one ref from a long list.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* internal: Name Collection ref helpers for what they compare\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* internal: Build Collection removers like adders\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n* docs(blog): Group Collection update changes in one section\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_015gC38VCqJFH8PMKWL49Le5\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-02T01:08:26Z",
          "tree_id": "ac96fee5fd09d22a4427bdc8cb296c61650217de",
          "url": "https://github.com/reactive/data-client/commit/6c0d662843b5eb1a6d4dd719e7038e2637b6ec83"
        },
        "date": 1793582118884,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 162.61,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 49.08,
            "range": "± 7.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 454.55,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 384.62,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 54.2,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 294.12,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 322.58,
            "range": "± 6.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 10.56,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 77.52,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 42.02,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 263.16,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 339.08,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 208.33,
            "range": "± 8.1%",
            "unit": "ops/s"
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
          "id": "7365cd715de8d4e7aec8a478454be529b58b3dee",
          "message": "fix(normalizr): Track INVALID and null nested entities as memo dependencies (#4460)\n\n* fix(normalizr): Track INVALID and null nested entities as memo dependencies\n\nunvisitEntity returned early for a nested entity whose stored value was\nINVALID or null, without recording it as a dependency. A cached parent\nkept returning its old result after that entity became valid again.\nBoth now go through cache.getEntity like a missing entity does, keyed by\ndepKey(), which gives each non-object value a stable object stand-in.\n\nDocuments the memo invariants in packages/normalizr/AGENTS.md, with the\ntwo accepted limitations, and adds a scoped agent rule pointing at them.\nAdds a ReactDOM test that counts memo misses under concurrent rendering.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* docs(blog): Note the INVALID/null memo dependency fix\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* refactor(normalizr): Record non-object nested entities in one branch\n\nunvisitEntity handled missing, null and INVALID nested entities in three\nnear-identical branches. One branch now records all three, and\nWeakDependencyMap maps its root key through depKey(), so callers pass the\nraw value. Tests reuse the shared Article and makeGetTodo fixtures.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* refactor(normalizr): Keep depKey with WeakDependencyMap; tidy memo tests\n\n- depKey lives in WeakDependencyMap, its only user\n- unvisitEntity handles all non-object entities in one block\n- WeakDependencyMap tests null and INVALID dependencies directly\n- concurrent-memo test helpers: updateKey, versionsOf(state)\n- AGENTS.md: invariant 1 without implementation names; MAX_ENTITY_DEPTH\n- memo-invariants rule also applies to normalizr schemas\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* test(normalizr): Cover blank nested ids in unvisitEntity\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* fix(normalizr): Key function dependencies by themselves in depKey\n\nEntity classes are functions, and buildQueryKey records them as the\nfirst dependency. depKey gave them a stand-in in a module-level Map,\nwhich kept every queried schema alive. Functions are valid WeakMap keys.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* refactor(normalizr): Drop UNDEF; one blank-id check in unvisitEntity\n\n- depKey's stand-in Map already covers undefined, so UNDEF.ts goes\n- unvisitEntity: no value closure; isBlankPk shared by both branches\n- tests: rows hold the store table; one settle() for held requests\n- memo-invariants rule just points at AGENTS.md\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* bench: Measure nested missing, null and INVALID entities\n\nEvery 4th nested BuildTypeDescription in the project list is missing from\nthe store, null, or INVALID, cold and withCache. Each is now a memo\ndependency of the project that nests it. Export INVALID from the bundle.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* perf(normalizr): Fixed depKey stand-ins for undefined, null and INVALID\n\ndepKey runs on every memo dependency. Looking up undefined, null and\nINVALID in a Map made cached reads of lists with missing, null or INVALID\nchildren up to 33% slower than master; fixed objects need no lookup.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* perf(normalizr): Record non-object children as plain dependencies\n\nA missing, null or INVALID child only needs its dependency recorded; its\nvalue is not worth caching. Skip the entity cache (closure, cache entry,\narrays) and push the dependency directly.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* chore: Format dependOn\n\n* refactor(normalizr): Simplify non-object memo dependencies\n\nReuse the lookup path as the dependency path, skip depKey for root keys\n(always objects), inline a single-use helper, and drop test tracing.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* docs(react): Match the Read comment in the memo tests\n\n* perf(normalizr): Keep the non-object value helper out of unvisitEntity\n\nInlining it put the rarely taken INVALID branch in the hot function: V8\ndeopted on it during warm-up, and cached reads ran 1-7% slower.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* chore: Regenerate website editor types\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* chore: Update only the editor types this PR changes\n\nThe previous regeneration used a local TypeScript that drops declarations.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-11-03T04:19:24Z",
          "tree_id": "6affd02ddc86eb9e84dbc785be385a023aea4bff",
          "url": "https://github.com/reactive/data-client/commit/7365cd715de8d4e7aec8a478454be529b58b3dee"
        },
        "date": 1793679939814,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 215.08,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 74.63,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 434.78,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 434.78,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 66.45,
            "range": "± 8.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 400,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 392.31,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 19.43,
            "range": "± 9.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 98.05,
            "range": "± 10.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 60.24,
            "range": "± 5.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 333.33,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 513.16,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 238.1,
            "range": "± 6.9%",
            "unit": "ops/s"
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
          "id": "49049befb0bb20f7752e22dba50f486ea8c24eb9",
          "message": "internal(bench): Add a streaming ticker scenario to the React benchmark (#4580)\n\n* internal(bench): Add ticker streaming scenario\n\nThe store holds 500 tickers next to the 1,000-issue list (100 rendered),\nand a strip renders 20 tickers. update-ticker-stream sends 50 messages\nthrough a MessageChannel, one task each. Each message applies 10 ticker\nupdates with one ctrl.set([TickerEntity], batch). The timer runs from the\nfirst message until the sentinel price shows. Batches are built before\nthe timer starts.\n\nticker-stream-issue-row-renders counts IssueRow renders during the\nstream (expected 0) through a new issueRowRenders ref-stability metric.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Read each ticker strip row by symbol\n\nEach of the 20 strip rows now reads its ticker with\nuseQuery(TickerEntity, { symbol }) instead of slicing the 500-ticker\nlist. A message that touches no rendered ticker no longer re-renders\nthe strip. The validate test now asserts 0 IssueRow renders during the\nstream unless REACT_COMPILER=false.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Time each ticker message from send to settle\n\nupdate-ticker-stream now times each message on its own. A window starts\nright before ctrl.set([TickerEntity], batch) and ends when its promise\nresolves, in DataStore's effect after commit. The next message is posted\nthrough a MessageChannel only after that, so React renders once per\nmessage and the gaps between messages are not timed. Batches are still\nbuilt before the first message. update-duration is the sum of the 50\nwindows.\n\nmeasureMessageStream also records the worst and p95 window. Locally, the\nrunner reports them as update-ticker-stream-worst-message and\n-p95-message, in ops/s like the other timings. They stay out of CI: the\nworst window is about 1 ms and performance.now() steps by 0.1 ms, so they\nvary about 6%, more than the 3% target.\n\nEach message now updates 2 rendered tickers, rotating through the strip,\nand 8 others. The sentinel is gone: validate checks that every rendered\nticker shows its last update. A new listViewRenders count shows that the\nlist renders once per message while IssueRow renders stay at 0.\n\nFor this scenario, (react commit) is the sum of all commits in the\niteration (sumReactCommits). Other scenarios keep the last commit.\nmeasureDispatchOverhead is removed, as the hops are no longer timed.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* test(react): Require committed renders to keep result identity\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): End each ticker message window at its DOM commit\n\nReact schedules passive effects in a later task; timing until the ctrl.set()\npromise resolved measured that scheduling more than the update.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Aggregate ticker message spans in the runner\n\nThe harness now records only one `stream-message` measure per message.\nThe scenario declares how the runner combines them: the duration is\ntheir sum, and the worst and p95 extras use max and p95. The p95 is\nthe one in `bench/stats.ts`. The extras are marked `ci: false`, and\nthe report loop drops them in CI.\n\n- Remove `sumReactCommits`, `sumMeasureDurations` and the commit-count\n  check. The Profiler gives no callback for store-driven commits, so\n  they never produced a value.\n- Move `measureMessageStream` into `useBenchState`. It and\n  `measureUpdate` share one window: start right before the action, end\n  at the first DOM mutation.\n- Move the render counters to `renderCounts.ts`, and name the runner's\n  count scenarios for what they gate.\n- Share one config between the two ticker scenarios, and send 200\n  messages per iteration.\n- Generate the ticker fixture on first use.\n- Validate no longer requires one ListView render per message, so a\n  per-entity subscription does not fail it.\n- concurrent-memo: record committed reads of ProjectView too.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Place each ticker validate comment by its check\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Keep extras on both runner paths; fix timer TDZ\n\nrunIteration now returns a ScenarioResult. Both loops keep that object\nwhole, so a new field cannot be lost by one path. runScenario takes the\nmedian of each series, extras included, through medianResult. Before,\nit dropped extras, so a non-convergent scenario with extraMeasures\npublished none.\n\ntimeToMutation disconnects its observer and rethrows when fn() throws.\nmeasureUpdate keeps start and cancel in lets that are declared before\nits timer, and clears the timer when timeToMutation throws, so the\ntimer cannot complete a later iteration on the same page.\nmeasureMessageStream no longer refers to its timer before declaring it.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Time only library work in React bench windows (#4583)\n\n* internal(bench): Time only library work in React bench windows\n\n- Hold mutation replies in the worker until a data-client update window\n  ends, so a reply that wins the race is not processed inside it\n  (optimisticMutations on useBenchState; other libraries wait for replies).\n- list-detail-switch: sum each step from its state change to the commit\n  that shows the next view, instead of wall time across 20 steps.\n- Serve list replies from per-issue JSON cached in the worker; validate\n  checks them against a fresh serialization after each kind of mutation.\n- Read the end time before the isReady predicate and the mount check.\n- Wait for completion inside one page evaluate instead of polling with\n  waitForSelector during the window.\n- Serve dist with COOP/COEP so performance.now() resolves to 5 us; the\n  runner fails if the page is not cross-origin isolated.\n- Add gcBeforeEachIteration for scenarios.\n- Remove the opsPerRound outer loop, which no scenario reached.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Stop forcing GC between iterations; warm up longer\n\nA forced GC every 8 iterations made the next few iterations up to 3x\nslower (update-user-10000: about 13 ms instead of 5 ms), and short windows\nkept getting faster for about 30 iterations after the 8-iteration warmup.\nGC is now forced only before each scenario, and warmup is 40 (small) and\n25 (large) iterations. Most CI scenarios now reach their margin target.\n\nCo-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Simplify the React bench harness and runner\n\n- One timedWindow helper (30 s timeout + timeToMutation) backs\n  measureMount, measureUpdate and measureNavStep.\n- runAction now also runs pre-mounts and the memory cycle, clears and\n  reads the harness flags in the same evaluate, and awaits both the\n  completion signal and the action promise. No waitForSelector polling\n  is left in the runner.\n- Worker: withLatestUser replaces three copies of the author merge; the\n  reply hold folds into respond.\n- Runner: isMountLike and forceGC helpers; drop the redundant\n  deterministic-name set and stale comments.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 (1M context) <noreply@anthropic.com>\n\n* internal(bench): Simplify the ticker PR; drop docs table reflow\n\n- README and AGENTS: keep only wording changes; revert the formatter\n  reflow of unrelated tables.\n- Runner: one pushEntry helper for every report row; drop a duplicate\n  clear of performance entries after the pre-mount.\n- Harness: one stop() in measureMessageStream; end is undefined until set.\n- Validate: count nav-step measures with collectMeasures; drop a guard\n  that the test's onlyLibs already covers.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-11-05T04:44:30Z",
          "tree_id": "1d21db76de368684f71ba0067ebb2bef04917bbd",
          "url": "https://github.com/reactive/data-client/commit/49049befb0bb20f7752e22dba50f486ea8c24eb9"
        },
        "date": 1793854260333,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 311.05,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 84.98,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 867.68,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 696.86,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 74.38,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 529.1,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 583.09,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 17.01,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 148.04,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 101.57,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.94,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 376.37,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 617.28,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 396.83,
            "range": "± 2.1%",
            "unit": "ops/s"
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
          "id": "5b184aa085a7ea0e54f82400475c52392935ca8a",
          "message": "internal(bench): Wait for every multi-view; refresh README results (#4584)\n\ninitMultiView signaled completion when the first row appeared, which\ncan be the detail or a pinned row. With network simulation on, the list\nand most pinned cards were still loading, so the first update raced\ntheir initial fetches: TanStack Query timed out and data-client's\nmulti-view number swung between runs. The old waitForSelector polling\nhid this by adding a delay. Lists now carry data-issue-list, and the\nsetup waits for the list, the detail and all 10 pinned cards.\n\nREADME: new four-library results (network simulation on) on master\nafter #4580, and the relative table derived from them.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T15:05:12Z",
          "tree_id": "27541f766ed7320d95dc4dbc4099210c282065dc",
          "url": "https://github.com/reactive/data-client/commit/5b184aa085a7ea0e54f82400475c52392935ca8a"
        },
        "date": 1793891543495,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 267.74,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 73.48,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 619.2,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 597.91,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 66.88,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 404.45,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 468.41,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.25,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 103.52,
            "range": "± 0.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 81.47,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.24,
            "range": "± 1.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 298.51,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 483.09,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 284.09,
            "range": "± 1.9%",
            "unit": "ops/s"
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
          "id": "3b75fc9c47d26714afc58d8851a1d07aeab542a6",
          "message": "fix(rest): Accept a union body type in RestEndpoint calls (#4591)\n\n* fix(rest): Accept a union body type in RestEndpoint calls\n\nA distributive Body extends {} split a union body into one signature per\nmember, which no value of the whole union could call. BodyBranch checks\nthe body as a whole and still splits off nullish members. push/unshift\nkeep separate item and list signatures so Controller.fetch() still\nresolves a list body as a list.\n\nAdds a 'bodies' typeperf scenario and type tests.\n\nFixes REACT-6\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* refactor(rest): Build only the taken body signatures\n\nBodyKind returns a tag so RestFetch and RestType instantiate only the\nsignatures they use, and AdderFetch skips the split when the body has no\nlist member. Lowers instantiations in every typeperf scenario.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* fix(core): Find list bodies by body position in Controller.fetch()\n\nController.fetch() detected list bodies only on endpoints whose call\nsignatures were split by body, which the union body fix stopped doing.\nIt now narrows each signature's body to its list or item members, so\nhand-built adder endpoints and resource().create resolve a list body as\na list, and AdderFetch is no longer needed. Bodies unioned with void\nstay optional.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* docs(blog): Say list bodies on adder endpoints resolve an array\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* docs(blog): Scope the list result type to push and unshift schemas\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* refactor: Name body helpers for what they hold, refresh stale type docs\n\nDefinedBody (was NonNullBody) also drops void. AdderArgs and KeepUnion\ndocs no longer describe endpoints as split by body. unionBody tests use\ntop-level it() like the sibling type tests.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* refactor(core): Share the body tuple builder in Controller.fetch() types\n\nBodyTuple builds (body) and (params, body) the same way, and the item\noverload's comment now says it also takes calls with no body.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* chore(typeperf): Re-record budget\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* docs(blog): Show the cast a union body no longer needs\n\nAlso say which adder endpoints the item overload of Controller.fetch() covers.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n* docs(blog): Say the union body error was the old behavior\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZDumXWFk8r3j2BZnt5\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-05T19:21:07Z",
          "tree_id": "17eb6c57b659d1dea94facc3784d99d20b2f1b92",
          "url": "https://github.com/reactive/data-client/commit/3b75fc9c47d26714afc58d8851a1d07aeab542a6"
        },
        "date": 1793906837437,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 290.07,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 76.22,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 763.36,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 607.93,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 68.59,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 512.82,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 649.35,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.17,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 114.73,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 87.24,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.47,
            "range": "± 1.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 347.83,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 483.09,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 298.73,
            "range": "± 2.1%",
            "unit": "ops/s"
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
        "date": 1793998785314,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 367.65,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 100.83,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 696.86,
            "range": "± 0.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 689.66,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 88.28,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 574.72,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 568.18,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 21.42,
            "range": "± 12.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 141.5,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 115.07,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 19.02,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 359.71,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 556.34,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 343.64,
            "range": "± 1.8%",
            "unit": "ops/s"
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
          "id": "433dcfbe620e4fc4b5257e3b11f520d68fd7e915",
          "message": "feat!: Give each store its own Managers (managers is a function) (#4601)\n\n* feat: managers accepts a factory, so each store gets its own Managers\n\nDataProvider, the Vue plugin, the SSR store and the redux helpers call it once per store.\nA Manager instance that moves to a second store after the first started now logs a\ndevelopment warning. init() gets the store's current state. DevToolsManager shares one\nextension connection per name and listens only while started. The redux test provider\nbuilds its store in a ref, so StrictMode no longer hangs it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: managers is a function; document Manager lifetimes\n\nThe Manager page gains a Lifetimes section (config, store, active), and every\nexample passes managers as a module-level function. Arrays are marked deprecated.\nAdds the changeset, the 0.19 blog entry, skills and website types.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* refactor: one createManagers rule; DevToolsManager connects in init()\n\ncreateManagers takes only the managers option, so every caller uses it. The\nshared-instance warning tracks the store each Manager started with. The Next.js\nprovider checks a managers function for DevToolsManager once per page.\nDevToolsManager connects to the extension when started, keyed by its __DC__ key,\nso a discarded instance never connects and concurrent stores keep their own entry.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: link #4601 in the 0.19 blog\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* chore: eval for the managers function; plan array removal\n\nAdds a data-client-manager eval tied to the managers-function changeset whose\nassertions fail on a managers array, updates clock-manager's expected output, and\nlists dropping Manager[] in plans/next-breaking-release.md.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* test: mark dev-only manager bookkeeping branches for coverage\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix: each DevToolsManager keeps its own extension connection\n\nSharing a connection by key let a hidden store send actions into the store\nthat took its key, and a resumed store that moved to a new key skipped init().\nEach instance now connects once, lazily in init(), and keeps that connection.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix: warn when stores started together share Managers; docs follow-ups\n\nThe shared-instance warning lives in one module and also runs when a Manager\nstarts, so two stores that bind one array in the same render now warn. Docs and\nskills lead with the managers function (React/Vue skills, Vue testing guide,\nredux guide, NetworkManager, core README for custom providers, including\ncreateManagers()).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix: list the custom Manager first in the shared-instance warning\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* pkg(test)!: Require @data-client/react 0.19\n\nmakeRenderDataHook() passes managers to its Provider as a function, so\nthe array fallback for older @data-client/react and the pre-0.16\nNetworkManager bookkeeping are gone.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs(skills): Regenerate makeRenderDataHook reference\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Drop the per-render claim for makeRenderDataHook managers\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* feat!: managers only takes a function\n\nArrays are no longer accepted by DataProvider, DataClientPlugin,\nprepareStore(), createPersistedStore() or mountDataClient(), so\ncreateManagers() and the shared-instance warning are gone.\ninitManager() drops its ignored third argument.\n\nThe new v0.19 codemod converts managers arrays and initManager() calls.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* refactor: Simplify after review of the function-only managers change\n\n- v0.19 codemod: skip JSX attribute names when counting a variable's\n  uses, and test createPersistedStore() and a variable another prop reads\n- Drop the console.warn spy left from the removed shared-array warning\n- mountDataClient(): call the managers function or use the defaults\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* chore(typeperf): Pass getDefaultManagers to prepareStore in the redux scenario\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* docs: Say the managers function creates each store's Managers\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix(codemods): Keep undefined and exported managers working in v0.19\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* fix(codemods): Wrap each branch of a conditional managers expression\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n* refactor(codemods): Simplify the v0.19 codemod\n\nSkip parsing files with no managers names, share isId/isProperty,\nexpand shorthand where a slot is replaced, and drop dead guards.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEPcamHWZzt7VZjvv4\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-07T00:20:09Z",
          "tree_id": "6abd2eb76e6045279dddcafbf3cb079bf04b4b11",
          "url": "https://github.com/reactive/data-client/commit/433dcfbe620e4fc4b5257e3b11f520d68fd7e915"
        },
        "date": 1794011202341,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 266.71,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 73.18,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 613.5,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 479.62,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 66.73,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 391.4,
            "range": "± 1.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 544.96,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.2,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 100.93,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 84.67,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.08,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 314.22,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 430.57,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 234.47,
            "range": "± 1.5%",
            "unit": "ops/s"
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
          "id": "378f26dcdfa90b49a512c3c9b8f2e0f0df5155d8",
          "message": "fix: useLoading() clears error on the next call (#4614)\n\n* fix(react): useLoading() clears error on the next call\n\nOnce the wrapped function rejected, error stayed set even after a later\ncall succeeded. Clear it at the start of each call, matching Vue.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* docs(blog): Note useLoading() error reset\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: Regenerate playground editor types\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* fix: useLoading() follows the latest call when calls overlap\n\nAn earlier call that settled after a later one could set error after the\nlater call succeeded, or clear loading while it was still pending.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: Split useLoading overlap changeset, clarify names and tests\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: One changeset for the useLoading overlap fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: Link both frameworks' useLoading docs in changeset\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: Format useLoading() in changeset title\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: Decide useLoading state writes in one place\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* fix(react): Keep a useLoading error that lands while hidden in <Activity>\n\nRestores the separate error and loading guards: gating the error on\nmount dropped a rejection that settled while <Activity> was hidden, and\nset loading before error (a React 17 frame with neither).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* fix(react): Clear useLoading loading after a call settles in hidden <Activity>\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* fix(react): Drop useLoading mount gate so hidden <Activity> shows the result on first reveal\n\nThe deferred catch-up rendered a stale loading frame after reveal.\nReact 18+ ignores updates to unmounted components; React 16/17 only log\na dev warning.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n* internal: Note the React 16/17 unmount warning trade-off in useLoading\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZCP4nVB4NHKMroQTW6\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-07T14:36:41Z",
          "tree_id": "8181a0fbe8229dc92b00e6ef9c7ef11b4cfbee76",
          "url": "https://github.com/reactive/data-client/commit/378f26dcdfa90b49a512c3c9b8f2e0f0df5155d8"
        },
        "date": 1794062667395,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 323.13,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 83.89,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 792.16,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 764.82,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 74.82,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 668.9,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 598.8,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 14.79,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 153.73,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 96.62,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.53,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 444.94,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 599.7,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 433.84,
            "range": "± 2.0%",
            "unit": "ops/s"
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
          "id": "52985a22cbc0179d9d9124652a1f2a47727e84b5",
          "message": "fix: Endpoint fixtures resolve controller.fetch() (#4625)\n\n* fix: Endpoint fixtures resolve controller.fetch()\n\nMockController extended the endpoint with the fixture's fetch, and\nEndpoint.extend() names the result after that function. The response\nwas stored under 'fetch [...]' instead of the endpoint's key, so\nNetworkManager never settled the fetch promise.\n\nFixes REACT-28 (https://linear.app/true-io/issue/REACT-28)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC14Ti3JmKRjXqkimz\n\n* docs: Blog entry for Endpoint fixture fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC14Ti3JmKRjXqkimz\n\n* internal: Type-safe resolverFixtures test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC14Ti3JmKRjXqkimz\n\n* internal: Address post-push review\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZC14Ti3JmKRjXqkimz\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-07T14:47:14Z",
          "tree_id": "61bb6a36fdd48caebcdcd5723e01659347801676",
          "url": "https://github.com/reactive/data-client/commit/52985a22cbc0179d9d9124652a1f2a47727e84b5"
        },
        "date": 1794063284703,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 266.67,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 73.34,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 652.61,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 869.83,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 67.68,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 620.16,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 526.32,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.03,
            "range": "± 7.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 121.29,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 79.08,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.23,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 331.98,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 493.22,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 284.5,
            "range": "± 1.8%",
            "unit": "ops/s"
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
        "date": 1794069928553,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 277.39,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 72.57,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 662.26,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 659.02,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 65.19,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 383.88,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 584.8,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.44,
            "range": "± 11.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 99.75,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 83.09,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 11.46,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 331.13,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 459.77,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 290.71,
            "range": "± 2.3%",
            "unit": "ops/s"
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
        "date": 1794070075441,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 491.51,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 123.08,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 1403.53,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 1388.96,
            "range": "± 8.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 106.21,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 647.25,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 925.95,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 31,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 205.76,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 131.36,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 20.02,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 657.89,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 1028.28,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 643.09,
            "range": "± 2.0%",
            "unit": "ops/s"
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
          "id": "1e5fd6ac8a2e5bcab402b8aee7a9b24804cee05f",
          "message": "fix(normalizr): Keep React Native memo WeakMaps one level deep (#4594)\n\n* fix(normalizr): Keep React Native memo WeakMaps one level deep\n\nReact Native gets WeakDependencyMap.native.ts, based on #4459: one\nWeakMap entry per first dependency, with a short list of entries.\nHermes marks nested WeakMaps one level per GC pass, so the old chain\ncaused long GC pauses with large results. Web keeps WeakDependencyMap.ts.\n\nBuild dist/normalizr.native.js with COMPILE_TARGET=native, and point the\nreact-native condition (first, before import and require) and the\nreact-native field at it, so Metro and the React Native Jest preset\nload it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(normalizr): Run the one-level memo tests against the React Native build\n\nPort the WeakDependencyMap tests from #4459 to __tests__/WeakDependencyMap.native.ts,\nwhich the ReactNative Jest project runs and which resolves the .native file.\nList dist/normalizr.native.js in sideEffects.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(normalizr): Keep six memo entries per result on React Native\n\nSix is the smallest cap where every scripted concurrent-memo scenario but\none has no committed miss, and committed-read misses in random runs drop\nfrom 0.027% (four) to 0.007%. Document when a native read can miss, and\nadd a changeset.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Note the memory cost of the React Native memo cap\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* internal(normalizr): Load the ESM native/ build for import in React Native\n\nFollow #4595: react-native is { import: native/index.js (Babel ESM),\nrequire: dist/normalizr.native.js (CommonJS for React Native Jest and\n@data-client/core) }. INVALID lives in one CommonJS file,\ndist/symbol.native.js, that both native builds load, so an app that\nimports @data-client/normalizr while core requires it still has one\nINVALID.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Describe the React Native native/ build and shared INVALID\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(normalizr): Keep the newest and committed memo entries on React Native\n\nEach React Native memo node now keeps its newest entry plus up to two\npinned entries: the one a committed render last read, and the one a\ncommitted render of a store with no optimistic updates last read. It no\nlonger keeps six entries by recency.\n\nMemoCache.native.ts and globalCache.native.ts are the web files plus the\ntracking for MemoCache.commit(). DataStore.native.tsx calls commit()\nfrom an effect, so only committed renders pin entries. Web files do not\nchange.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Describe the committed-entry React Native memo\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(normalizr): Keep nested values and query keys of committed React Native results\n\nA commit now pins every value a committed result was computed from, not\nonly the result's own entry: each memo entry lists the entries it read,\nand keep() walks them once per commit. A detail read of a list row, or\nany nested object, gets the object the committed result holds.\n\nQuery keys that committed reads used are pinned the same way, so a\ncommitted query keeps its input. A store that never commits remembers at\nmost 256 results, so MemoCache without commit() does not keep results\nalive without bound. A pinned entry that was evicted before its commit\ngoes back.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Add nested misses to the React Native memo numbers\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* refactor(normalizr): Share the native memo eviction rule\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* refactor(normalizr): Simplify the React Native memo\n\nSkip re-pinning when a commit repeats the committed store, share an empty\nchildren list for leaf entities, create a root node in one place, and drop\nper-call arrays on commit and query-key reads.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(normalizr): Keep every read of a React Native store until it commits\n\nReads were capped at 256 per uncommitted store, so a screen with more hooks\ncould drop some before its commit. The buffer is weakly keyed by the store\nentities, so it is freed with them.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* perf(normalizr): Build a new native memo root with its entry in place\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(normalizr): Keep at most 256 reads per uncommitted React Native store\n\nA long-lived store that never commits, read with many new inputs, kept\nevery result alive (381 MB after 4,000 passes of the suite's\nwithEntityCacheOnly case). The size is now checked once per track() call.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Rewrite agent notes around data flow and invariants\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: Add PR diagram for the React Native memo (temporary)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: Remove the temporary PR diagram\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* perf(normalizr): Track a React Native query key and its result in one call\n\nquery() collects the query key pair and the result pairs in one records\narray and calls track() once. buildQueryKey empties its reused array with\npop(), so V8 keeps its backing store.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* refactor(normalizr): Simplify the React Native memo bookkeeping\n\nWeakDependencyMap.set() now gives childless entries the shared empty\narray, so callers pass children as-is. The native file reuses the web\nfile's KeyFn, GetDependency and Dep types. The two GC tests share one\nhelper.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* perf(normalizr): Skip re-pinning entries a React Native commit already pinned\n\npin() returns early when the entry is already its node's committed (and,\nfor a settled store, settled) entry: set() keeps a node's entries to the\nnewest and the pins, so nothing is left to add or evict. keep() reuses\none walk stack.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(normalizr): Trim duplicated React Native memo tests\n\nDrop a frequency-era eviction test that commit pins made redundant, merge\nthe settled and unsettled late-read tests, and share the custom-memo\nController in the provider tests. Remove commented-out code carried into\nMemoCache.native.ts and correct two AGENTS.md lines.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* internal(normalizr): Build the React Native INVALID as an entry of one rollup build\n\nFollow #4626: like react's native context, symbol is an entry beside\nnormalizr in one build with nodeOutput, so rollup has normalizr require\nit instead of the external and paths workaround. Web output is\nbyte-identical; the native output differs only in a variable name.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Label agent notes by web and React Native build\n\nA routing table says which sections apply to the file being changed,\nand every section is marked Both, Web or React Native. Adds the web\nmemo's own rules and which Jest project covers which memo.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(normalizr): Fix agent notes after an adversarial review\n\nRoute by changed file to sections and Jest projects (schemas in endpoint\nincluded), group the shared sections first, and state when to port a\nchange between the web and native twins. Remove the unrunnable native\nconcurrent-memo check, the wrong brotli note and the benchmark threshold\nthat conflicted with the benchmarking rule. Correct the native API list,\nthe MAX_PENDING unit, the MAX_FORKS drop and the two-builds identity note,\nand add how argsKey fns behave on native.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T03:41:18Z",
          "tree_id": "f34130fea75a78c72c8eee39555c76023e90b186",
          "url": "https://github.com/reactive/data-client/commit/1e5fd6ac8a2e5bcab402b8aee7a9b24804cee05f"
        },
        "date": 1794109689445,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 356.51,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 92.79,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 689.66,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 727.27,
            "range": "± 1.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 86.62,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 572.25,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 809.72,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 21,
            "range": "± 8.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 133.8,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 102.41,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.23,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 442.97,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 593.47,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 362.65,
            "range": "± 2.0%",
            "unit": "ops/s"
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
        "date": 1794114220252,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 348.77,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 90.5,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 863.93,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 596.13,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 84.25,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 541.32,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 625,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.83,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 136.05,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 105.04,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 15.53,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 412.37,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 617.28,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 320.77,
            "range": "± 1.9%",
            "unit": "ops/s"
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
        "date": 1794114391914,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 356.51,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 89.49,
            "range": "± 4.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 814.75,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 753.32,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 84.09,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 533.33,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 503.18,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.34,
            "range": "± 9.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 126.02,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 103.33,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 15.28,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 377.36,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 534.76,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 367.65,
            "range": "± 2.1%",
            "unit": "ops/s"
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
        "date": 1794114866195,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 329.49,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 85.43,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 862.07,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 943.59,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 76.63,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 666.67,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 781.25,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 15.45,
            "range": "± 6.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 157.48,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 99.93,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.8,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 407.75,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 711.74,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 392.16,
            "range": "± 2.2%",
            "unit": "ops/s"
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
          "id": "f6307ea9d551e149639aa0f38f1c79d60d8264c6",
          "message": "docs(skills): Put DataProvider at the root, above Suspense boundaries (#4609)\n\n* docs(skills): Fix setup gaps found migrating bulletproof-react\n\nP2: run the axios codemod from npm (`npx @data-client/codemods`).\nP3: keep Suspense boundaries inside DataProvider (docs, setup skill,\ndev warning, regression test).\nP7: document { data, meta } envelopes with getPage and push (pagination\nguide, REST skills, integration test).\nAdds reusable evals for each problem and stops bundling evals/ into\nskill references.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* docs(skills): Move codemod command changes to their own PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* docs(skills): Say DataProvider goes at the root instead of repeating the Suspense rule\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* docs(skills): Move envelope pagination (P7) to its own PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* docs: Drop the DataProvider note from the boundaries section\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* docs(skills): Drop the DataProvider placement note from the react skill index\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* docs(skills): Let the P3 eval accept an ErrorBoundary around DataProvider\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-08T05:45:10Z",
          "tree_id": "9d20dc68e972b20676388f4ba911a7ad5c11f75b",
          "url": "https://github.com/reactive/data-client/commit/f6307ea9d551e149639aa0f38f1c79d60d8264c6"
        },
        "date": 1794117056602,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 305.59,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 92.02,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 913.24,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 739.37,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 84.66,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 364.96,
            "range": "± 0.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 611.63,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 21.05,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 131.76,
            "range": "± 1.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 103.25,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 15.9,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 427.35,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 595.24,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 381.68,
            "range": "± 3.1%",
            "unit": "ops/s"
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
          "id": "3ae266bf35a5a44fec04d951fc8503e0cb578dda",
          "message": "fix(react): Don't crash Expo native builds that lack React Navigation (#4640)\n\n* fix(react): Don't crash Expo native builds that lack React Navigation\n\nuseFocusEffect.native imported @react-navigation/native when the module\nloaded. Expo's native asyncRequire throws synchronously for a module the app\ndoes not have, so @data-client/react failed to load in Expo Router release\nbuilds. Defer the import so the error becomes a rejection the catch handles.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9ziZLXvEhvQd1y4Yx\n\n* fix(react): keep the React Navigation import optional for Metro\n\nMetro only bundles an unresolved import() as optional when it sits in a try\nblock. Inside Promise.then() it fails the build.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5Z9ziZLXvEhvQd1y4Yx\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-08T17:47:28Z",
          "tree_id": "abcd5d5875b2deaf9087a22907d35c9c9c80e5e5",
          "url": "https://github.com/reactive/data-client/commit/3ae266bf35a5a44fec04d951fc8503e0cb578dda"
        },
        "date": 1794160246103,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 388.35,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 110.68,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 819.67,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 766.33,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 104.33,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 609.85,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 568.19,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 27.95,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 141.4,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 125.83,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 19.94,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 414.94,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 655.77,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 388.35,
            "range": "± 1.6%",
            "unit": "ops/s"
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
          "id": "719ab07a164f224ae9bf73d926f808b7bdbd9430",
          "message": "enhance: useQuery() accepts null to skip, like the other hooks (#4661)\n\n* enhance: useQuery() accepts null to skip, like the other hooks\n\nRuntime already returned undefined for [null] args (buildQueryKey), but the\ntypes rejected it, so conditional queries needed a component split.\nWiden useQuery (React, Vue), Controller.get/getQueryMeta and Snapshot\nget/getQueryMeta (incl. SnapshotInterface) to accept [null].\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGqxbwgoGymgJdmNw\n\n* internal: Regenerate playground editor types\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGqxbwgoGymgJdmNw\n\n* docs: Add useQuery null skip to the v0.19 release notes\n\nAlso list rest and graphql in the changeset, since both expose SnapshotInterface.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGqxbwgoGymgJdmNw\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-08T23:25:24Z",
          "tree_id": "22f4e0a34bd92068d8733cc57342106a979cd9f4",
          "url": "https://github.com/reactive/data-client/commit/719ab07a164f224ae9bf73d926f808b7bdbd9430"
        },
        "date": 1794180514439,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 389.86,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 110.62,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 823.06,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 653.59,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 100.05,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 662.25,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 719.42,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 28.77,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 152.03,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 123.61,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 17.75,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 421.05,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 561.8,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 377.74,
            "range": "± 1.6%",
            "unit": "ops/s"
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
          "id": "7232cb088df49b4325fe284e7aef73a11e822940",
          "message": "fix: Redux ExternalDataProvider renders updates dispatched while it mounts (#4663)\n\n* fix: Redux ExternalDataProvider renders updates dispatched while it mounts\n\nExternalDataProvider subscribed to the store in its own Effect, which runs\nafter its children's mount Effects. A dispatch from one of those (like an\noptimistic controller.fetch()) never rendered until the next store change.\nRe-read the store right after subscribing, and memoize the selected state by\nslice so the extra read (and unrelated reducer changes) don't re-render.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEAHQCq7RhJdVR8hta\n\n* docs: Note Redux provider mount-dispatch fix in v0.19 blog\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEAHQCq7RhJdVR8hta\n\n* fix: Address review: reduce before caching, test name, changeset wording\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEAHQCq7RhJdVR8hta\n\n* internal: Simplify regression tests\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEAHQCq7RhJdVR8hta\n\n* internal: Reuse shared Todo fixture in ExternalDataProvider test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEAHQCq7RhJdVR8hta\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-09T17:14:16Z",
          "tree_id": "de8e6d0a46a2b4beff5dcc3a134205dbc3e54562",
          "url": "https://github.com/reactive/data-client/commit/7232cb088df49b4325fe284e7aef73a11e822940"
        },
        "date": 1794244910128,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 281.69,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 70.62,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 665.56,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 773.72,
            "range": "± 5.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 69.25,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 593.48,
            "range": "± 6.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 459.77,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 14.62,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 105.47,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 87.68,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.38,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 333.61,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 484.26,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 258.07,
            "range": "± 2.0%",
            "unit": "ops/s"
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
          "id": "43d4048ab4b240554dc1f6d246a8a53a37866751",
          "message": "fix(core): Unawaited fetch() of reads never rejects unhandled (#4670)\n\n* fix(core): Unawaited fetch() of reads never rejects unhandled\n\nController.fetch() pre-handles the Promise it returns for endpoints without\nsideEffect. Their error is stored for the components that render it, so a\ncall nobody awaits no longer rejects unhandled (crashing Node SSR loaders,\nor warning in React Native when a focus refetch fails). await and .catch()\nstill get the error. Mutations still reject unhandled.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* docs(blog): Link #4670\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* internal: Regenerate website editor types\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* internal: Share the rejecting test Controller; restore spy in finally\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* internal: Share the native refocus test harness\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* internal: Pass the refocus test's endpoint name explicitly; name fetchIfStale's guarantee\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* internal: Drop useDLE's now-redundant catch, like useSuspense\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* docs: getPage snippet shows its loading and error state with useLoading()\n\nNo component reads getPage's key, so an unawaited failure would go unseen now that\nreads never reject unhandled.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* docs: Migration notes, setup and Managers guidance for unawaited reads\n\n- v0.19 blog migration section: delete no-op catches on reads, optionally add an error reporting Manager\n- v0.19 migration skill: delete no-op catches on reads; useLoading() for reads nothing renders\n- setup skill: add an error reporting Manager when the app reports to a tracker\n- Managers docs: which failed fetches reach global handlers, and how to add the reporting Manager\n- TanStack Query guide: QueryCache/MutationCache onError maps to the reporting Manager\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* docs(skills): Shorten the fetch() row\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* docs: Tighten the error-reporting notes in Controller and Managers docs\n\nAlso drops the core README's now-dead catch on a read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n* docs(skills): Audit fixes for the unawaited-read guidance\n\n- framework row uses the same wording as the fetchIfStale row, so awaited reads don't read as never rejecting\n- setup: Error Reporting is its own section, and adds the Manager only when the data layer reported errors itself\n  (matches the migration skill's don't-add-unasked rule)\n- migration skill and blog: which endpoints are reads (sideEffect, RestEndpoint's default), and keep catches after .then()\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEKJ8Qg3ppKbULfYxa\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-10T20:01:41Z",
          "tree_id": "7ccf4e769c15bbb3d3859fbc85fdc86fe111de6a",
          "url": "https://github.com/reactive/data-client/commit/43d4048ab4b240554dc1f6d246a8a53a37866751"
        },
        "date": 1794341303470,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 422.83,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 117.51,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 950.12,
            "range": "± 6.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 1049.93,
            "range": "± 9.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 108.4,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 926.01,
            "range": "± 7.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 668.9,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 28.61,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 139.08,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 133.42,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 19.01,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 450.96,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 764.96,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 564.99,
            "range": "± 4.6%",
            "unit": "ops/s"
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
          "id": "c679e1704ae9b0fcfeeb222d4f480de9d3c0a25f",
          "message": "docs: Show how to call fetchIfStale in route loaders for each kind of router (#4671)\n\n* docs: Show how to call fetchIfStale in route loaders for each kind of router\n\nRouters that change the route in a transition without waiting (like\n@anansi/router) call fetchIfStale() without await; routers that wait for\nloaders return cached data that can render and fetch only on a miss.\nFix async resolveData examples whose awaited fetches rejected unhandled.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Import IssueResource in the waiting-router loader example\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Address review of route loader docs\n\nUse documented getResponse(), note invalidIfStale waits, keep the\nperformance pass example consistent with its rule.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Await the first view's fetches in anansi resolveData with allSettled\n\n@anansi/core's prefetchSpout awaits resolveData during SSR, so dropping the\nawait would ship the boundary fallback in the first HTML. Await the main\ndata inside Promise.allSettled() (no unhandled rejection on the client,\nwhere the router ignores the Promise) and start secondary data unawaited.\nAlso trim duplicated prose from the simplify pass.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Use .catch() for a single awaited first-view fetch\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Defer github-app loader .catch() until the 0.19 release\n\ngithub-app installs published 0.18.2, where a fresh fetchIfStale() returns\ndata synchronously, so .catch() throws. Queue the edit in\nplans/after-release.md per examples/AGENTS.md.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Lead route loaders section with the useSuspense() wait rule\n\nState once that navigation waits only when cached data can't render, move\nthe AsyncBoundary exception into the transition row, and note in the\nwaiting-router example that stale data is still Valid.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Lead route loaders with the popular routers that navigate in transitions\n\nReact Router 7 and TanStack Router commit navigations in startTransition, so\na loader that doesn't await fetchIfStale() lets useSuspense() wait inside the\ntransition, like @anansi/router and the Next.js App Router. The cache-first\nreturn is now only for loaders whose data the page renders, or routers\nwithout transitions. Keep the @anansi/router SSR example as a note.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs(performance-pass): Show the loader change in DiffEditor\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* docs: Align loader guidance with transition routers across pages\n\nPerformance pass loaders no longer await the main item on transition routers,\nrender-as-you-fetch awaits only for server rendering, Route loaders lists\ninvalidated data and @anansi/router's back/forward caveat, and the example\nreturns null for React Router 6. Performance skill eval 1 follows.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n* fix(normalizr): ExpiryStatus works with isolatedModules\n\nIts typings declared an ambient const enum, so ExpiryStatus.Valid failed with\nTS2748 under isolatedModules (Vite, Next.js). Make it a regular enum, matching\nthe object the packages already export at runtime. The doc-example checker now\nsets isolatedModules, which catches the Route loaders examples on the old\ntypings.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBGswWtbMtjQrqnunW\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-11T04:29:10Z",
          "tree_id": "462e01c93e1df13e2ecded056aae8181542b43b5",
          "url": "https://github.com/reactive/data-client/commit/c679e1704ae9b0fcfeeb222d4f480de9d3c0a25f"
        },
        "date": 1794371574654,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 261.27,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 74.13,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 666.67,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 757.58,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 69.16,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 619.2,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 665.57,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.29,
            "range": "± 8.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 115.94,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 86.47,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 11.48,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 321.8,
            "range": "± 5.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 532.63,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 312.01,
            "range": "± 2.0%",
            "unit": "ops/s"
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
          "id": "80d319803b602e11d85cdf2342a36e2b89adc993",
          "message": "fix(core): Keep fetches, sets and resets in one millisecond in order (#4677)\n\n* fix(core): Keep fetches, sets and resets in one millisecond in order\n\nA create and a list fetch started in the same millisecond had equal\nfetchedAt. When the list response already had the new item, the create's\nresponse counted as newer and added it again, so the list showed it twice.\n\nfetchedAt for fetches and sets, and the reset date, now come from a clock\nthat is later than earlier calls in the same millisecond. The create's\nresponse then counts as older and skips items the list already has. This\nalso drops replies to fetches started just before a reset in the same\nmillisecond, and lets same-millisecond optimistic creates settle separately.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* docs(blog): Note same-millisecond create fix in v0.19 Collection updates\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* fix(core): Keep orderedNow() increasing past 1024 calls in one millisecond\n\nDetect a clock set back from the wall-clock millisecond, not from the\naccumulated steps, so a burst of calls keeps rising instead of wrapping.\nTrim the changeset to user-visible outcomes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* test(core): Share a settle() helper in orderedNow tests\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* chore(core): Clarify orderedNow names and changeset wording\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* perf(core): Keep orderedNow() state in a Float64Array\n\nModule-level let doubles allocate a heap number on every write, two per\ncall. A Float64Array stores them in place: ~20 ns less per call in Node 22,\n~10 ns in Chromium 153, and a third of the scavenges in a tight loop.\n+18 B brotli (UMD).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* fix(core): Address adversarial review of orderedNow()\n\n- One NaN from Date.now() no longer makes every later call NaN\n- createMeta passes its Date.now() in, so the default path reads the clock once\n- The burst test uses its own frozen time, so it passes in any test order\n- Changeset and blog: the fix applies when the list fetch starts after the\n  create; frozen-time note covers sets, resets and carry-over across tests;\n  custom Managers should pass meta.fetchedAt to resolve()\n- Snapshot and optimistic-updates docs: fetchedAt can be a fraction of a\n  millisecond after Date.now()\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n* chore(skills): Regenerate optimistic-updates references\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZAyHmChpNrJVPyCcTp\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-11T05:18:32Z",
          "tree_id": "ceafdb210e95533167f80d9c1025db2cb3c266ea",
          "url": "https://github.com/reactive/data-client/commit/80d319803b602e11d85cdf2342a36e2b89adc993"
        },
        "date": 1794374677378,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 311.77,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 88.97,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 679.12,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 547.2,
            "range": "± 1.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 81.6,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 430.11,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 621.33,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 18.05,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 114.88,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 98.35,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.45,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 340.14,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 572.25,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 297.18,
            "range": "± 1.7%",
            "unit": "ops/s"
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
        "date": 1794535184358,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 282.69,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 75.53,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 716.85,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 673.4,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 68.97,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 412.37,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 410.68,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.26,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 112.17,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 82.88,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 11.57,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 305.82,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 451.99,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 266.67,
            "range": "± 2.3%",
            "unit": "ops/s"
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
        "date": 1794536407047,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 346.62,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 97.61,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 702.99,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 634.92,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 88.71,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 562.62,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 598.8,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 19.62,
            "range": "± 7.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 119.58,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 107.01,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.26,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 371.75,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 617.28,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 322.32,
            "range": "± 2.1%",
            "unit": "ops/s"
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
        "date": 1794536607104,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 305.11,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 83.65,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 719.42,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 597.01,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 76.02,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 499.38,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 634.92,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 16.26,
            "range": "± 5.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 134.05,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 93.72,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.54,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 371.75,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 608.83,
            "range": "± 0.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 263.35,
            "range": "± 7.2%",
            "unit": "ops/s"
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
        "date": 1795037492698,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 367.65,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 113.7,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 1101.94,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 1342.28,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 102.3,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 731.26,
            "range": "± 0.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 1069.52,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 29.96,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 217.99,
            "range": "± 1.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 141.19,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.3,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 694.44,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 997.56,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 571.43,
            "range": "± 2.0%",
            "unit": "ops/s"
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
        "date": 1795083872370,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 270.97,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 73.07,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 660.07,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 583.09,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 66.86,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 505.05,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 490.2,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 8.82,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 128.53,
            "range": "± 1.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 84.85,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 10.72,
            "range": "± 1.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 331.68,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 547.2,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 320.51,
            "range": "± 2.0%",
            "unit": "ops/s"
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
          "id": "a218d2231e5c6a6d2d1b74762f43e42484e04c24",
          "message": "fix: useDLE() types data for schema-less endpoints with nullable args (#4709)\n\n* fix: useDLE() types data for schema-less endpoints with nullable args\n\nThe nullable-args overload typed data as undefined when the endpoint has\nno schema. Use ResolveType<E> | undefined, like useSuspense() and\nuseCache(). Applies to React (web and native) and Vue.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZEDW88C3UEjiAGULfv\n\n* internal: Make changeset example runnable, tighten tests, drop dead SuspenseReturn type\n\nSuspenseReturn and CondNull in react hooks/types.ts were unused and still\ncarried the old undefined typing for schema-less nullable args.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBtGvJe2W3ajt3TdxV\n\n* internal: Keep full-object check beside the typed title check in useDLE tests\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZBtGvJe2W3ajt3TdxV\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-20T01:45:06Z",
          "tree_id": "9d127f0cf7339ca3acbba5d36d59bd0c754d196d",
          "url": "https://github.com/reactive/data-client/commit/a218d2231e5c6a6d2d1b74762f43e42484e04c24"
        },
        "date": 1795139324107,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 379.51,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 97.09,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 968.53,
            "range": "± 1.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 754.72,
            "range": "± 0.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 93.15,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 576.37,
            "range": "± 0.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 649.35,
            "range": "± 0.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 21.11,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 143.37,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 112.52,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.89,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 442.48,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 590.85,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 396.04,
            "range": "± 2.5%",
            "unit": "ops/s"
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
        "date": 1795690406498,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 303.03,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 81.78,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 704.23,
            "range": "± 1.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 589.16,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 75.29,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 447.93,
            "range": "± 0.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 515.48,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 16.05,
            "range": "± 8.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 134.95,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 93.28,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 12.74,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 364.96,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 554.79,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 349.66,
            "range": "± 1.8%",
            "unit": "ops/s"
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
        "date": 1795690771334,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 291.12,
            "range": "± 4.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 78.71,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 749.06,
            "range": "± 0.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 779.73,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 69.47,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 443.95,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 516.8,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.94,
            "range": "± 7.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 96.38,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 85.46,
            "range": "± 4.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 11.82,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 285.34,
            "range": "± 8.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 666.67,
            "range": "± 1.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 310.56,
            "range": "± 2.7%",
            "unit": "ops/s"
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
          "id": "9b1a4a190a2cba1a82212a7ee6f996951704886e",
          "message": "internal: Publish new version (#4710)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-26T13:14:01Z",
          "tree_id": "fd7d5b52720fcdcb81216f61d45ad798236fc805",
          "url": "https://github.com/reactive/data-client/commit/9b1a4a190a2cba1a82212a7ee6f996951704886e"
        },
        "date": 1795699054920,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 373.85,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 97.92,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 980.39,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 1066.73,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 78.76,
            "range": "± 8.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 630.91,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 715.62,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 19.75,
            "range": "± 9.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 191.94,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 117.37,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 13.15,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 507.61,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 781.25,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 483.09,
            "range": "± 1.8%",
            "unit": "ops/s"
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
          "id": "20d93f038a7ed0b750157e9a164d4e7754f3fcec",
          "message": "fix: One owner for endpoint data types; getResponse() types schema-less data (#4718)\n\n* fix: getResponse() types data for schema-less endpoints\n\nController and Snapshot getResponse()/getResponseMeta() typed data as\nundefined when the endpoint has no schema. Use ResolveType<E> | undefined,\nlike useCache() and useDLE().\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Format getResponse changeset example\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* fix: Snapshot types in endpoint and normalizr match getResponse() data\n\nSnapshotInterface (what update functions receive) still typed schema-less\ndata as undefined. Explain the non-callable fallback and the union args in\nthe test.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Check both SnapshotInterface reads in getResponse test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* fix: One owner for endpoint data types (EndpointData, EndpointDataNullable)\n\nThe \"no schema -> ResolveType<E>\" rule was hand-written in ~32 places and\ndrifted twice (#4709, #4718). Export EndpointData, EndpointDataNullable and\nResultEntry from normalizr (mirrored in endpoint) and use them in core,\nreact and vue. An ESLint rule forbids new hand-written E['schema']\nconditionals in core/react/vue; the few kept for annotation compatibility\nare listed in plans/next-breaking-release.md. Type-test matrices pin every\nread API to the shared types.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Pin fetch and useFetch endpoint data types, clearer lint message\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Simplify endpoint data type tests and useFetch lint exemption\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Clean up endpoint data lint comments and test notes\n\nMove the overload rule's reason next to its selector, correct the\nmirror-parity test note (only EndpointDataNullable differs for entity\nschemas), and drop unused NI imports in edited hooks.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Simplify endpoint data type tests; note why fetch keeps SchemaResult\n\nPass maybe-null args directly in the react type test, drop the vue test's\nalias-against-itself asserts (react's owner block covers them), and note\nthat SchemaResult also covers plain functions with no schema member,\nwhich EndpointData does not.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* internal: Drop endpoint data lint rule; the shared types are enough\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n* docs: Show the getResponse() fix with an optimistic update example\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZB1tnwGuQL4pYksPv1\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-29T16:47:52-05:00",
          "tree_id": "56e6db9dd6744a3ac7270f05d9702bb8d270dbc3",
          "url": "https://github.com/reactive/data-client/commit/20d93f038a7ed0b750157e9a164d4e7754f3fcec"
        },
        "date": 1795989036170,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 314.47,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 98.43,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 751.88,
            "range": "± 0.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 763.36,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 91.33,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 502.52,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 550.97,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 23.44,
            "range": "± 12.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 125.51,
            "range": "± 7.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 112.55,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 15.47,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 422.83,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 660.07,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 382.41,
            "range": "± 2.2%",
            "unit": "ops/s"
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
        "date": 1795995558482,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 329.49,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 91.03,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 684.93,
            "range": "± 1.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 653.59,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 73.26,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 428.27,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 598.8,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 16.31,
            "range": "± 13.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 116.62,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 95.56,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 13.38,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 344.83,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 481.93,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 306.28,
            "range": "± 1.9%",
            "unit": "ops/s"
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
        "date": 1796236208282,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 282.52,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 75.22,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 698.08,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 640.2,
            "range": "± 5.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 66.78,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 505.73,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 510.86,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 13.23,
            "range": "± 6.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 93.76,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 89.29,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 11.42,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 312.01,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 524.94,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 299.4,
            "range": "± 2.0%",
            "unit": "ops/s"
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
        "date": 1796840450069,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 369.69,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 96.67,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 917.43,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 719.46,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 86.77,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 564.97,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 785.86,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.61,
            "range": "± 10.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 120.66,
            "range": "± 1.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 105.54,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.76,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 446.43,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 655.74,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 369,
            "range": "± 2.5%",
            "unit": "ops/s"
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
          "id": "caf7b9f6068216ca74ddb0f9d3fbdbf635967cf3",
          "message": "fix: Query with an object-literal schema works as an endpoint schema (#4733)\n\n* fix: Query with an object-literal schema works as an endpoint schema\n\nQuery.normalize called this.schema.normalize directly, so a plain object\nschema threw. Normalize through delegate.visit, as Lazy does.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZE6ed5kTU7yfKXi2EL\n\n* internal: Regenerate playground types; tidy Query endpoint test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZE6ed5kTU7yfKXi2EL\n\n* internal: Say why Query.normalize visits its schema\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZE6ed5kTU7yfKXi2EL\n\n* internal: Query endpoint test proves a missing member stays omitted\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Y5C5ZE6ed5kTU7yfKXi2EL\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-14T18:10:36Z",
          "tree_id": "89070731161cc1cbdb0dc513da98013e3cafe44d",
          "url": "https://github.com/reactive/data-client/commit/caf7b9f6068216ca74ddb0f9d3fbdbf635967cf3"
        },
        "date": 1797272042109,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 350.26,
            "range": "± 4.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 96.2,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 917.43,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 851.06,
            "range": "± 1.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 87.22,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 611.67,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 894.89,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 18.03,
            "range": "± 9.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 177.39,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 108.28,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.26,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 442.48,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 570.61,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 448.43,
            "range": "± 1.9%",
            "unit": "ops/s"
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
        "date": 1797345517837,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 338.41,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 90.79,
            "range": "± 4.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 722.02,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 679.12,
            "range": "± 5.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 84.16,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 561.8,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 625,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 20.36,
            "range": "± 9.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 93.63,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 102.17,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.31,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 335.57,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 466.2,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 313.49,
            "range": "± 2.0%",
            "unit": "ops/s"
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
        "date": 1797346147528,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 421.05,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 110.53,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 941.18,
            "range": "± 6.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 766.28,
            "range": "± 4.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 108.05,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 770.72,
            "range": "± 7.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 704.23,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 31.67,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 122.17,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 122.77,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 16.81,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 443.96,
            "range": "± 3.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 638.98,
            "range": "± 3.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 371.06,
            "range": "± 2.0%",
            "unit": "ops/s"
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
        "date": 1797349790832,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 383.14,
            "range": "± 3.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 108.81,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 743.49,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 657.9,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 105.91,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 501.26,
            "range": "± 0.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 507.63,
            "range": "± 1.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 29.28,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 144.09,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 120.55,
            "range": "± 3.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 19.42,
            "range": "± 1.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 419.29,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 560.22,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 362.98,
            "range": "± 2.3%",
            "unit": "ops/s"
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
        "date": 1797351216669,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 289.86,
            "range": "± 3.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 75.33,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 779.73,
            "range": "± 2.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 716.85,
            "range": "± 4.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 69.01,
            "range": "± 1.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 551.81,
            "range": "± 4.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 635.93,
            "range": "± 4.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 12.78,
            "range": "± 8.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 112.55,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 85,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 11.64,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 362.98,
            "range": "± 2.7%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 574.76,
            "range": "± 3.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 321.03,
            "range": "± 1.8%",
            "unit": "ops/s"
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
          "id": "6ab27639f1e3db79a085efab166aa1be51ae3663",
          "message": "pkg: Update `@typescript/native` to TypeScript 7.1.2 (#4745)\n\nRe-record the typeperf budget: 7.1.2 cuts instantiations on resources\n(-4.1%), bigEntity (-9.4%) and setValues (-5.3%).\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>",
          "timestamp": "2026-12-18T05:38:19Z",
          "tree_id": "db18ffd9383abcea628188ca5c156131bb1b2913",
          "url": "https://github.com/reactive/data-client/commit/6ab27639f1e3db79a085efab166aa1be51ae3663"
        },
        "date": 1797572533873,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 387.22,
            "range": "± 1.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 105.88,
            "range": "± 2.6%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 1208.47,
            "range": "± 1.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 1369.86,
            "range": "± 3.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 99.55,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 694.44,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 858.37,
            "range": "± 2.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 30.51,
            "range": "± 6.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 158.43,
            "range": "± 2.8%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 136.85,
            "range": "± 3.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 17.91,
            "range": "± 2.0%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 638.98,
            "range": "± 2.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 1261.94,
            "range": "± 5.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 525.63,
            "range": "± 3.1%",
            "unit": "ops/s"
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
        "date": 1797573251852,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "data-client: getlist-100",
            "value": 363.78,
            "range": "± 4.5%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500",
            "value": 96.57,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity",
            "value": 934.6,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user",
            "value": 751.88,
            "range": "± 1.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: getlist-500-sorted",
            "value": 88.89,
            "range": "± 2.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-sorted",
            "value": 514.14,
            "range": "± 0.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-entity-multi-view",
            "value": 803.21,
            "range": "± 3.1%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: list-detail-switch-10",
            "value": 21.68,
            "range": "± 14.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-user-10000",
            "value": 128.75,
            "range": "± 2.4%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: invalidate-and-resolve",
            "value": 104.88,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: update-ticker-stream",
            "value": 14.72,
            "range": "± 2.2%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: unshift-item",
            "value": 440.53,
            "range": "± 1.9%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: delete-item",
            "value": 699.3,
            "range": "± 3.3%",
            "unit": "ops/s"
          },
          {
            "name": "data-client: move-item",
            "value": 387.97,
            "range": "± 2.1%",
            "unit": "ops/s"
          }
        ]
      }
    ]
  }
}