
# Privacy Policy

**Effective date:** December 7, 2026

Chrome Password Generator is developed and maintained by Eric Blaser of Blaser Consulting.

## Data Collection

Chrome Password Generator does not collect, transmit, sell, or share personal information.

## Password Generation

Passwords are generated locally within your browser using the Web Crypto API (`crypto.getRandomValues()`).

Generated passwords are not transmitted to external servers or saved in persistent extension storage.

## Local Storage

The extension stores only the following preferences on your device:

- Preferred password length.
- Whether special characters are enabled.

These preferences are stored using Chrome's local storage API.

## Clipboard Access

The extension uses clipboard write permission to copy a generated password when requested by the user.

The extension does not read clipboard contents.

Users should be aware that operating system clipboard history, synchronization features, and third-party clipboard managers may retain copied passwords.

## Browser Permissions

The extension requests the following permissions:

- `clipboardWrite`: Allows users to copy generated passwords.
- `storage`: Allows the extension to remember user preferences.

The extension does not request access to browsing history, cookies, website content, or personal accounts.

## Analytics and Tracking

The extension does not include analytics, advertising, tracking technologies, or third-party telemetry.

## Third-Party Services

The extension does not rely on external services for password generation.

## Changes to This Privacy Policy

Any changes to this privacy policy will be published in the project's GitHub repository.

## Contact

For questions regarding this privacy policy, please contact:

Eric Blaser  
Blaser Consulting  
Email: eblaser@blaserconsulting.com  
Website: https://blaserconsulting.com/

## Open Source

The extension's source code is publicly available at:

https://github.com/ejblaser/chrome-password-generator
