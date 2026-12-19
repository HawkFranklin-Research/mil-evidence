# Multiple Instance Learning as a pooling operation in computational pathology

## Evidence Review

[Open the public study explorer](https://hawkfranklin-research.github.io/mil-evidence/)

Choose a study and expand a field to inspect suggested source locations. Open article displays the proceedings page, an explicitly labelled arXiv preprint for supported records where publisher embedding is unreliable, or the publisher directly. Open in new tab always links to the publication. Institutional access may require that option. No PDFs are uploaded through this site.

The review covers 62 studies × 23 fields. Of 1,426 entries, 1,337 had initial candidate locations. A follow-up AI-assisted audit of the other 89 found locations for 75, including 20 source-reference checks. The resulting 1,412 mapped entries are navigation aids. Human verification remains pending. For 14 fields no supporting passage was identified within the available material. These gaps cannot establish absence from all versions or supplements.

The [coordinate dataset](data/evidence-coordinates.json) preserves 3,921 suggested rectangles. Each location records a one-based PDF page and [x0, y0, x1, y1] in unrotated PDF points measured from the top left. Linked versions can differ. The follow-up corrected the J31 section ranges and recovered the P23 repository link from a PDF annotation.

GitHub Pages deploys the read-only index and evidence JSON from main. Run `python3 scripts/build_public.py` to regenerate the page-only index. The site collapses duplicate page and section pairs. The coordinate dataset stays in the repository and is excluded from the Pages deployment.

To run the archived viewer locally, run `python3 -m http.server 8766 --bind 127.0.0.1` in the extracted directory and open http://127.0.0.1:8766/. Browsing the index works locally. Publisher links require internet access.

The [dataset documentation](data/README.md) describes the CC BY 4.0 dataset license, version checks and coordinate conventions.

### Temporary author mode

Append `?review=1` to the portal URL. Reviewers supply their own assigned JSON packet. The form runs in the right pane and stores its records in the current browser profile. Export to a private location after each session. The query parameter is public and provides no authentication. Keep assignment files, notes and exports outside the website repository. The default view remains read-only.

After collecting and reconciling exports, remove the review module and stylesheet, their references and hooks in index.html and the two extra files from the Pages workflow. Retain the private records and the frozen public release separately.
