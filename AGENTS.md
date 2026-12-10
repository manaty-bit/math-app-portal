# MANATY LAB development instructions

- Read `README.md` and relevant existing production specifications before changes.
- For every mathematical diagram (SVG, Canvas, HTML, print, LaTeX, thumbnails, exercises, proofs, constructions, TEACHING STUDIO), apply [`docs/geometry-label-standard.md`](docs/geometry-label-standard.md) (FIG-LABEL). This is mandatory for new and revised content. Preserve existing mathematical notation and educational rules.
- Do not position angle or segment labels by arbitrary coordinates. Use measured text bounding boxes, angle bisectors or perpendicular bisectors, and clearance checks. Verify actual rendering; document any unverified cases.
- For portal thumbnails also read `docs/thumbnail-spec.md`. Follow the existing release process in README.

- FIG-LABEL v1.1 also requires geometric placement of vertex/point names, intersections, axes/ticks/coordinates, curve and function labels, arcs/regions/3D, mathematical marks/dimensions, and chart labels/legends.

- Apply [`docs/ui-standard.md`](docs/ui-standard.md) (ML-UI) to new and revised learning apps and release QA. Use actual TWIN CIPHER and LOG LAB as UI references; record applicable requirements and test evidence. Do not force irrelevant modes or bulk-overwrite existing apps.

- For the 22-app ML-UI renovation, follow [`docs/ui-renovation-playbook.md`](docs/ui-renovation-playbook.md): app-specific preservation requirements, planned changes, acceptance tests, batch strategy, and shared dependencies. Refresh only relevant differences; preserve existing behavior and never claim unrun tests passed.
