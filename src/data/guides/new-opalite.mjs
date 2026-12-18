// New Opalite guide, written 2026-12-17 and checked against the Opalite source
// (Opalite 2.0.2, branch main): OpaliteCore/Domain/ColorSpaces.swift,
// ExportEncoders.swift, DesignTokenEncoders.swift, ExportFormat.swift,
// PaletteAccessibility.swift, OpaliteFeatureSharing/ExportLogic.swift and
// SheetChrome.swift, OpaliteFeatureColorEditor/Pickers/CodesPickerView.swift,
// OpaliteFeaturePortfolio/ColorDetailView.swift, and the test fixtures in
// OpaliteCoreTests (ExportEncodersTests, DesignTokenGoldenTests, ColorSpacesTests).
// The CSS, SwiftUI and Tailwind samples follow the exporter code line by line for
// a made-up palette named Brand. No prices belong in this file.

export default [
  {
    slug: 'opalite-oklch-display-p3-palettes-swiftui-css',
    app: 'opalite',
    og: '/og/opalite.png',
    short: 'OKLCH and Display P3 palettes for SwiftUI and CSS',
    title: 'OKLCH & Display P3 Color Palettes for SwiftUI and CSS Developers',
    h1: 'OKLCH and Display P3 color palettes for SwiftUI and CSS developers',
    description:
      'See exactly what Opalite writes for OKLCH and Display P3 in CSS, SwiftUI, Tailwind and design tokens, with real output samples and which exports need Onyx.',
    summary: 'The real CSS, SwiftUI and Tailwind output for OKLCH and Display P3 colors.',
    intro: [
      'A hex code says little about how a color behaves. OKLCH says how light it looks, how vivid it is and where it sits on the hue wheel. Display P3 covers colors sRGB cannot reach. Developers meet both once a design system grows past a handful of hex values.',
      'This guide shows what Opalite does with each: where the values appear in the app, then the exact text the CSS, SwiftUI and Tailwind exports produce, so you know what lands in your project. The samples use a made-up palette called Brand.',
    ],
    sections: [
      {
        h2: 'OKLCH in two minutes',
        body: [
          'OKLCH describes a color with three numbers. L is perceived lightness, C is chroma (how vivid it is) and H is the hue angle in degrees. Because L tracks how bright a color looks, changing only L gives a lighter or darker version that still reads as the same color. That makes it good for tints and shades.',
          'Hex and RGB mix lightness, hue and vividness together, so nudging one channel changes all three unpredictably. In OKLCH you can hold hue and chroma and move lightness alone, or hold lightness and rotate the hue to find a companion color that looks equally bright.',
          'OKLCH describes a color. It is not a display gamut, and an OKLCH value can name a color sRGB cannot show. Opalite handles that in both directions, as the next sections explain.',
          'Opalite writes OKLCH in CSS syntax: lightness as a percentage with one decimal, chroma with three and hue with two, as in oklch(58.9% 0.096 190.32). A color with opacity gets a slash and the alpha at the end.',
        ],
      },
      {
        h2: 'Where Opalite shows OKLCH and Display P3',
        body: [
          'In the color editor, the Codes picker has an OKLCH section with L, C and H fields. L is lightness in percent, C is chroma, and H is hue in degrees. L takes 0 to 100, C takes 0 to 0.5, and H takes 0 to 360. A copy button next to the fields copies the full oklch() string. The editor’s swatch panel also lists OKLCH and Display P3 rows you can copy.',
          'On a saved color’s detail screen, the Codes card lists Hex, RGB, HSL and OKLCH. Display P3 appears when you tap More Formats.',
          'Hex, RGB and HSL are always sRGB values. If a color falls outside sRGB, the detail screen says so: “Outside sRGB: this color is only displayable on wide-gamut screens. Hex, RGB, HSL and HSV values are approximations.” In that case treat the OKLCH and Display P3 rows as the accurate ones.',
          'Typing an OKLCH value works the other way. If the color you type is outside sRGB, Opalite keeps the lightness and hue, reduces the chroma until the color fits sRGB, and shows “Outside sRGB: chroma was reduced to the nearest displayable color.” The color you save is the displayable one.',
        ],
      },
      {
        h2: 'What the CSS export writes',
        body: [
          'Each color becomes up to four custom properties: an rgb() value under the plain name, then -hex, -oklch and, only for a color outside sRGB, -p3. Names come from the color name in lowercase with hyphens, and exporting a palette puts the palette name in front. A paired dark palette adds a prefers-color-scheme: dark block that redeclares the same names.',
          'Here is the output for the Brand palette: a teal, Lagoon, a wide-gamut green, Neon Lime, and a dark Lagoon:',
          { code: `/* Brand - Exported from Opalite */
:root {
  --brand-lagoon: rgb(26, 143, 138);
  --brand-lagoon-hex: #1A8F8A;
  --brand-lagoon-oklch: oklch(58.9% 0.096 190.32);
  --brand-neon-lime: rgb(0, 246, 0);
  --brand-neon-lime-hex: #00F600;
  --brand-neon-lime-oklch: oklch(82.9% 0.321 144.49);
  --brand-neon-lime-p3: color(display-p3 0.3000 0.9500 0.2000);
}

@media (prefers-color-scheme: dark) {
  :root {
    --brand-lagoon: rgb(79, 201, 195);
    --brand-lagoon-hex: #4FC9C3;
    --brand-lagoon-oklch: oklch(76.7% 0.108 190.60);
  }
}` },
          '--brand-neon-lime is the clipped sRGB version of a color sRGB cannot hold. Its true value is in -p3, and you decide which one your site uses. A common pattern, written by hand and not part of the export, starts with the sRGB value and swaps in the P3 one where the browser supports it:',
          { code: `@supports (color: color(display-p3 0 0 0)) {
  :root {
    --brand-neon-lime: var(--brand-neon-lime-p3);
  }
}` },
          'Check your target browsers before using oklch() or color(display-p3 ...) without a fallback. The export always includes the rgb() and hex values, so a fallback is one line away.',
        ],
      },
      {
        h2: 'What the SwiftUI export writes',
        body: [
          'The SwiftUI export is a Color extension with one static constant per color, named in lowerCamelCase with the palette name as a prefix, and channels to three decimals. Same Brand palette:',
          { code: `// Brand - Exported from Opalite
import SwiftUI

extension Color {
    static let brandLagoon = Color(
        red: 0.102,
        green: 0.561,
        blue: 0.541,
        opacity: 1.00
    )

    static let brandNeonLime = Color(
        .displayP3,
        red: 0.300,
        green: 0.950,
        blue: 0.200,
        opacity: 1.00
    )
}` },
          'Colors inside sRGB use the plain initializer, which SwiftUI reads as sRGB. A color outside sRGB gets the .displayP3 argument and its P3 channel values, so the wide color survives instead of being clipped. Neon Lime is the second case here.',
          'With a dark palette paired, each paired color becomes an adaptive color with light and dark values, and Opalite appends a small Color(light:dark:) helper to the file. Colors past the end of the dark palette stay fixed. Exporting a single color adds a usage comment and the hex at the bottom of the file. The [export guide](/guides/export-color-palette-to-code) walks through the adaptive form.',
        ],
      },
      {
        h2: 'Tailwind, tokens and the other formats',
        body: [
          'The other code and token exports handle wide colors differently. Pick the one that matches your pipeline:',
          {
            ul: [
              'Tailwind: a v4 @theme block with --color-<palette>-<name> variables written in oklch(). A color outside sRGB gets a comment with its sRGB fallback, such as --color-brand-neon-lime: oklch(82.9% 0.321 144.49); /* outside sRGB, fallback #00F03D */.',
              'W3C Tokens: each color has a colorSpace, components, and an sRGB hex. sRGB colors use srgb, colors in Display P3 use display-p3, and colors beyond even P3 use oklch. A dark value goes under $extensions.mode.dark.',
              'Xcode Asset Catalog: one color set per color, written in srgb, display-p3, or extended-srgb depending on the color.',
              'Flutter: colors in Display P3 are written with Color.from(... colorSpace: ColorSpace.displayP3). Other colors are plain hex constants.',
              'JSON: the format is described in the app as Hex, RGB, OKLCH, Display P3, so one file carries all four.',
              'Sass, Android and Figma Variables: these keep an sRGB value. Sass and Android add a comment that the color is an sRGB approximation, and Figma Variables are flattened to sRGB with the Display P3 original kept in the description.',
            ],
          },
          'Under the export list, Opalite says: “Colors keep their wide-gamut values where the format supports them. Other formats get an sRGB approximation.”',
        ],
      },
      {
        h2: 'Building a lightness scale with OKLCH',
        body: [
          'The quickest way to use OKLCH is the Scale tab, next to Contrast and Color Vision in a palette’s accessibility sheet. Pick a base color and Opalite builds 11 steps, 50 through 950. Each keeps the base hue and chroma while lightness moves in even steps from 0.97 to 0.17. Where a vivid color cannot reach a step inside sRGB, the chroma is reduced to fit, and the step says so.',
          'When Display P3 holds more chroma than the sRGB step, the detail view also shows the P3 value and notes that the sRGB color is the one saved. Add as Palette saves the 11 colors, which you can then export with any format above. Run the result through the [contrast checker](/guides/check-palette-contrast-all-pairs) before it ships. Even lightness steps do not guarantee readable text pairs.',
          'Starting from a photo instead? [Build the palette from the image first](/guides/build-a-color-palette-from-a-photo), then generate the scale from your accent.',
        ],
      },
      {
        h2: 'What needs Onyx',
        body: [
          'Exporting as an Opalite File or an Image is free, and a palette can also be exported as a PDF for free. Every other format in this guide, including CSS, SwiftUI, Tailwind, the token formats, Adobe ASE, GIMP and Procreate, needs Onyx. Onyx is a one-time purchase with no subscription. You can view and copy the OKLCH and Display P3 values for free.',
          'For more on Opalite, see the [Opalite page](/opalite).',
        ],
      },
    ],
    faq: [
      {
        q: 'Does Opalite export OKLCH?',
        a: 'Yes. CSS writes an -oklch property for every color, Tailwind writes its theme in oklch(), and JSON includes OKLCH. The W3C Tokens format uses oklch only for colors beyond Display P3.',
      },
      {
        q: 'Does the SwiftUI export use Display P3?',
        a: 'Only for colors outside sRGB. Those are written with the .displayP3 argument and P3 channel values. Colors inside sRGB use the plain Color initializer.',
      },
      {
        q: 'Can I type OKLCH values into Opalite?',
        a: 'Yes. The Codes picker in the color editor has L, C and H fields. If the color is outside sRGB, Opalite reduces the chroma until it fits and tells you.',
      },
      {
        q: 'Which of these exports are free?',
        a: 'Opalite File and Image are free, and palettes can also be exported as a PDF. CSS, SwiftUI, Tailwind and the other code, token, and design-app formats need Onyx.',
      },
    ],
    related: ['export-color-palette-to-code', 'build-a-color-palette-from-a-photo', 'check-palette-contrast-all-pairs'],
    checked: 'Opalite 2.0.2 source',
    checkedOn: 'December 17, 2026',
    checkedIso: '2026-12-17',
  },
];
