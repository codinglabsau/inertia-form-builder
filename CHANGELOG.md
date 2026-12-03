# Change Log
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [2.2.2] - 2026-12-03
### Fixed
- The default submit button is disabled while the form is processing, so a form can't be submitted twice. It passed a `loading` prop that gooey's `Button` doesn't have.

## [2.2.1] - 2026-12-03
### Fixed
- Array and plain-object fieldset values are kept as-is again, instead of becoming `null`.
- An element's `description` is forwarded to components that declare a `description` prop (such as `Section`), so it renders again.

## [2.2.0] - 2026-07-16
### Added
- `description` config key on form elements — muted helper text rendered directly under the input, above any alert or validation error. Honours newlines and sets a `{id}-description` id for `aria-describedby` wiring. Ignored on nested Grid/Section elements (use Section's own `description` prop there).

## [1.7.0] - 2024-10-01
### Changed
- Added a `Alert` prop to the `Element` component

## [1.5.0] - 2024-04-09
### Changed
- Added a `description` prop to the `Section` component

## [1.1.0] - 2023-03-30
### Changed
- Upgraded ui to v2.0.0
- Updated demo app to use tailwind v3.3.0

### Breaking Changes
- Must now use the `theme()` plugin in tailwind.config.js provided by ui for styles to work, see the updated readme.

## [1.0.0-beta.6] - 2022-10-26

### Fixed
- Updated dist files so that changes made in 1.0.0-beta.4 are now available

## [1.0.0-beta.5] - 2022-10-26

### Changed
- Bump package lock version

## [1.0.0-beta.4] - 2022-10-26

This release introduces a breaking change that will fix an issue with schema settings being mixed with a components props and cause various bugs with input element attributes. Any props that are required by the component must now be passed via a props object for example:

```javascript
position_id: {
    type: Select,
    value: 2,
    props: {
        options: [
            { id: 1, name: "Developer" },
            { id: 2, name: "Designer" },
            { id: 3, name: "Manager" },
        ],
        disabled: false,
    }
}
```

### Added
- Added an `actions` slot to the `FormBuilder` component with a prop to access the underlying form so that form actions can be customised
- A `props` object has been added to the schema to explicitly set the props that are passed to a component

### Fixed
- Fixed schema settings causing conflicts with the type components props/attributes
