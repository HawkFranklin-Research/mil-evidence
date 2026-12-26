# Multiple Instance Learning as a pooling operation in computational pathology

## Evidence Review

[Open the public study explorer](https://hawkfranklin-research.github.io/mil-evidence/)

Choose a study and expand a field to inspect suggested source locations. Open article displays the proceedings page, an explicitly labelled arXiv preprint for supported records where publisher embedding is unreliable, or the publisher directly. Open in new tab always links to the publication. Institutional access may require that option. No PDFs are uploaded through this site.

The portal covers 62 studies and 1,426 fields. The original Zenodo release mapped 1,412 entries. A subsequent author check added two table references for statistical reporting (P08, page 6 and P11, page 7). The live index now maps 1,414 entries. Twelve entries describe details omitted from the reviewed PDFs, including five on class imbalance, three on computational requirements and four on code availability. These statements apply to the copies reviewed. Separate supplements or external repositories may contain additional material.

The [coordinate dataset](data/evidence-coordinates.json) preserves 3,924 suggested rectangles. Each location records a one-based PDF page and [x0, y0, x1, y1] in unrotated PDF points measured from the top left. Linked versions can differ. The follow-up corrected the J31 section ranges and recovered the P23 repository link from a PDF annotation.

GitHub Pages deploys the read-only index and evidence JSON from main. Run `python3 scripts/build_public.py` to regenerate the page-only index. The site collapses duplicate page and section pairs. The coordinate dataset stays in the repository and is excluded from the Pages deployment.

To run the archived viewer locally, run `python3 -m http.server 8766 --bind 127.0.0.1` in the extracted directory and open http://127.0.0.1:8766/. Browsing the index works locally. Publisher links require internet access.

The [dataset documentation](data/README.md) describes the CC BY 4.0 dataset license, version checks and coordinate conventions.
