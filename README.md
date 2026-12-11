# Online Exam System

**Web-based assessment management and automated grading | Google Apps Script · JavaScript · Google Sheets**

A software engineering project for managing online examinations, student sessions, server-side scoring, event logging and results reporting. The original version was used in a university-level information technology course.

**Developer:** Gülsüm Meço  
**Academic context:** Ankara University, Faculty of Open and Distance Education, Associate Degree Programme in Computer Technology — UBTE1201 term project (Fall 2026–2027).

## Project status

- **V1:** Historical implementation developed with Google Apps Script, HTML, CSS, JavaScript and Google Sheets. A sanitized baseline is available in [legacy/v1](legacy/v1/), tagged [v1.0.0-baseline](https://github.com/Biologist1/Online-Exam-System/tree/v1.0.0-baseline). It is retained for historical comparison, not recommended for deployment.
- **V2:** Development in progress in a separate development branch and environment. Requirements, architecture and logical data model are documented. Planned features are not represented as completed.
- **Production:** This repository is not a live deployment; the baseline tag does not establish production readiness or functional security.

## Engineering objectives

- Reliable data persistence and controlled result archiving
- Authentication and server-side authorization
- Modular architecture and clear service responsibilities
- Automated testing, regression checks and measurable performance
- Accessible student and instructor interfaces

## Documentation

| Document | Purpose |
|---|---|
| [Development log](docs/DEVELOPMENT_LOG.md) | Evidence, decisions, validation boundaries and progress |
| [V1 review](docs/V1_REVIEW.md) | Historical implementation review |
| [V2 requirements](docs/V2_REQUIREMENTS.md) | Functional requirements and proposed acceptance tests |
| [Architecture decision record](docs/ADR-001-modular-monolith.md) | Modular architecture and technology decisions |
| [V2 data model](docs/V2_DATA_MODEL.md) | Logical tables, relationships and integrity rules |

## Privacy and responsible assessment

Real student information, grades, authentic examination questions, access credentials and production configuration must not be committed to this repository. Monitoring events alone are not evidence of academic misconduct.

Development and testing use separate environments and synthetic data where appropriate. Static checks do not establish functional security or equivalence to the live deployment.

## Development workflow

Analysis → design → implementation → testing → commit → development log.

The development log records verified results and outstanding limitations. Do not deploy the historical baseline as a production system.

## Tools and contributions

ChatGPT was used for source-code review, V1 sanitization, architecture and data-model drafts, requirements, V2 code and test examples, documentation, and GitHub operations. Evidence of local setup and actual DEV execution is documented in the development log. The scope of tool use and the developer's own contribution should be disclosed in accordance with the course guidelines.
