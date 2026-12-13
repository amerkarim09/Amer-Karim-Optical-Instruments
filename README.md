# Amer Karim — Optical Instruments (الأجهزة البصرية)

An Arabic optics page for the three instruments in the Thanawiya Amma course: the simple magnifier, the compound microscope and the astronomical telescope. Each one is worked out from the focal lengths and the near point, with the two standard positions of the final image shown side by side. Optics Calculator covers a single lens or mirror; what a magnifier, a microscope or a telescope actually magnifies was the gap.

Live page: https://amerkarim09.github.io/Amer-Karim-Optical-Instruments/

## What it does

**Card 1 — the simple magnifier.** A converging lens held close to the eye. With the image at the near point D,

    M = 1 + D / f

and with the image at infinity

    M = D / f

The page gives both and says which is the larger, because the image at the near point is closer to the eye. The default 10 cm lens at D = 25 cm gives 3.5× and 2.5×.

**Card 2 — the compound microscope.** The objective makes a real, magnified image a tube length L away and the eyepiece magnifies that image again:

    m_objective = L / f_o        m_eyepiece = D / f_e        M = m_o × m_e

The page reports each magnification and the total. The default 1 cm objective, 5 cm eyepiece, 15 cm tube and 25 cm near point give 15×, 5× and 75×.

**Card 3 — the astronomical telescope.** With the final image at infinity the tube is `f_o + f_e` long and

    M = f_o / f_e

With the final image at the near point the eyepiece works at `u_e = f_e D / (f_e + D)`, so the tube is `f_o + u_e` and

    M = (f_o / f_e) × (1 + f_e / D)

The page reports both magnifications and both tube lengths. The default 100 cm objective and 5 cm eyepiece at D = 25 cm give 20× at infinity, 24× at the near point, and tubes of 105 cm and 104.167 cm.

## Refusals (all in Arabic)

- A focal length, a tube length or a near point of zero or less, in any card.
- A microscope tube that is not longer than the sum of the two focal lengths, since the eyepiece would have nothing to focus.
- A telescope objective no longer than its eyepiece, which would give a magnification of one or less and is not a telescope.
- Anything that is not a number.

## Limits

- Every length is in centimetres and the page does not convert units.
- The microscope uses the course form `M = (L / f_o)(D / f_e)`, which takes the tube length as the optical length between the objective's image and the eyepiece. It does not solve the thin-lens equation for each lens, so it does not report the object distance or the image distance.
- The telescope is the refracting kind in normal adjustment or with the image at the near point; no reflector, no eyepiece field stop, no resolving power and no aberrations.
- The near point is an input: a different observer can be given 25 cm, or more for an older eye.
- The page reports magnifying power only. It says nothing about the brightness of the image or the size of the field of view.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.