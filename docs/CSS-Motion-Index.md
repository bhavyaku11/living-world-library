# CSS motion index

Extracted from `src/styles/yugaantar.css`. Each entry shows the keyframe definition and selectors that directly reference it. Variables and inherited rules may add behavior.

## `ai-ring`

```css
14% { transform:rotate(16deg) }
30% { transform:rotate(-13deg) }
46% { transform:rotate(9deg) }
62% { transform:rotate(-5deg) }
78% { transform:rotate(2deg) }
```

Direct selectors:

- `.pixel-theme [data-play]>.ai-bell-body`
- `.pixel-theme [data-play]>.ai-bell-clapper`

## `ai-copy-out`

```css
0% { opacity:1 }
to { transform:scale(.6) }
```

Direct selectors:

- `.pixel-theme [data-state=copied]>.ai-copy-sheets`

## `ai-copy-in`

```css
0% { opacity:0; transform:scale(.6) }
```

Direct selectors:

- `.pixel-theme [data-state=uncopied]>.ai-copy-sheets`

## `ai-fade-out`

```css
0% { visibility:visible }
to { visibility:visible; opacity:0 }
```

Direct selectors:

- `.pixel-theme [data-state=uncopied]>.ai-copy-check`

## `ai-draw`

```css
0% { stroke-dashoffset:1px }
```

Direct selectors:

- `.pixel-theme [data-state=copied]>.ai-copy-check`
- `.pixel-theme .ai-check`

## `ai-turn`

```css
to { transform:rotate(90deg) }
```

Direct selectors:

- `.pixel-theme .ai-x[data-play]`

## `ai-pocket`

```css
0%,to { visibility:visible }
```

Direct selectors:

- `.pixel-theme [data-play]>.ai-envelope-pocket`

## `ai-flap`

```css
0% { animation-timing-function:var(--ease-std); transform:scaleY(1) }
30% { transform:scaleY(-.7) }
45% { animation-timing-function:cubic-bezier(.5,0,.3,1); transform:scaleY(-.7) }
```

Direct selectors:

- `.pixel-theme [data-play]>.ai-envelope-flap`

## `ai-send`

```css
0% { animation-timing-function:cubic-bezier(.55,0,1,.45); transform:translateY(0) }
40% { transform:translateY(var(--ai-rise,-300px)); animation-timing-function:var(--ease-decel) }
```

Direct selectors:

- `.pixel-theme .ai-envelope[data-play]`

## `ev-drop`

```css
0% { opacity:0; translate:0 -24px }
```

Direct selectors:

- `.pixel-theme .ev-group[data-in] .ev-isle`

## `ev-rise`

```css
0% { opacity:0; translate:0 12px }
```

Direct selectors:

- `.pixel-theme .ev-group[data-in] .ev-row`

## `logo-shine`

```css
24%,to { translate:18.4615% }
```

Direct selectors:

- `.pixel-theme .logo-shine:before`

## `hero-falls`

```css
to { translate:0 var(--tile) }
```

Direct selectors:

- `.pixel-theme .hp-water:before`

## `hero-tail-swish`

```css
0%,22%,44%,71%,86%,to { animation-timing-function:cubic-bezier(.3,0,.2,1); rotate:0deg }
7% { animation-timing-function:cubic-bezier(.4,0,.6,1); rotate:-13deg }
11% { animation-timing-function:cubic-bezier(.3,0,.2,1); rotate:-5deg }
15% { animation-timing-function:cubic-bezier(.5,0,.7,1); rotate:-15deg }
52% { animation-timing-function:cubic-bezier(.4,0,.6,1); rotate:-8deg }
58% { animation-timing-function:cubic-bezier(.5,0,.75,1); rotate:-17deg }
90% { animation-timing-function:cubic-bezier(.5,0,.7,1); rotate:4deg }
```

Direct selectors:

- `.pixel-theme .hp-tail`

## `hero-wind-lean`

```css
0%,60%,72%,to { rotate:0deg }
10% { rotate:calc(var(--lean) * .15) }
18% { rotate:calc(var(--lean) * .6) }
24% { rotate:var(--lean) }
28% { rotate:calc(var(--lean) * .7) }
31% { rotate:calc(var(--lean) * .95) }
36% { rotate:calc(var(--lean) * .4) }
44% { rotate:calc(var(--lean) * -.15) }
52% { rotate:calc(var(--lean) * .1) }
76% { rotate:calc(var(--lean) * .45) }
80% { rotate:calc(var(--lean) * .25) }
84% { rotate:calc(var(--lean) * .55) }
92% { rotate:calc(var(--lean) * -.1) }
```

