---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Fix [nonFilterArgumentKeys](https://dataclient.io/rest/api/Collection#nonFilterArgumentKeys) RegExp with a `g` or `y` flag skipping some lists

`nonFilterArgumentKeys: /limit/g` added a created item to only some of the lists it belongs in, as such a RegExp continues from its last match.
