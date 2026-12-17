# AI disclosure in research journals

A discussion tool for research teams comparing how journals address specific uses of AI. The December 17, 2026 snapshot covers 30 journals in five fields. Use it to plan how your team will document AI use, then verify the journal's current instructions before submitting.

## Open the dashboard

Open [index.html](index.html) in a browser to preview locally. No server, build step, account, or installation is needed. The dashboard runs offline; following source links requires internet access. Selections are not collected or saved.

See the [methodology](METHODOLOGY.md) for the selection criteria, source review, coding rules, and human and AI roles. The task labels reference [GAIDeT Table 1](https://doi.org/10.1080/08989621.2025.2544331). Task IDs and journal mappings are specific to this project.

## Maintain a snapshot

- Update the working evidence inventory first. For policy changes, record the source, section, date, and rationale; preserve unresolved cases and label any incomplete source checks.
- Sync the public snapshot in **policy-data.js**, including its review date and source metadata. Check that **METHODOLOGY.md** and **methodology.html** agree after any methodology edit.
- Run **node --test tests/dashboard.test.cjs** with Node.js 20 or later. In a browser, preview the default comparison and both comparison menus, switch tasks, open the code key and methodology, and check a narrow viewport.
- Keep source papers, branding source files, working spreadsheets, and research scratch files out of the repository. Commit only public dashboard inputs and documentation.

## GitHub Pages

This is a static site with **index.html** at the repository root. After pushing **main**, set **Settings > Pages > Build and deployment** to **Deploy from a branch**, with **main** and **/(root)** as the source. **.nojekyll** marks the site as prebuilt. Verify the published dashboard and methodology after deployment.

## License

See [LICENSE](LICENSE) for the project's code license. Third-party source material and ESIIL branding are not covered by that license.