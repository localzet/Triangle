# Security policy

## Supported versions

Security fixes are evaluated against the default branch and the latest published release. Older releases may not receive backports; update to a maintained release when one is available.

## Reporting a vulnerability

Report suspected vulnerabilities privately to Ivan Zorin at <creator@localzet.com>. Do not publish exploit details, credentials, personal data, or production traffic in an issue, discussion, or pull request.

Include the affected release or commit, Node.js version, impact, preconditions, and a minimal reproduction using synthetic data when safe. There is no published response-time SLA. Coordinate public disclosure with the maintainer after a fix or mitigation is available.

## Deployment boundary

A passing build or CI run does not secure an application deployment. Application operators are responsible for secrets, authentication, authorization, TLS termination, trusted proxies, dependency updates, and network exposure. Triangle itself does not provide a backend or access-control layer.
