
# Changelog

All notable changes to Chrome Password Generator will be documented in this file.

This project follows Semantic Versioning.

## [1.1.0] - 2026-12-07

### Features

- Generate three unique random password options.
- Adjustable password length from 8 to 20 characters.
- Optional special character inclusion.
- One-click clipboard copying.
- Visual confirmation when a password is copied.
- Automatically remember password generation preferences.

### Improved

- Reduced the number of generated password options from five to three.
- Improved popup spacing and padding.
- Improved usability and accessibility.

### Security

- Cryptographically strong random number generation using the Web Crypto API.
- Rejection sampling to eliminate character selection bias.
- Local password generation without external services.
- No persistent storage of generated passwords.
- Minimal Chrome extension permissions.
- Manifest V3 architecture.

### Documentation

- Added README.md with installation and usage instructions.
- Added MIT open-source license.
- Added privacy policy.
- Added security policy and responsible disclosure guidelines.
- Added extension screenshots.
- Established public GitHub repository.

## [1.0.0] - 2026-11-22

### Added

- Initial development version.
- Random password generation.
- Configurable password length.
- Optional special characters.
- Five generated password options.
- Chrome browser extension popup interface.
