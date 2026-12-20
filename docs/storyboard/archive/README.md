# Early studies

These files preserve earlier explorations. Follow the [design review log](../../redesign-2027.md#review-log) for current decisions.

- [Clara](clara.html) and [Nocturna](nocturna.html) are the original 1440 × 900 layout studies with local artwork and font links. [Clara](../01-clara.png) was selected. [Nocturna](nocturna.png) was rejected. Frame [02](../02-full-bleed.png) is a separate crop study.
- Editable artboards for [03](../03-fade.svg), [04](../04-overlap.svg), [05](../05-lineup.svg), [03B](../03b.svg), [04B](../04b.svg) and [05B](../05b.svg) link to [the layer masters](../layers/). Keep those paths intact. Use Archivo in the editor and refer to the committed PNGs for exact typesetting.
- The [header experiment](header-study.patch) preserves early Next.js edits against `4f13c57` without changing the app. It includes the proposed Archivo dependency and header components. For historical reconstruction only, apply the patch in a separate checkout at that revision and copy [woodland.png](../layers/woodland.png) to `public/sierra-elvira.png`. The two images are byte-identical.
