# CSS motion index

Extracted from `src/index.css`. Each entry shows the keyframe definition and selectors that directly reference it. Variables and inherited rules may add behavior.

## `ccp-marquee`

```css
0% { transform:translate(0) }
to { transform:translate(-50%) }
```

Direct selectors:

- `.ccp-marquee-track`

## `slideInLeft`

```css
0% { opacity:0; transform:translate(-80px) }
to { opacity:1; transform:translate(0) }
```

Direct selectors:

- `.faq-item`

## `jellyWobble`

```css
0% { transform:scale(1) rotate(0) }
83% { transform:scale(1) rotate(0) }
85% { transform:scale(1.25, 0.75) rotate(-5deg) }
87% { transform:scale(0.75, 1.1) rotate(5deg) }
89% { transform:scale(1.15, 0.85) rotate(-3deg) }
91% { transform:scale(0.9, 1.1) rotate(2deg) }
94% { transform:scale(1.05, 0.95) rotate(-1deg) }
97% { transform:scale(1) rotate(0) }
to { transform:scale(1) rotate(0) }
```

Direct selectors:

- `.question-mark`

## `pop-in`

```css
0% { opacity:0; transform:scale(0.55) translateY(28px) }
55% { opacity:1; transform:scale(1.08) translateY(-6px) }
75% { transform:scale(0.97) translateY(2px) }
to { opacity:1; transform:scale(1) translateY(0) }
```

Direct selectors:

- `.animate-on-load.in-view`
- `.champion-box.in-view`
- `.champion-box--settle.in-view`

## `slide-up-punch`

```css
0% { opacity:0; transform:translateY(40px) scale(0.96) }
60% { opacity:1; transform:translateY(-6px) scale(1.01) }
to { opacity:1; transform:translateY(0) scale(1) }
```

Direct selectors:

- `.animate-slide.in-view`

## `pulse-glow`

```css
0%, to { transform:scale(1) }
50% { transform:scale(1.045) }
```

Direct selectors:


## `yellow-pass`

```css
0% { background-color:#d9d9d9 }
50% { background-color:#ffeb78 }
to { background-color:#d9d9d9 }
```

Direct selectors:

- `.champion-box.in-view`

## `yellow-settle`

```css
0% { background-color:#d9d9d9 }
50% { background-color:#ffeb78 }
to { background-color:#ffeb78 }
```

Direct selectors:

- `.champion-box--settle.in-view`

## `cp-marquee`

```css
to { transform:translateX(calc(-50% - var(--cp-gap) / 2)) }
```

Direct selectors:

- `.cp-marquee-track`
