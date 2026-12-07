
# Security Policy

## Supported Versions

Security updates are provided for the latest supported release of Chrome Password Generator.

| Version | Supported |
| ------- | --------- |
| 1.1.x   | Yes       |
| Earlier versions | No |

## Security Design

Chrome Password Generator is designed with security and privacy in mind.

- Cryptographically strong random number generation using the Web Crypto API.
- Rejection sampling to avoid character selection bias.
- Local password generation.
- No persistent storage of generated passwords.
- Minimal browser permissions.
- No external password generation services.


## Reporting a Vulnerability

If you discover a potential security vulnerability,
please report it privately rather than creating a
public GitHub issue.

### Preferred Reporting Method

Submit a private vulnerability report through GitHub:

[Report a Vulnerability](https://github.com/ejblaser/chrome-password-generator/security/advisories/new)

### Alternative Reporting Method

Eric Blaser
Blaser Consulting
Email: eblaser@blaserconsulting.com

### Information to Include

- Description of the security concern.
- Affected extension version.
- Chrome version and operating system.
- Relevant technical details.
- Potential security impact.

Do not include actual passwords, authentication
credentials, or sensitive personal information.


## Responsible Disclosure

We ask security researchers to allow a reasonable amount of time to investigate and address reported vulnerabilities before publicly disclosing them.

We will make reasonable efforts to acknowledge reports within five business days and provide updates as appropriate.

## Security Updates

Security fixes will be distributed through updated releases in this GitHub repository.

Users are encouraged to install the latest available version.

## Privacy

For information about data handling, local storage, and browser permissions, please review our [Privacy Policy](PRIVACY.md).

## Security Disclaimer

Although this extension is designed with security in mind, no software can guarantee absolute security.

Users should protect their devices, use unique passwords, enable multifactor authentication where available, and maintain their browsers and operating systems.