Direct selectors:

- `.pixel-theme .hp-flower`

## `hero-wind-skew`

```css
0%,60%,72%,to { transform:none }
10% { transform:skew(1deg) }
18% { transform:skew(3.5deg) }
24% { transform:skew(5.5deg) }
28% { transform:skew(4deg) }
31% { transform:skew(5deg) }
36% { transform:skew(2deg) }
44% { transform:skew(-1deg) }
52% { transform:skew(.5deg) }
76% { transform:skew(2.5deg) }
80% { transform:skew(1.5deg) }
84% { transform:skew(3.5deg) }
92% { transform:skew(-.5deg) }
```

Direct selectors:

- `.pixel-theme .hp-hair`

## `hero-petal`

```css
0% { opacity:0; translate:0 }
8%,70% { opacity:1 }
to { translate:calc(var(--dx) * var(--w) * var(--u) / -100) calc(var(--dy) * var(--w) * var(--u) / 100); opacity:0 }
```

Direct selectors:

- `.pixel-theme .hp-petal`

## `hero-petal-sway`

```css
0% { translate:-160%; rotate:-30deg }
to { translate:160%; rotate:40deg }
```

Direct selectors:

- `.pixel-theme .hp-petal i`

## `hero-flap`

```css
0% { background-position-x:0 }
4% { background-position-x:33.333% }
8% { background-position-x:66.667% }
12% { background-position-x:100% }
16% { background-position-x:66.667% }
20% { background-position-x:33.333% }
24% { background-position-x:0 }
28% { background-position-x:33.333% }
32% { background-position-x:66.667% }
36% { background-position-x:100% }
40% { background-position-x:66.667% }
44% { background-position-x:33.333% }
48% { background-position-x:0 }
52% { background-position-x:33.333% }
56% { background-position-x:66.667% }
60% { background-position-x:100% }
64% { background-position-x:66.667% }
68% { background-position-x:33.333% }
72%,to { background-position-x:66.667% }
```

Direct selectors:

- `.pixel-theme .hp-bird:before`

## `hero-bird-drift`

```css
0% { translate:calc(-3 * var(--u)) calc(-2 * var(--u)) }
to { translate:calc(3 * var(--u)) calc(2 * var(--u)) }
```

Direct selectors:

- `.pixel-theme .hp-bird`

## `hero-flock`

```css
0% { opacity:0; translate:0 }
2% { opacity:1 }
46% { opacity:1; translate:128vw 2vh }
47%,to { opacity:0; translate:128vw 2vh }
```

Direct selectors:

- `.pixel-theme .hp-flock`

## `hp-logo`

```css
0% { opacity:0; translate:0 22px; scale:.96 }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-logo`

## `hp-rule`

```css
0% { scale:0 1 }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-rule`

## `hp-diamond`

```css
0% { rotate:-90deg; scale:0 }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-diamond`

## `hp-line`

```css
0% { opacity:0; letter-spacing:.5em; translate:0 10px }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-line`

## `hp-rise-10`

```css
0% { opacity:0; translate:0 10px }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-kicker`

## `hp-rise-12`

```css
0% { opacity:0; translate:0 12px }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-meta`
- `[data-fonts] .pixel-theme .hp-day-in`

## `hp-rise-36`

```css
0% { opacity:0; translate:0 36px }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-mid .hp-at:not(.hp-sky) .hp-in`
- `[data-fonts] .pixel-theme .hp-side .hp-in`

## `hp-rise-40`

```css
0% { opacity:0; translate:0 40px }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-moon-in`

## `hp-drift`

```css
0% { opacity:0; translate:var(--dx) 0 }
```

Direct selectors:

- `[data-fonts] .pixel-theme :is(.hp-mid,.hp-side) .hp-in`

## `hp-near`

```css
0% { translate:0 30px }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-near .hp-in`

## `hp-fade`

```css
0% { opacity:0 }
```

Direct selectors:

- `[data-fonts] .pixel-theme .hp-mirror`

## `mp-fade`

```css
0% { opacity:0; transform:translateY(6px) }
```

Direct selectors:

- `.pixel-theme .mp-venue-title:not([data-dir="0"])`

## `mp-from-right`

```css
0% { opacity:0; transform:translate(48px) }
```

Direct selectors:

- `.pixel-theme .mp-venue-rows[data-dir="1"]`

## `mp-from-left`

```css
0% { opacity:0; transform:translate(-48px) }
```

Direct selectors:

- `.pixel-theme .mp-venue-rows[data-dir="-1"]`

