# Architecture rules

- Honor system reduced-motion preferences through the app-level MotionConfig and global CSS; separately guard JavaScript-driven continuous effects because CSS and MotionConfig cannot stop third-party animation engines.
- Keep hero decoration in one SVG animation loop with DOM-only frame updates, a retained logical clock, and scoped pointer listeners; suspend it when paused, offscreen, hidden, or reduced motion is requested to avoid background work and resume jumps.
- Keep shared walkthrough assessment CTA visibility opt-in configurable with its existing default preserved, so homepage consolidation does not alter the product page.
- Keep calculator commercial-rule checks beside the calculator and run them against the preview with outbound requests blocked, so price defaults and unchanged scenario arithmetic are verified without lead submissions.