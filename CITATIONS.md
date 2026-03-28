# Memorize — Research Citations

All design and algorithmic decisions in Memorize are backed by peer-reviewed research.
This document indexes every citation used throughout the codebase.

---

## Colour System

**[C1]** Mehta, R., & Zhu, R. J. (2009). Blue or red? Exploring the effect of color on
cognitive task performances. *Science*, 323(5918), 1226–1229.
https://doi.org/10.1126/science.1169144
**Applied in:** CSS colour token selection, primary seed colour `#1565C0`
**Files:** `src/styles/tokens.css`

**[C2]** Dzulkifli, M. A., & Mustafar, M. F. (2013). The influence of colour on memory
performance: A review. *Malaysian Journal of Medical Science*, 20(2), 3–9.
https://pmc.ncbi.nlm.nih.gov/articles/PMC3743993/
**Applied in:** Blue palette rationale for long-form study sessions
**Files:** `src/styles/tokens.css`

**[C3]** Kwallek, N., Lewis, C. M., & Robbins, A. S. (1988). Effects of office interior
color on workers' mood and productivity. *Perceptual and Motor Skills*, 66(1), 123–128.
https://doi.org/10.2466/pms.1988.66.1.123
**Applied in:** Secondary teal-green colour `#006874` for sustained focus
**Files:** `src/styles/tokens.css`

---

## Algorithm

**[C4]** Ye, J. (2023). A stochastic shortest path algorithm for optimizing spaced
repetition scheduling. *Proceedings of the 29th ACM SIGKDD Conference on
Knowledge Discovery and Data Mining*, 4381–4390.
https://github.com/open-spaced-repetition/fsrs4anki
**Applied in:** FSRS v6 Three-Component Model (R, S, D), forgetting curve formula,
stability update, difficulty update, initial stability values.
**Files:** `src/lib/fsrs.js`, `api/topics/[id]/review.js`, `db/schema.sql`

**[C5]** Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006).
Distributed practice in verbal recall tasks: A review and quantitative synthesis.
*Psychological Bulletin*, 132(3), 354–380.
https://doi.org/10.1037/0033-2909.132.3.354
**Applied in:** Optimal interval calculation using power function spacing
**Files:** `src/lib/fsrs.js`

**[C6]** Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval
for learning. *Science*, 319(5865), 966–968.
https://doi.org/10.1126/science.1152408
**Applied in:** Revision session design (active recall rating system),
cognitive fingerprint calibration, subject-type difficulty modifiers.
**Files:** `src/lib/fsrs.js`, `src/pages/Onboarding.jsx`, `src/pages/TopicDetail.jsx`,
`api/calibration.js`, `db/schema.sql`

---

## Material Design

**[M1]** Material Design 3 — Google.
https://m3.material.io
**Applied in:** All UI components, colour tokens, motion, typography, shape

**[M2]** Material Design 3 Colour System.
https://m3.material.io/styles/color/system/how-the-system-works
**Applied in:** HCT tonal palette generation from seed `#1565C0`

**[M3]** Material Design 3 Component Specs.
https://m3.material.io/components
**Applied in:** Each component in `src/components/` follows its M3 spec exactly
