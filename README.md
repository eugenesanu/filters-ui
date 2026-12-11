# FiltersUI

Free filter cards for search pages. Play with one live, then copy the code or a ready prompt for Claude Code, Cursor, v0 or Lovable.

**[filtersui.com](https://filtersui.com)** · [Listed in the shadcn directory](https://ui.shadcn.com/docs/directory?q=filtersui) · [Watch the film](https://filtersui.com/film)

<a href="https://filtersui.com">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/cover-light.png">
    <img src=".github/readme/cover-dark.png" width="100%" alt="FiltersUI filters in a grid: colour swatches, price range, sentence search, rules, body style, budget and a filter panel">
  </picture>
</a>

## The film

The library in 28 seconds, with sound. Press the picture to watch it on [filtersui.com/film](https://filtersui.com/film).

<a href="https://filtersui.com/film">
  <img src=".github/readme/film.png" width="100%" alt="The FiltersUI film: every filter in the library on one screen, with a play button">
</a>

## What's inside

24 components, free and MIT licensed:

- **19 filters**: price range, year range, upper limit, chips, colour swatches, icon tiles, segmented choice, searchable list, bar list, cascading dropdown, date range, budget, sentence search, recent searches, rules, filter pills, applied filters, no results and all filters.
- **3 basics**: dropdown, select, buttons and links.
- **2 full sets**: every filter on one board, and a filter panel.

Most come with loading, error, empty and disabled states. All of them work with a keyboard and a screen reader, lay out right to left, and print numbers and dates in your locale. Dark by default, with a light theme.

<a href="https://filtersui.com/#filters">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/more-light.png">
    <img src=".github/readme/more-dark.png" width="100%" alt="More filters: date range, recent searches, bar list, year range, no results, all filters, chips and applied filters">
  </picture>
</a>

## Use one

Open a filter on [filtersui.com](https://filtersui.com) and try it. Then take it one of three ways:

1. **Prompt**: copy a ready prompt for Claude Code, Cursor, v0 or Lovable.
2. **Code**: copy the files from the Code tab.
3. **Install** with the shadcn CLI:

   ```bash
   npx shadcn@latest add https://filtersui.com/r/range-histogram.json
   ```

   FiltersUI is in the shadcn registry directory, so this works too:

   ```bash
   npx shadcn@latest add @filtersui/range-histogram
   ```

Needs React 19, Tailwind CSS 4.2 or later and TypeScript.

First time with shadcn, or want the light theme? Follow the [install guide](https://filtersui.com/install).

<a href="https://filtersui.com/filters/range-histogram">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/copy-light.png">
    <img src=".github/readme/copy-dark.png" width="100%" alt="The price range filter live on the left, its prompt for Claude Code on the right">
  </picture>
</a>

## The full set

All the filters on one board, with Clear all and a Show button.

<a href="https://filtersui.com/sets/cars">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/set-light.png">
    <img src=".github/readme/set-dark.png" width="100%" alt="The full set: price, seats, year, body style, colour and fuel filters on one board">
  </picture>
</a>

## Fixed in 1.3.8

- **Colour swatches**: every dot's edge is its own colour mixed a little toward the text colour, so White shows on a light card and Black on a dark one, with no ring of another colour around any dot.

## Fixed in 1.3.7

- **Colour swatches**: on a dark card a near-black dot gets a faint light edge, so Black no longer melts into the card. Other colours, and every colour on a light card, look as before.

## Fixed in 1.3.6

- **Colour swatches**: the dots have no ring around them. A chosen colour shows a check in its dot, black on a light paint and white on a dark one, that draws itself in from left to right. Pressing a swatch darkens its box a little, and the dot and name no longer shrink and shift on a click.

## Fixed in 1.3.5

- **Date range**: when a range runs into the month before or after, the band fades out over that week's empty days instead of stopping square at the first or last day.
- **Copy button**: its glyph sits level with the words, at the button's usual gap, and with words it keeps the same space on both sides, also when they are shorter than "Copied". The glyph and words blur over to the check and "Copied" together.

## Fixed in 1.3.4

- **Filter pills**: a pill keeps its value while you drag a handle in its panel and takes the new one when you let go. Before, the pill and the pills after it changed width with every step of the drag. The pill's label also stays whole while the pill widens.
- **All filters**: thin lines sit between the rows of the list and over each group's name. The picked filter's side has the same padding on every edge, and the filter fills its width.
- **Filter panel**: an open row's head keeps the panel's own surface, with no fill of its own.
- **Date range**: the band meets the circles at each end of a range without a pinch. It stops square under a filled end circle, and under the outlined circle of the day you point at it runs on to the circle's edge.

## Fixed in 1.3.3

- **Filter pills and dropdown menus in Safari**: a pill or menu opened with the keyboard closes again with one click on its button, instead of closing and opening at once.
- **Budget**: Each month and Down payment sit side by side again from 335px wide, as before 1.3.1; they stack only on the narrowest screens.

## Fixed in 1.3.2

- **Bar list, all filters and filter pills** no longer freeze the page when a finished animation sits inside their scrolling box (seen on the bar list in Arabic). Update these three if you installed them from 1.3.1.

## Fixed in 1.3.1

- **Date range**: a Clear from outside the calendar also ends a half-picked range, so the next click starts a new one and Escape no longer brings the cleared dates back. "Feb 29" typed without a year finds the last leap year.
- **Focus stays in the filter** after Clear and Clear search in all filters, after removing a name in rules, and after unticking a bar list row that is down to 0.
- **Filter pills and dropdown menus** open on the first click after being opened with the keyboard and closed with the mouse.
- **Chrome**: the page scrolls again with the pointer over the bar list, the all-filters pane or an open pill panel. They hold the scroll only when they have more to show.
- **Windows High Contrast**: sliders keep their rail, range and handles, and chosen chips, tiles, swatches, segments and presets show the system highlight.
- **Small screens**: at 320px the year, price and down payment fields stack instead of cutting their values.
- **Builds**: no unused code in budget or the dropdown example, so a Vite project's `tsc -b` passes. The code needs **Tailwind CSS 4.2 or later** (it uses `inset-s-*` and `inset-e-*`), and the docs now say so. With shadcn's `rtl` option on, filter pills' panels stay under their pill.
- **Smaller fixes**: decimal prices in sentence search ("under 30.5k"), its completion after a leading space, Budget's switch from a tiny monthly budget, right-to-left bars and full stops in no results and budget, the selected preset's fill after Retry, the searchable list's fades after Retry, and the cascading dropdown's `popular` default in its doc comment.
- **On the site**: the home page fetches an item page when you point at, focus or touch its tile, not every page as you scroll (about 7 MB less). Item pages are about a quarter smaller. Unknown addresses show a proper "Page not found" page, focus never hides under the header, and the footer fits at 320px.

## New in 1.3

- **Empty states** have a picture, one line and a way on. A search with no match offers the nearest name or "Clear search". The picture is one small file, `public/filters-ui/search.svg`, which the shadcn install saves for you.
- **Searchable list**: the counts stay where they are when the full list opens and its scrollbar appears.
- **On the site**: the notes under each filter are closed rows that open, and the chosen stage option is a filled pill.

## New in 1.2

- **Drag a number.** Under a mouse, the number fields in price range, upper limit, budget and rules show a thin handle. Drag it and the field fills like a slider.
- **Rules** shows which row or group a cross will delete before you press it, and keeps every row's controls on one top line.
- **Budget** is calmer: the picked option has no fill, and nothing that cannot be pressed is blue.
- **Price range and upper limit**: dragging a number field moves the chart's handle too, and the bars it passes rise with it.
- **No results** says what a press will do. Point at a suggestion and its count becomes "Remove" or "Apply".
- **Unavailable options** show the not-allowed cursor, and an unavailable colour shows "0 cars" under the pointer.
- **Filter panel** has a clearer head: a larger "Filters" title, with row values and both Clear links at one size.
- **Faster.** On a slow phone, filter pages answer taps about 0.2 s sooner, a tile tapped early opens up to a second sooner, and the full set keeps up with a dragged handle.

## Global styles in your project

The filters style themselves with Tailwind utilities, which live in `@layer utilities`. CSS outside any layer wins over every layer, so a global reset such as `button { padding: 8px 16px; background: #eee }` repaints the filters. Put resets like that in `@layer base`.

## Run the site

```bash
npm install
npm run dev
```

## Licence

MIT. Use it in anything, paid work included.

Designed and built by [Eugen Eşanu](https://eugenesanu.com).
