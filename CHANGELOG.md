# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-19

### Added

- Initial release of Cat Loader component
- Factory function API (`CatLoader()`)
- Web component API (`<cat-loader>`)
- React wrapper component and `useCatLoader` hook
- Vue 3 wrapper component and `useCatLoader` composable
- Angular standalone component wrapper
- Design tokens system with CSS custom properties
- Theme API for runtime token customization
- Automatic theme detection (light/dark mode)
- Print styles support (`@media print`)
- Static fallback assets for no-JS environments
- Media query support:
  - `prefers-reduced-motion` - Slows animations
  - `prefers-contrast` - Increases contrast
  - `prefers-reduced-transparency` - Reduces collar blur
- Comprehensive test suite with 90%+ coverage
- Accessibility features:
  - ARIA roles and attributes
  - Screen reader support
  - Keyboard navigation compatibility
  - WCAG 2.1 Level AA compliant
- Shadow DOM support for style isolation
- Event system (start, stop, theme-changed, error, timeout, performance-measure)
- Timeout detection for long-running loaders
- Performance Observer integration for performance tracking
- PII redaction utilities for analytics integration
- Print placeholder text support
- TypeScript definitions (JSDoc)
- Documentation:
  - API reference
  - Accessibility report
  - Design tokens guide
  - Usage examples for all frameworks

### Features

- Animated cat loader with front paw nudge animation
- Protective collar with rotation and wobble effects
- Multiple size options (80px, 120px, 160px)
- Customizable animation speed
- Label text support
- Theme switching (auto, light, dark)

### Technical

- Zero dependencies (vanilla JavaScript)
- ES modules support
- Tree-shakeable
- <15KB gzipped bundle size target
- Cross-browser compatible (modern browsers)
- Performance optimized (60fps animations)

## [Unreleased]

### Breaking Changes

- **Design Refactoring (v2.0.0 planned):** Replaced halo design with protective collar design
  - Removed: `--cat-color-halo-glow` CSS token
  - Added: `--cat-color-collar-base` and `--cat-color-collar-highlight` CSS tokens
  - Changed: Animation from hind paw scratching to front paw nudge with collar rotation
  - Migration: Update any custom CSS that references `--cat-color-halo-glow` to use `--cat-color-collar-base` and `--cat-color-collar-highlight`

### Planned

- Additional size presets
- More animation variants
- Custom color palette support
- Performance metrics API
- Advanced ARIA features
