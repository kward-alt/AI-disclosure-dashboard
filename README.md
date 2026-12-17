# AI disclosure in research journals

[Open the dashboard](https://kward-alt.github.io/AI-disclosure-dashboard/)

This dashboard was created out of my work with a variety of scientific teams as they tried to navigate the AI landscape. This dashboard explores how major biology, ecology, forestry, evolutionary biology, and environmental data science journals request propsective authors to treat things like, AI-assisted translation, code refinement, or visualization? My goal is that this dashboard helps research teams compare what journals say about a specific use of AI, what authors may need to disclose, and where to look for the original guidance.

While this dashboard is to help teams discuss AI disclosure, it is not a authoritative source, and teams must exercise due diligence in checking the AI disclosure requirements of their prospective journal.

## What the dashboard covers

The most recent December 17, 2026 snapshot reviews 30 journals across biology, ecology, forestry, evolutionary biology, and environmental data science. The dashboard uses 40 tasks from [GAIDeT Table 1](https://doi.org/10.1080/08989621.2025.2544331) to make it easier to compare policies that use different language. **I do recommend GAIDeT as a team discussion tool in clarifying different AI use categories that team members often interpret differently.**

When accessing the dashboard:

1. Select an AI task. You can filter the task list by GAIDeT category.
2. Choose a journal and, if useful, add up to one other for a side-by-side comparison.
3. Read each journal's task status, supporting policy language, and source links. Use the team discussion prompts to decide what to document and who will check with the journal if guidance is unclear.

Each card describes one task, not the whole GAIDeT category in the filter list. Each main GAIDeT category has many subcategories so pay attention to which categories are flagged in the journal card. If a AI task isn't specifically named, that doesn't mean it's allowed or exempt from disclosure. Again, this is a dated comparison and a discussion tool, not an authoritative source. Check the journal's current instructions before submitting.

## How the review was done

The [methodology](docs/METHODOLOGY.md) explains how journals were selected, how author instructions were matched to tasks, how uncertain cases were handled, and what the human and AI reviewers each contributed. The dashboard's task codes are project shorthand, not official GAIDeT identifiers.

This dashboard was created with AI-in-the-loop. The methodology fully discloses how this process happened. That methodology will be periodically updated as work with AI agents happens. 

For questions or suggestions for additional journals, contact [Dr. Kayleigh Ward](https://cires.colorado.edu/people/kayleigh-ward), Research Scholar (Team Science) at the Environmental Data Science Innovation and Impact Lab, University of Colorado Boulder.

## Repository

For those wanting to explore what is currently in the repository:
- [docs/](docs/) contains the dashboard, the policy snapshot, and the methodology. Open [docs/index.html](docs/index.html) from a local checkout to preview without a build step. The dashboard does not collect or save selections.
- [tests/](tests/) contains checks for data consistency and local asset links. Run them with Node.js 20 or later: `node --test tests/dashboard.test.cjs`.

See [LICENSE](LICENSE) for the code license. Third-party source material and ESIIL branding are not covered by that license.
