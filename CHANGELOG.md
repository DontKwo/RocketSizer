# Changelog

## [Unreleased]

## [0.2.0] - 2026-12-08

### Added
- `--help`, `--version` and `--port` flags for the desktop binary.
- Provenance status "Cited reference (page not verified)".
- Banner when the approximate fallback model is in use.
- Progress text during the architecture search. The browser demo runs the search in a Web Worker.
- Checksums file and SPDX SBOM on each release.

### Changed
- Catalog counts, validation numbers and labels now come from code: 105 launch vehicles, 139 engines, full-catalog error metrics in [Model Validation](docs/MODEL_VALIDATION.md).
- 8,461 catalog fields relabelled from "primary source" to "cited reference".
- Default vehicle and default units.

### Fixed
- Escape closes the Guide, Orbit Guide and provenance drawer.
- 57 utility classes that had no CSS rule.
- Unlabelled form controls, phone header height.

### Security
- The local server rejects requests from other origins and hosts.

## [0.1.4] - 2026-11-29

- Last release before the changelog was started. See the GitHub release notes.

## Related Documentation

- [Project Overview](README.md)