## `cm-outline-pulse`

```css
50% { opacity:.3 }
```

Direct selectors:

- `.pixel-theme .mp .cm-outline`

## `cm-bob`

```css
25% { transform:translateY(-2px) }
50% { transform:translateY(-4px) }
75% { transform:translateY(-2px) }
```

Direct selectors:

- `.pixel-theme .mp .cm-bob`

## `pc-rumble`

```css
6%,47%,54% { translate:0 -1px }
10%,50%,58% { translate:0 }
```

Direct selectors:

- `.pc-rumble`

## `pc-lean`

```css
50% { rotate:-1deg }
```

Direct selectors:

- `.pc-lean`

## `pc-flutter`

```css
25% { rotate:-2deg; scale:1.02 1 }
50% { rotate:-3deg; scale:.97 1 }
75% { rotate:2deg; scale:.96 1 }
```

Direct selectors:

- `.pc-flutter`

## `pc-dangle`

```css
0% { animation-timing-function:cubic-bezier(.61,1,.88,1); rotate:0deg }
25% { animation-timing-function:cubic-bezier(.37,0,.63,1); rotate:2.5deg }
75% { animation-timing-function:cubic-bezier(.12,0,.39,0); rotate:-2.5deg }
to { rotate:0deg }
```

Direct selectors:

- `.pc-dangle`

## `pc-breathe`

```css
50% { opacity:1 }
```

Direct selectors:

- `.pc-glow[data-glow=moon]`

## `pc-dim`

```css
50% { opacity:.7 }
```

Direct selectors:

- `.pc-glow[data-glow^=hole]`

## `pc-flicker`

```css
8% { opacity:.75 }
12% { opacity:.95 }
41% { opacity:.85 }
44% { opacity:.6 }
48% { opacity:.9 }
74% { opacity:.8 }
```

Direct selectors:

- `.pc-glow:is([data-glow=lamp],[data-glow=platform-lamp])`
- `.pc-bridge:before`
- `.pc-bridge:after`

## `pc-bob`

```css
50% { translate:0 -3px }
```

Direct selectors:

- `.pc-isle`

## `merch-fade`

```css
0% { opacity:0 }
```

Direct selectors:

- `.pixel-theme .merch-scrim`
- `.pixel-theme .merch-scrim[data-closing]`

## `merch-rise`

```css
0% { opacity:0; transform:translateY(10px) }
```

Direct selectors:

- `.pixel-theme .merch-sheet:not([data-closing]) .merch-line`

## `merch-sheet-in`

```css
0% { transform:translate(100%) }
```

Direct selectors:

- `.pixel-theme .merch-sheet`

## `merch-sheet-out`

```css
to { transform:translate(100%) }
```

Direct selectors:

- `.pixel-theme .merch-sheet[data-closing]`

## `merch-drop`

```css
0% { opacity:0; transform:translateY(-24px)rotate(-8deg)scale(.9) }
40% { opacity:1 }
```

Direct selectors:

- `.pixel-theme .merch-paid-item`

## `merch-stamp`

```css
0% { opacity:0; transform:scale(1.6)rotate(-12deg) }
```

Direct selectors:

- `.pixel-theme .merch-paid-stamp`

## `sn-still-in`

```css
0% { opacity:0 }
```

Direct selectors:

- `.pixel-theme .sn-still`

## `ps-breathe`

```css
0%,to { opacity:.45 }
50% { opacity:1 }
```

Direct selectors:

- `.pixel-theme .ps-glow`

## `ps-falls`

```css
to { translate:0 127.1cqw }
```

Direct selectors:

- `.pixel-theme .ps-fall:before`

## `ps-sway-l`

```css
0%,to { transform:skew(-3deg) }
50% { transform:skew(9deg) }
```

Direct selectors:

- `.pixel-theme .ps-beam`

## `ps-sway-r`

```css
0%,to { transform:skew(3deg) }
50% { transform:skew(-9deg) }
```

Direct selectors:

- `.pixel-theme .ps-beam-r`

## `ps-flicker`

```css
0%,to { opacity:.55 }
7% { opacity:.2 }
9% { opacity:.6 }
11% { opacity:.3 }
13% { opacity:.55 }
48% { opacity:.35 }
50% { opacity:.55 }
77% { opacity:.25 }
79% { opacity:.55 }
```

Direct selectors:

- `.pixel-theme .ps-spot`

## `sp-breathe`

```css
0%,to { opacity:.5 }
50% { opacity:1 }
```

Direct selectors:

- `.pixel-theme .sp-lamp-glow`

## `fx-breathe`

