---
# DEVELOPMENT FIXTURE: test data, not a real project. Loaded only with PORTFOLIO_FIXTURES=true.
# It exercises every optional field and every Markdown element the case study page supports.
fixture: true
title: "Fixture: Full Case Study"
summary: "Test data for the case study layout. Every optional field is set so the hero, overview, table of contents, diagrams, tables, and code blocks can be checked."
categories: [enterprise-systems, data-system-integration]
highlights: [Fixture highlight one, Fixture highlight two, Fixture highlight three]
stack: [Fixture stack A, Fixture stack B, Fixture stack C, Fixture stack D]
year: 2000
featured: true
order: 1
caseStudy: true
visual: ../../../assets/projects/fixtures/fixture-visual.svg
visualAlt: Fixture visual placeholder with grey interface blocks
github: https://example.com/fixture-repository
demo: https://example.com/fixture-demo
overview:
  objective: "Fixture objective. Checks the first overview card."
  users: "Fixture target users. Checks the second overview card."
  scope: "Fixture scope. Checks the first card in the second row."
  methodology: "Fixture methodology. Checks the second card in the second row."
  focus: "Fixture engineering focus. Checks the last card and a longer line of text that has to wrap inside a narrow card on small screens."
---

## Problem Statement & Urgency

Fixture text. This paragraph checks the body width, the line height, **strong text**, *emphasis*, `inline code`, and [an internal link](/projects). It is long enough to wrap to several lines on a 360 px screen so the measure can be compared with the 1280 px layout.

> Fixture blockquote. Checks the quote style.

## Requirements Analysis

### Functional requirements

- Fixture list item one.
- Fixture list item two, with a nested list:
  - Nested item A.
  - Nested item B.
- Fixture list item three.

### Non-functional requirements

1. Fixture ordered item one.
2. Fixture ordered item two.
3. Fixture ordered item three.

## Development Methodology

Fixture text for a section with a single paragraph.

## System Architecture

![Fixture architecture diagram: Client connects over HTTPS to an API service, which queries a database.](../../../assets/projects/fixtures/fixture-architecture.svg)

Text alternative for the diagram (fixture): the client sends requests over HTTPS to the API service, and the API service runs queries against the database.

## Data Architecture & Integration

![Fixture entity relationship diagram: one fixture_parent has many fixture_child rows.](../../../assets/projects/fixtures/fixture-erd.svg)

| Entity | Column | Type | Note |
|---|---|---|---|
| fixture_parent | id | uuid | Primary key |
| fixture_parent | name | text | Fixture value |
| fixture_child | parent_id | uuid | Foreign key to fixture_parent.id |
| fixture_child | a_very_long_column_name_that_has_to_wrap | text | Checks that long cells wrap instead of overflowing |

## Security by Design

Fixture text. No security claim is made here; this section only checks a heading without punctuation.

## Software Quality & Engineering Decisions

```ts
// Fixture code block. Checks Shiki colours, the mono font, and horizontal scrolling of long lines.
export function fixtureExample(input: string): string {
  const value = input.trim();
  return value.length > 0 ? value : 'fixture default value that makes this line long enough to scroll on a phone';
}
```

## Implementation & Core Features

#### Fixture h4 heading

Fixture text under an h4 heading. It is not listed in the table of contents, which shows h2 sections only.

## Testing & Validation

| Check | Result |
|---|---|
| Fixture check one | Fixture value only, not a test result |
| Fixture check two | Fixture value only, not a test result |

## Outcomes, Limitations & Lessons Learned

Fixture text for the last section. It checks that the last heading can still become the active item in the table of contents.

Additional paragraph so the last section has some height before the project navigation.
