# The brand is chart3d/cn, the code says Chart3D

Context: the project shipped 1.1.0 as charts-3d - the repo `Niekes/charts-3d`,
the npm package `@niekes/charts-3d`, the docs on
`niekes.github.io/charts-3d`. A name that generic neither finds itself in a
search nor says where it belongs.

Decision: the product is **chart3d/cn**, as shadcn/ui names itself. People read
`chart3d/cn` - in prose, headings, the docs title; machines read `chart3dcn`,
which holds no slash - the repo `Niekes/chart3dcn`, the npm package
`chart3dcn`, the domain `chart3dcn.niekes.com`, the namespace `@chart3dcn`.
The code keeps its names: the items (`chart-3d`, `bar-chart-3d`), the
components (`ChartContainer3D`, `BarChart3D`), the tokens (`--chart-3d-*`) and
the slots (`chart-3d-*`). They say what the code is, not whose it is, as a
shadcn button is `Button`, not `ShadcnButton`.

## Considered Options

- **Rename the code too.** Rejected: every export, item, token and slot
  changes, a major version for the package, and every copy a user owns would
  have to be renamed by hand - for a name, not a behaviour.
- **Keep `@niekes/` as the scope** of the package. Rejected: `chart3dcn` was
  free, and the package should be named what the docs call it.

## Consequences

The package continues the version line, `chart3dcn@1.2.0` after
`@niekes/charts-3d@1.1.0`, and the old package is deprecated with a pointer.
The repo rename leaves a GitHub redirect for the old address, which a new repo
named `charts-3d` would break, so none is ever created. Pages does not
redirect: `niekes.github.io/charts-3d/...`, its docs links and the self-hosted
`@charts-3d` namespace stop working. History - past CHANGELOG entries, ADRs,
research notes - keeps the old name.