```css
0%,to { opacity:.55 }
50% { opacity:1 }
```

Direct selectors:

- `.pixel-theme .fx-moon-glow`

## `fx-drift`

```css
0% { translate:-1.5% }
to { translate:1.5% }
```

Direct selectors:

- `.pixel-theme .fx-drift`

## `hero-sway`

```css
0% { translate:-18% }
to { translate:18% }
```

Direct selectors:

- `.pixel-theme .hero-cloud`

## `hero-twinkle`

```css
0%,to { opacity:1; transform:scale(1) }
50% { opacity:.35; transform:scale(.7) }
```

Direct selectors:

- `.pixel-theme .hero-sparkle`

## `hero-bob`

```css
0%,to { translate:0 }
50% { translate:0 -2.2% }
```

Direct selectors:

- `.pixel-theme .island-bob`

## `caret-flash`

```css
0%,49% { opacity:1 }
50%,to { opacity:0 }
```

Direct selectors:

- `.pixel-theme .caret`

## `sheet-in`

```css
0% { opacity:0; translate:0 -8px }
```

Direct selectors:

- `.pixel-theme .bell-panel[data-open]`

## `menu-unfold`

```css
0% { opacity:0; transform:perspective(600px)rotateX(-14deg)translateY(-4px)scale(.98) }
```

Direct selectors:


## `note-in`

```css
0% { opacity:0 }
```

Direct selectors:

- `.pixel-theme .loading-note`

## `pop`

```css
0% { transform:scale(.8) }
60% { transform:scale(1.08) }
```

Direct selectors:


## `flinch`

```css
33% { transform:rotate(-12deg) }
66% { transform:rotate(8deg) }
```

Direct selectors:


## `merch-breathe`

```css
0%,to { opacity:.55 }
50% { opacity:1 }
```

Direct selectors:

- `.pixel-theme .merch-breathe:before`

## `merch-cross`

```css
0% { translate:-100% }
to { translate:100cqw }
```

Direct selectors:

- `.pixel-theme .merch-cross`

## `app-rise`

```css
0% { opacity:0; transform:translateY(12px) }
```

Direct selectors:

- `.pixel-theme .app-blocks>*`

## `pass-drain`

```css
0% { transform:scaleX(1) }
to { transform:scaleX(0) }
```

Direct selectors:

- `.pass-card-timer-fill`

## `pass-turn`

```css
to { rotate:360deg }
```

Direct selectors:

- `.pass-rays.is-turning`

## `pass-bob`

```css
50% { translate:0 -6px }
```

Direct selectors:

- `.pass-bob`

## `pass-breathe`

```css
50% { opacity:.7; scale:.94 }
```

Direct selectors:

- `.pass-aura.is-breathing`

## `pass-fade`

```css
0% { opacity:0 }
```

Direct selectors:

- `.pass-dim`
- `.pass-close`

## `pass-wobble`

```css
0%,16%,to { translate:0; rotate:0deg }
4% { translate:0 -3px; rotate:-7deg }
8% { translate:0 -4px; rotate:6deg }
12% { translate:0 -2px; rotate:-4deg }
```

Direct selectors:

- `.pass-nudge-chest img`
- `.pass-upgrade-chest img`

## `pass-rise`

```css
0% { opacity:0; transform:translateY(16px) }
```

Direct selectors:

- `.pass-panel`

## `pc-fade-in`

```css
0% { opacity:0 }
```

Direct selectors:

- `.pc-photo-viewer`

## `pc-bar-in`

```css
0% { opacity:0; translate:0 .5rem }
```

Direct selectors:

- `.pc-select-bar`

## `day-land-loop`

```css
to { transform:translate(-100%) }
```

Direct selectors:

- `.pixel-theme .day-land-frames`

## `day-land-glint`

```css
0%,58%,72.5%,to { transform:none }
40% { transform:translate(-8.33333%) }
42% { transform:translate(-16.6667%) }
44% { transform:translate(-25%) }
46% { transform:translate(-33.3333%) }
48% { transform:translate(-41.6667%) }
50% { transform:translate(-50%) }
52% { transform:translate(-58.3333%) }
54% { transform:translate(-66.6667%) }
56% { transform:translate(-75%) }
65%,70% { transform:translate(-83.3333%) }
67.5% { transform:translate(-91.6667%) }
```

Direct selectors:

- `.pixel-theme .day-land[data-land=trophy] .day-land-frames`

## `sc-head-in`

```css
0% { opacity:0; translate:0 8px }
```

Direct selectors:

- `.pixel-theme .sc-head-in`
