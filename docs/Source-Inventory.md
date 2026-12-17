# Source inventory

Paths link to the local checkout. Imports and declarations below are extracted from source; dynamic connections and CSS names require reading the file. See [walkthrough](Yugaantar-Architecture.md).

## `src/app/about/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `AboutPage`
- React hooks: none

## `src/app/account/page.tsx`

Profile and account editing.

- Imports: `react`, `next/navigation`, `@/components/AppPageFrame`, `@/components/Button`, `@/lib/cn`, `@/lib/demo-store`
- Declarations: `AccountInner`, `AccountPage`
- React hooks: `useEffect`, `useState`

## `src/app/auth/page.tsx`

Demo sign in and redirect handling.

- Imports: `react`, `next/navigation`, `@/components/Button`, `@/components/home/HeroSection`, `@/lib/cn`, `@/lib/demo-store`
- Declarations: `safeNext`, `AuthInner`, `AuthPage`
- React hooks: `useEffect`, `useRef`, `useState`

## `src/app/contact/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `ContactPage`
- React hooks: none

## `src/app/dashboard/page.tsx`

Account dashboard and personal activity.

- Imports: `react`, `@phosphor-icons/react`, `@/components/AppPageFrame`, `@/components/Button`, `@/data/events.generated.json`, `@/lib/cn`, `@/lib/demo-store`
- Declarations: `EventSummary`, `DashboardPage`
- React hooks: none

## `src/app/dos-and-donts/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `DosAndDontsPage`
- React hooks: none

## [src/app/events/[slug]/page.tsx](<Yugaantar/src/app/events/[slug]/page.tsx>)

Event lookup, metadata, static params and not found handling.

- Imports: `next/navigation`, `@/data/events.generated.json`, `@/components/events/EventDetailView`
- Declarations: `generateStaticParams`, `generateMetadata`, `EventDetailPage`
- React hooks: none

## `src/app/events/page.tsx`

Event list using local event data.

- Imports: `@/data/events.generated.json`, `@/components/events/EventsView`
- Declarations: `EventsPage`
- React hooks: none

## `src/app/globals.css`

Global tokens and utilities.

## `src/app/guidelines/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `GuidelinesPage`
- React hooks: none

## `src/app/layout.tsx`

Root provider, navigation, footer and global overlays.

- Imports: `next`, `@/lib/demo-store`, `@/components/Shell`, `@/components/CartDrawer`
- Declarations: `RootLayout`
- React hooks: none

## `src/app/leaderboard/page.tsx`

Standings and leaderboard scene.

- Imports: `next`, `@/data/leaderboard.generated.json`, `@/components/leaderboard/LeaderboardView`
- Declarations: `LeaderboardPage`
- React hooks: none

## `src/app/map/page.tsx`

Map route wrapper with schedule data and suspense.

- Imports: `react`, `next`, `@/data/schedule.generated.json`, `@/components/map/CampusMapView`
- Declarations: `ScheduleDayInput`, `MapPage`
- React hooks: none

## [src/app/merch/[slug]/page.tsx](<Yugaantar/src/app/merch/[slug]/page.tsx>)

Product lookup, metadata, static params and detail view.

- Imports: `next/navigation`, `next`, `@/data/merch`, `@/components/merch/MerchProductClient`
- Declarations: `generateStaticParams`, `generateMetadata`, `MerchProductPage`
- React hooks: none

## `src/app/merch/orders/page.tsx`

Order history and checkout confirmation.

- Imports: `react`, `@phosphor-icons/react`, `next/navigation`, `@/components/Button`, `@/data/merch`, `@/components/merch/MerchSky`, `@/components/merch/MerchStage`, `@/lib/demo-store`
- Declarations: `OrdersInner`, `MerchOrdersPage`
- React hooks: `useRef`

## `src/app/merch/page.tsx`

Merch catalog and product links.

- Imports: `next`, `@phosphor-icons/react/dist/ssr`, `@/components/Button`, `@/data/merch`, `@/components/merch/MerchSky`, `@/components/merch/MerchStage`
- Declarations: `MerchIndexPage`
- React hooks: none

## `src/app/page.tsx`

Composes home sections and derives counts.

- Imports: `@/data/events.generated.json`, `@/data/schedule.generated.json`, `@/components/home/HeroSection`, `@/components/home/StarNightSection`, `@/components/home/AboutSection`, `@/components/home/FeaturedEventsSection`, `@/components/home/DaysSection`, `@/components/home/ProShowsSection`, `@/components/home/SponsorsSection`, `@/components/home/FaqSection`
- Declarations: `HomePage`
- React hooks: none

## `src/app/pass/page.tsx`

Pass purchase and card view.

- Imports: `react`, `next`, `@/components/pass/PassView`
- Declarations: `PassPage`
- React hooks: none

## `src/app/pass/share/page.tsx`

Seat invitation and sharing view.

- Imports: `react`, `@phosphor-icons/react`, `next/navigation`, `@/components/Button`, `@/components/PageSky`, `@/components/SectionChrome`, `@/lib/demo-store`
- Declarations: `ShareSeatsInner`, `SharePassPage`
- React hooks: `useState`

## `src/app/playercam/page.tsx`

Selfie and player scene.

- Imports: `next`, `@/components/playercam/PlayerCamView`
- Declarations: `PlayerCamPage`
- React hooks: none

## `src/app/privacy/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `PrivacyPage`
- React hooks: none

## `src/app/refunds/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `RefundsPage`
- React hooks: none

## `src/app/report/page.tsx`

Report form and demo submission.

- Imports: `react`, `@phosphor-icons/react`, `next/navigation`, `@/components/AppPageFrame`, `@/components/Button`, `@/data/events.generated.json`, `@/lib/demo-store`
- Declarations: `EventOpt`, `formatReportDate`, `ReportInner`, `ReportPage`
- React hooks: `useState`

## `src/app/schedule/page.tsx`

Schedule day and slot view.

- Imports: `@/data/schedule.generated.json`, `@/components/schedule/ScheduleView`
- Declarations: `SchedulePage`
- React hooks: none

## `src/app/shipping/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `ShippingPage`
- React hooks: none

## `src/app/terms/page.tsx`

Shared information page using InfoDocPage and page data.

- Imports: `@/components/InfoDocPage`
- Declarations: `TermsPage`
- React hooks: none

## `src/app/xp/page.tsx`

Reward catalog and XP view.

- Imports: `next`, `@/data/xp.generated.json`, `@/components/xp/XpView`
- Declarations: `XpPage`
- React hooks: none

## `src/components/AmbientCanvas.tsx`

Seeded stars, fireflies and meteor drawing; canvas sizing and visibility control.

- Imports: `react`
- Declarations: `mulberry32`, `AmbientProps`, `Ambient`, `Sparkles`
- React hooks: `useEffect`, `useRef`

## `src/components/AppPageFrame.tsx`

Shared inner page shell, content sections, back links and sign in gate.

- Imports: `react`, `@phosphor-icons/react`, `@/components/AmbientCanvas`, `@/components/ArtImage`, `@/components/Button`, `@/components/SectionChrome`, `@/lib/cn`
- Declarations: `AppBackLink`, `AppSection`, `SignInGate`, `AppPageFrame`
- React hooks: none

## `src/components/ArtImage.tsx`

Responsive picture helper and width descriptor construction.

- Imports: `react`, `@/data/site`
- Declarations: `buildWidthSrcSet`, `toAvifSrcSet`, `ArtImageProps`, `ArtImage`
- React hooks: none

## `src/components/Button.tsx`

Button and link variants, sizes and shared class rules.

- Imports: `react`, `@phosphor-icons/react`, `next/link`
- Declarations: `buttonClasses`, `ButtonProps`, `Button`, `AppLink`, `NewTabMark`
- React hooks: none

## `src/components/CartDrawer.tsx`

Cart overlay connected to demo cart actions.

- Imports: `react`, `@phosphor-icons/react`, `next/navigation`, `@/lib/demo-store`, `@/data/merch`, `@/components/ArtImage`, `@/components/Button`
- Declarations: `CartDrawer`
- React hooks: `useEffect`, `useState`

## `src/components/InfoDocPage.tsx`

Shared information page rendering and metadata from page data.

- Imports: `react`, `@/components/SectionChrome`, `@/components/PageSky`, `@/data/pages.generated.json`
- Declarations: `InfoSlug`, `decodeHtmlEntities`, `getInfoMetadata`, `InfoDocPage`
- React hooks: none

## `src/components/PageSky.tsx`

Inner page sky, cloud composition and scoped heading entrance.

- Imports: `react`, `@/components/AmbientCanvas`, `@/components/ArtImage`, `@/lib/gsap-helpers`
- Declarations: `PageSkyProps`, `PageSky`
- React hooks: `useLayoutEffect`, `useRef`

## `src/components/SectionChrome.tsx`

Section headings, dates, divider and ordered mask edge.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/lib/gsap-helpers`
- Declarations: `buildBayerMaskUri`, `formatShortDate`, `formatDayHud`, `ArrowChip`, `DitherEdge`, `SectionDivider`, `SectionHeading`
- React hooks: `useEffect`, `useRef`

## `src/components/Shell.tsx`

Navigation, progress, cursor, footer and pass reminder.

- Imports: `@/components/AmbientCanvas`, `react`, `@phosphor-icons/react`, `next/navigation`, `@/data/site`, `@/components/SectionChrome`, `@/lib/demo-store`, `@/lib/gsap-helpers`, `@/components/ArtImage`, `@/components/Button`
- Declarations: `CursorStar`, `RouteProgressLine`, `useAnimatedMount`, `Nav`, `FestPassNudge`, `FooterLogo`, `FooterVenue`, `FooterSocialLinks`, `FooterPolicyLinks`, `Footer`
- React hooks: `useEffect`, `useRef`, `useState`

## `src/components/events/EventDetailView.tsx`

Event facts and registration form linked to demo state.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/lib/demo-store`, `@/components/ArtImage`, `@/components/Button`, `@/components/SectionChrome`, `@/components/PageSky`, `@/lib/date-utils`, `@/lib/venue-map`
- Declarations: `InlineSeg`, `ParsedEventDetail`, `renderInline`, `EventDetailView`
- React hooks: `useState`

## `src/components/events/EventsView.tsx`

Event browsing, category selection and card track.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/components/ArtImage`, `@/components/Button`, `@/components/SectionChrome`, `@/components/PageSky`, `@/lib/date-utils`
- Declarations: `EventSummaryItem`, `EventsView`
- React hooks: `useEffect`, `useRef`, `useState`

## `src/components/home/AboutSection.tsx`

Festival introduction, counts and animated text treatment.

- Imports: `react`, `@/data/site`, `@/components/ArtImage`, `@/components/Button`, `@/components/SectionChrome`, `@/lib/gsap-helpers`
- Declarations: `AboutSection`
- React hooks: `useLayoutEffect`, `useRef`

## `src/components/home/DaysSection.tsx`

Day cards, illustrated landmarks and schedule links.

- Imports: `react`, `@/components/ArtImage`, `@/components/Button`, `@/components/SectionChrome`, `@/lib/gsap-helpers`
- Declarations: `ScheduleDayMeta`, `daySpriteSrcSet`, `DayLandmark`, `DaysSection`
- React hooks: `useLayoutEffect`, `useRef`

## `src/components/home/FaqSection.tsx`

Expandable questions and measured height transitions.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/components/ArtImage`, `@/components/SectionChrome`, `@/lib/gsap-helpers`
- Declarations: `closeDetails`, `FaqSection`
- React hooks: `useLayoutEffect`, `useRef`

## `src/components/home/FeaturedEventsSection.tsx`

Illustrated card gallery and scroll driven track.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/components/ArtImage`, `@/components/Button`, `@/components/AmbientCanvas`, `@/components/SectionChrome`, `@/lib/gsap-helpers`
- Declarations: `FeaturedEventItem`, `entryModeLabel`, `formatPrizeInr`, `FeaturedEventsSection`
- React hooks: `useLayoutEffect`, `useRef`, `useState`

## `src/components/home/HeroSection.tsx`

Layer specifications, art composition, copy and scroll parallax.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/lib/demo-store`, `@/components/ArtImage`, `@/components/Button`, `@/components/AmbientCanvas`, `@/lib/gsap-helpers`
- Declarations: `BoxSpec`, `HeroLayerSpec`, `heroSizes`, `heroSrcSet`, `heroAvifSrcSet`, `posVars`, `HeroLayerPicture`, `CliffPiece`, `HeroIsland`, `HeroCastle`, `HeroBackdrop`, `HeroSection`
- React hooks: `useLayoutEffect`, `useRef`

## `src/components/home/ProShowsSection.tsx`

Show cards, scene motion and fireworks canvas.

- Imports: `react`, `@/data/site`, `@/components/ArtImage`, `@/components/AmbientCanvas`, `@/components/SectionChrome`, `@/lib/fireworks`, `@/lib/gsap-helpers`
- Declarations: `ProShowCardSpec`, `seededRand`, `PixelFireworks`, `ProShowsSection`
- React hooks: `useEffect`, `useLayoutEffect`, `useRef`

## `src/components/home/SponsorsSection.tsx`

Sponsor marks, section heading and sponsor action.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/components/ArtImage`, `@/components/Button`, `@/components/AmbientCanvas`, `@/components/SectionChrome`, `@/lib/gsap-helpers`
- Declarations: `SponsorCta`, `SponsorsSection`
- React hooks: `useLayoutEffect`, `useRef`, `useState`

## `src/components/home/StarNightSection.tsx`

Stage UI, act selection and lighting controller lifecycle.

- Imports: `react`, `react-dom`, `@/data/site`, `@/components/home/mountHouseLights`, `@/components/SectionChrome`
- Declarations: `stillSrcSet`, `StarNightStill`, `StarNightSection`, `cleanup`, `fire`
- React hooks: `useEffect`, `useRef`, `useState`

## `src/components/home/mountHouseLights.ts`

WebGL2 shaders, texture loading, light state and animation controller.

- Imports: `@/lib/gsap-helpers`
- Declarations: `BeamSpec`, `ModeLayout`, `defaultRigState`, `contentRect`, `lineClip`, `loadArtImage`, `compileProgram`, `uploadTex`, `uploadActPair`, `buildNoiseTexture`, `HouseLightsCallbacks`, `HouseLightsController`, `mountHouseLights`, `cleanupDomTweens`, `ensureTicker`
- React hooks: none

## `src/components/leaderboard/LeaderboardView.tsx`

Standings, wheel scene, label transitions and board selection.

- Imports: `react`, `@phosphor-icons/react`, `@/components/ArtImage`, `@/components/PageSky`, `@/lib/gsap-helpers`, `@/lib/demo-store`
- Declarations: `CollegeStanding`, `PlayerStanding`, `BoardRow`, `fitTier`, `WheelTitle`, `CabinPart`, `WheelArt`, `FairgroundBase`, `Cabin`, `PanelLabel`, `FerrisWheelScene`, `RankingsList`, `LeaderboardView`
- React hooks: `useEffect`, `useLayoutEffect`, `useOptimistic`, `useRef`, `useState`

## `src/components/map/CampusMapClient.tsx`

Map interface state, filters, search, time and venue panels.

- Imports: `next/dynamic`, `@phosphor-icons/react`, `next/navigation`, `react`, `@/components/Button`, `@/data/site`, `@/lib/date-utils`, `@/lib/sun-light`, `@/lib/venue-map`, `./CampusMapLeaflet`, `./CampusMapLeaflet`
- Declarations: `RawScheduleSlot`, `RawScheduleDay`, `MapSession`, `GroupId`, `PixelSvg`, `useLocalStore`, `parseSessionTimeRange`, `normalizeQuery`, `syncUrlParams`, `CampusMapClient`, `DayAndTimeBar`, `SessionRow`, `NowList`, `FilterSection`, `MapSearch`, `SearchHit`, `VenueDrawer`
- React hooks: `useCallback`, `useEffect`, `useEffectEvent`, `useMemo`, `useRef`, `useState`, `useSyncExternalStore`

## `src/components/map/CampusMapLeaflet.tsx`

Imperative Leaflet engine, overlays, labels and camera.

- Imports: `leaflet`, `react`, `@/lib/sun-light`
- Declarations: `SpotDisplayState`, `SpotStatus`, `MapStateSnapshot`, `MapEngineHandle`, `StartAtState`, `CampusMapLeafletProps`, `Box`, `Pt`, `CampusMapLeaflet`, `PlacedHit`, `MarkerEntry`, `runLabelLayout`, `Candidate`
- React hooks: `useEffect`, `useEffectEvent`, `useRef`

## `src/components/map/CampusMapView.tsx`

Map route wrapper and schedule adaptation.

- Imports: `next/dynamic`, `react`, `next/navigation`, `@phosphor-icons/react`, `@/components/Button`, `@/data/site`, `@/lib/date-utils`, `@/lib/sun-light`, `@/lib/venue-map`, `./CampusMapLeaflet`, `./CampusMapLeaflet`
- Declarations: `LightState`, `MapViewId`, `NormalizedPlace`, `ScheduleSlotInput`, `ScheduleDayInput`, `ParsedSession`, `GroupKey`, `PixelSvg`, `TickBox`, `useLocalState`, `parseAllSessions`, `updateMapUrl`, `MapSearch`, `Hit`, `SessionRow`, `NowPanel`, `VenueDrawer`, `CampusMapView`
- React hooks: `useEffect`, `useEffectEvent`, `useMemo`, `useRef`, `useState`, `useSyncExternalStore`

## `src/components/merch/MerchProductClient.tsx`

Product controls, view selection and cart actions.

- Imports: `react`, `@phosphor-icons/react`, `@/components/Button`, `@/components/ArtImage`, `@/data/merch`, `@/components/merch/MerchSky`, `@/components/merch/MerchStage`, `@/lib/demo-store`, `@/components/AmbientCanvas`
- Declarations: `highlightBrackets`, `MerchProductClient`, `AmbientStub`
- React hooks: `useEffect`, `useState`

## `src/components/merch/MerchSky.tsx`

Merch atmosphere and orders fireworks.

- Imports: `react`, `@/components/AmbientCanvas`, `@/components/ArtImage`
- Declarations: `DriftingCloud`, `MerchStorefrontSky`, `MerchDetailSky`, `MerchOrdersFireworks`, `Spark`, `Rocket`
- React hooks: `useEffect`, `useRef`

## `src/components/merch/MerchStage.tsx`

Product photo layers, print fit and cylindrical canvas overlay.

- Imports: `react`, `@/components/ArtImage`, `@/data/merch`
- Declarations: `MerchCloudBase`, `MerchNamePrint`, `ViewPhoto`, `MerchThumb`, `MugDinoOverlay`, `BadgeLiveOverlay`, `MerchStage`
- React hooks: `useEffect`, `useLayoutEffect`, `useRef`, `useState`

## `src/components/pass/PassView.tsx`

Pass purchase flow, card visuals, QR and unlock animation.

- Imports: `react`, `@phosphor-icons/react`, `next/navigation`, `qrcode`, `@/components/AmbientCanvas`, `@/components/Button`, `@/data/site`, `@/lib/gsap-helpers`, `@/lib/demo-store`
- Declarations: `PassArtPicture`, `PassAltar`, `useLiveRotatingToken`, `QrMatrixImg`, `QrBlock`, `FestPassCardVisual`, `IdCardVisual`, `UnlockCelebration`, `HolderHeader`, `PassView`
- React hooks: `useEffect`, `useLayoutEffect`, `useRef`, `useState`

## `src/components/playercam/PlayerCamView.tsx`

Selfie interaction and moving illustrated train.

- Imports: `react`, `@phosphor-icons/react`, `@/components/AmbientCanvas`, `@/components/ArtImage`, `@/components/Button`, `@/lib/gsap-helpers`, `@/lib/demo-store`
- Declarations: `SpriteMeta`, `RawSprite`, `PcSprite`, `TrainCar`, `PcCloud`, `PlayerCamView`
- React hooks: `useEffect`, `useRef`, `useState`

## `src/components/schedule/ScheduleView.tsx`

Day selection and schedule slots with event links.

- Imports: `react`, `@phosphor-icons/react`, `@/data/site`, `@/components/ArtImage`, `@/components/Button`, `@/components/SectionChrome`, `@/components/PageSky`, `@/lib/date-utils`, `@/lib/gsap-helpers`
- Declarations: `ScheduleSlot`, `ScheduleDay`, `ScheduleView`
- React hooks: `useEffect`, `useRef`, `useState`

## `src/components/xp/XpView.tsx`

Reward stock, XP redemption and links.

- Imports: `react`, `@phosphor-icons/react`, `@/components/ArtImage`, `@/components/Button`, `@/components/PageSky`, `@/components/SectionChrome`, `@/data/site`, `@/lib/demo-store`
- Declarations: `towerRatio`, `XpTowerArt`, `XpStockItem`, `XpView`
- React hooks: `useLayoutEffect`, `useRef`, `useState`

## `src/data/events.generated.json`

Local data; 23 records.

## `src/data/leaderboard.generated.json`

Local data; keys: standings, top, eventNames.

## `src/data/map.generated.json`

Local data; keys: statesByView, start, graph, placesByView.

## `src/data/merch.ts`

Product specifications, image views and print positions.

- Imports: none
- Declarations: `MerchItemKey`, `MerchSlug`, `MerchViewSpec`, `MerchProduct`, `makeTeeViews`, `getMerchByKey`, `cleanTeeName`
- React hooks: none

## `src/data/pages.generated.json`

Local data; keys: about, contact, guidelines, dos-and-donts, privacy, refunds, shipping, terms.

## `src/data/ponds.json`

Local data; keys: front, top, side.

## `src/data/schedule.generated.json`

Local data; 4 records.

## `src/data/site.ts`

Festival constants, dates and display data.

- Imports: none
- Declarations: `CategoryInfo`, `getCategory`
- React hooks: none

## `src/data/xp.generated.json`

Local data; keys: counterOpen, counterOver, counterStaffed, stock, top.

## `src/lib/cn.ts`

Class name joining helper.

- Imports: none
- Declarations: `cn`
- React hooks: none

## `src/lib/date-utils.ts`

Date formatting and festival date helpers.

- Imports: `@/data/site`
- Declarations: `dayDateIso`, `formatDayShort`, `formatDayLabel`, `formatEntryTeamLabel`, `formatFeeLabel`, `formatEventSchedule`, `totalPrizePool`, `pluralize`, `slotSortMinutes`
- React hooks: none

## `src/lib/demo-store.tsx`

Typed browser demo state and actions, persisted to localStorage.

- Imports: `react`, `@/data/merch`
- Declarations: `DemoUser`, `DemoPass`, `DemoRegistration`, `CartItem`, `MerchOrder`, `XpState`, `DemoReport`, `DemoState`, `DemoContextValue`, `makeCode`, `DemoProvider`, `useDemo`
- React hooks: `useCallback`, `useEffect`, `useMemo`, `useState`

## `src/lib/fireworks.ts`

Reusable particle and fireworks utilities.

- Imports: none
- Declarations: `Particle`, `Rocket`, `makeBurst`, `createFireworksEngine`, `createFrameLoop`
- React hooks: none

## `src/lib/gsap-helpers.ts`

Client plugin registration, scoped reveal and observer helpers.

- Imports: `react`, `gsap`, `gsap/ScrollTrigger`, `gsap/SplitText`, `gsap/Physics2DPlugin`
- Declarations: `getOffscreenObserver`, `useOffscreenPause`, `scrollTriggerOnce`, `formatCounterEl`, `revealWipe`, `countUpNumbers`, `revealSpreadCards`, `splitHeadlineReveal`, `revealStaggerUp`
- React hooks: `useEffect`

## `src/lib/sun-light.ts`

Solar state, normalized map data and graph walking times.

- Imports: `@/data/map.generated.json`, `@/data/ponds.json`, `@/data/site`
- Declarations: `MapViewId`, `LightState`, `PlaceRoom`, `OutlineSpec`, `RawPlace`, `NormalizedPlace`, `ViewPlaces`, `ViewStateArtwork`, `ViewMeta`, `RawMapJson`, `solarElevationDeg`, `findHorizonCrossing`, `sunTimesForDay`, `getSunLightState`, `detectImageFormat`, `normalizeViewPlaces`, `walkMinutesBetween`, `walkMinutesFromStart`, `festDayIsoDate`, `MapSpot`
- React hooks: none

## `src/lib/venue-map.ts`

Maps venue text aliases to map links.

- Imports: none
- Declarations: `resolveVenueIds`, `venueMapHref`
- React hooks: none

## `src/styles/yugaantar.css`

Minified scene rules, media queries and keyframes. Imported by globals.css.

Selector families (class names):

- `QIBj6q_className`: `QIBj6q_className`
- `QIBj6q_variable`: `QIBj6q_variable`
- `S2JriW_className`: `S2JriW_className`
- `S2JriW_variable`: `S2JriW_variable`
- `about`: `about-border`, `about-frame`, `about-grid`, `about-link`
- `ai`: `ai`, `ai-bell-body`, `ai-bell-clapper`, `ai-copy-sheets`, `ai-copy-check`, `ai-check`, `ai-x`, `ai-sign-out-arrow`, `ai-sign-out`, `ai-envelope`, `ai-envelope-flap`, `ai-envelope-pocket`
- `app`: `app-sky`, `app-blocks`, `app-sign-in-title`, `app-sign-in-col`, `app-google`
- `avif`: `avif`
- `balance`: `balance`
- `bell`: `bell-panel`
- `caret`: `caret`
- `cm`: `cm-art`, `cm-closed`, `cm-closed-tag`, `cm-outline`, `cm-outline-case`, `cm-outline-line`, `cm-label-icon`, `cm-hit-icon`, `cm-mark-icon`, `cm-hit`, `cm-leader`, `cm-leader-case`, `cm-leader-line`, `cm-label`, `cm-way-name`, `cm-label-line`, `cm-label-sub`, `cm-pin`, `cm-dot`, `cm-gate-no`, `cm-bob`, `cm-way`, `cm-way-pin`, `cm-way-edge`, `cm-way-rim`, `cm-way-core`, `cm-frame`, `cm-pond`, `cm-streaks`, `cm-here`
- `css`: `css`
- `cursor`: `cursor-star`
- `day`: `day-land-frames`, `day-land`
- `days`: `days-section`, `days-map`, `days-stage`, `days-land`, `days-ground`, `days-card`
- `ev`: `ev-isle-glow`, `ev-bar`, `ev-chips`, `ev-group`, `ev-isle`, `ev-row`
- `event`: `event-entry-bar`
- `faq`: `faq-caret`
- `font`: `font-gate`, `font-display`, `font-hud`
- `fq`: `fq-bubble`
- `ft`: `ft`, `ft-logo`, `ft-stars`
- `fw`: `fw`, `fw-scene`, `fw-stars`, `fw-ride`, `fw-dot`, `fw-sparkle`, `fw-rotor`, `fw-cabin`, `fw-rider`, `fw-stand`, `fw-layer`, `fw-seat`, `fw-fair`, `fw-labels`, `fw-label`, `fw-panel`, `fw-subtitle`, `fw-rank`, `fw-title`, `fw-word`, `fw-value`, `fw-num`, `fw-tick`, `fw-final`, `fw-none`, `fw-you`
- `fx`: `fx-section`, `fx-sky`, `fx-stage`, `fx-window`, `fx-item`, `fx-progress`, `fx-card`, `fx-cta`, `fx-blurb`, `fx-tagline`, `fx-far`, `fx-sp`, `fx-mid`, `fx-high`, `fx-moon`, `fx-loft`, `fx-loft-sp`, `fx-loft-s`, `fx-loft-m`, `fx-loft-l`, `fx-loft-lift`, `fx-near`, `fx-moon-disc`, `fx-moon-glow`, `fx-drift`, `fx-fill`, `fx-art`, `fx-lift`, `fx-track`
- `group`: `group`
- `hero`: `hero`, `hero-moon`, `hero-pin`, `hero-logo`, `hero-stage`, `hero-sparkle`, `hero-cloud`
- `hp`: `hp-at`, `hp-flock`, `hp-lift`, `hp-flip`, `hp-star`, `hp-tall`, `hp-moon`, `hp-moon-in`, `hp-far`, `hp-lake`, `hp-lake-top`, `hp-mirror`, `hp-castle`, `hp-land`, `hp-fall`, `hp-water`, `hp-refl`, `hp-fall-air`, `hp-cliff`, `hp-grass`, `hp-base`, `hp-rules`, `hp-copy`, `hp-line`, `hp-actions`, `hp-tail`, `hp-flower`, `hp-hair`, `hp-petal`, `hp-bird`, `hp-tree`, `hp-lake-petal`, `hp-logo`, `hp-kicker`, `hp-rule`, `hp-diamond`, `hp-meta`, `hp-day-in`, `hp-mid`, `hp-side`, `hp-in`, `hp-sky`, `hp-near`
- `icon`: `icon-swap`
- `id`: `id-stage`, `id-card`, `id-card-head`, `id-card-name`
- `is`: `is-entering`, `is-routed`, `is-active`, `is-static`, `is-first`, `is-strong`, `is-empty`, `is-on`, `is-cur`, `is-preview`, `is-detail`, `is-out`, `is-hidden`, `is-culled`, `is-open`, `is-end`, `is-hot`, `is-done`, `is-off`, `is-turning`, `is-breathing`
- `island`: `island-bob`
- `lb`: `lb-title`, `lb-bar`, `lb-panels`, `lb-page`, `lb-head`, `lb-boards`, `lb-row`, `lb-apart`, `lb-rank`, `lb-you`, `lb-score`, `lb-scores`, `lb-place`, `lb-roll`
- `leaflet`: `leaflet-container`, `leaflet-cm-closed-tag-pane`
- `lift`: `lift`
- `loading`: `loading-note`
- `logo`: `logo-shine`
- `menu`: `menu-art`
- `merch`: `merch-box`, `merch-frame`, `merch-face`, `merch-stage`, `merch-face-off`, `merch-flipper`, `merch-face-back`, `merch-photo`, `merch-overlay`, `merch-name`, `merch-cloud`, `merch-cast`, `merch-glow`, `merch-sheet`, `merch-scrim`, `merch-line`, `merch-paid-item`, `merch-paid-stamp`, `merch-zoom`, `merch-backdrop`, `merch-index`, `merch-thumb`, `merch-breathe`, `merch-lanes`, `merch-cross`, `merch-meteor`, `merch-fireworks`
- `mp`: `mp`, `mp-stage`, `mp-map`, `mp-leaflet`, `mp-free`, `mp-rest`, `mp-sky`, `mp-preview`, `mp-view`, `mp-laptop`, `mp-phone`, `mp-btn`, `mp-sq`, `mp-go`, `mp-title`, `mp-hud`, `mp-mini`, `mp-empty`, `mp-top`, `mp-bar`, `mp-filters`, `mp-off`, `mp-search`, `mp-search-box`, `mp-results`, `mp-result`, `mp-r-miss`, `mp-r-name`, `mp-r-sub`, `mp-row-sub`, `mp-when`, `mp-days`, `mp-views`, `mp-times`, `mp-day`, `mp-live`, `mp-live-dot`, `mp-time`, `mp-time-name`, `mp-venue`, `mp-buttons`, `mp-note`, `mp-sheet`, `mp-now`, `mp-now-top`, `mp-grab`, `mp-now-head`, `mp-now-title`, `mp-group`, `mp-tabs`, `mp-count`, `mp-next`, `mp-next-tag`, `mp-next-name`, `mp-next-sub`, `mp-now-body`, `mp-rows`, `mp-vrows`, `mp-plan`, `mp-row`, `mp-row-main`, `mp-row-name`, `mp-row-time`, `mp-row-arrow`, `mp-sub-head`, `mp-walk`, `mp-clash`, `mp-panel`, `mp-scrim`, `mp-panel-head`, `mp-panel-scroll`, `mp-panel-now`, `mp-filters-body`, `mp-bulk`, `mp-cell`, `mp-tile`, `mp-cell-name`, `mp-cell-count`, `mp-tick`, `mp-box`, `mp-venue-head`, `mp-venue-title`, `mp-venue-body`, `mp-track`, `mp-venue-foot`, `mp-tour`, `mp-tour-mid`, `mp-pips`, `mp-venue-rows`
- `nav`: `nav-bar`, `nav-clear`, `nav-hidden`
- `note`: `note`, `note-pin`, `note-caret`
- `org`: `org`
- `paper`: `paper`
- `pass`: `pass-nudge`, `pass-page`, `pass-card`, `pass-card-frame`, `pass-card-sheen`, `pass-card-body`, `pass-card-tier`, `pass-card-name`, `pass-card-college`, `pass-card-qr`, `pass-card-qr-note`, `pass-card-qr-img`, `pass-card-timer`, `pass-card-timer-bar`, `pass-card-timer-fill`, `pass-card-timer-label`, `pass-card-flash`, `pass-glow`, `pass-rays`, `pass-aura`, `pass-burst`, `pass-altar`, `pass-altar-chest`, `pass-chest-open`, `pass-altar-pedestal`, `pass-vault-art`, `pass-unlock`, `pass-unlock-bg`, `pass-unlock-stage`, `pass-sparks`, `pass-unlock-card`, `pass-unlock-label`, `pass-unlock-skip`, `pass-vault`, `pass-tilt`, `pass-card-control`, `pass-dim`, `pass-close`, `pass-nudge-chest`, `pass-upgrade-chest`, `pass-screen`, `pass-frame`, `pass-stage`, `pass-stage-art`, `pass-strip`, `pass-strip-label`, `pass-strip-value`, `pass-bar`, `pass-head`, `pass-title`, `pass-price`, `pass-action`, `pass-status`, `pass-message`, `pass-sale`, `pass-options`, `pass-after`, `pass-who`, `pass-pay`, `pass-terms`, `pass-row`, `pass-rows`, `pass-below`, `pass-profile-link`, `pass-held`, `pass-uses`, `pass-tip`, `pass-holder`, `pass-holder-number`, `pass-holder-number-label`, `pass-bob`, `pass-panel`, `pass-id`, `pass-upgrade`, `pass-upgrade-price`, `pass-upgrade-adds`
- `pc`: `pc`, `pc-bar`, `pc-column`, `pc-inset`, `pc-scene`, `pc-stage`, `pc-stars`, `pc-cloud`, `pc-isle`, `pc-melt`, `pc-art`, `pc-glow`, `pc-wheels`, `pc-wheel`, `pc-door`, `pc-words`, `pc-title`, `pc-lead`, `pc-train-column`, `pc-line`, `pc-line-leaving`, `pc-cloud-bank`, `pc-cloud-wisp`, `pc-stage-title`, `pc-stage-switch`, `pc-track`, `pc-set`, `pc-sky`, `pc-window`, `pc-face`, `pc-side`, `pc-say`, `pc-ticks`, `pc-tick-label`, `pc-do`, `pc-on-sky`, `pc-banks`, `pc-bank`, `pc-isle-a`, `pc-isle-b`, `pc-bridge`, `pc-blind`, `pc-crane`, `pc-swing`, `pc-rumble`, `pc-arrive`, `pc-lean`, `pc-flutter`, `pc-dangle`, `pc-switch`, `pc-tools`, `pc-highlights`, `pc-pickers`, `pc-stop`, `pc-bar-cells`, `pc-upload-tray`, `pc-gallery`, `pc-day`, `pc-day-title`, `pc-empty`, `pc-tiles`, `pc-tile`, `pc-tile-shape`, `pc-tile-open`, `pc-actions`, `pc-action`, `pc-tile-note`, `pc-tile-tick`, `pc-select-bar`, `pc-select-inner`, `pc-select-head`, `pc-photo-viewer`, `pc-viewer-head`, `pc-viewer-close`, `pc-viewer-title`, `pc-viewer-album`, `pc-viewer-moves`, `pc-viewer-photo`, `pc-viewer-previous`, `pc-viewer-next`, `pc-viewer-bar`, `pc-sheet-foot`, `pc-wait`, `pc-sheet`, `pc-sheet-body`, `pc-field`, `pc-rows`, `pc-row`, `pc-row-note`, `pc-upload-drop`, `pc-meter`, `pc-taker`
- `pg`: `pg-crumb`, `pg-eyebrow`, `pg-title`, `pg-lead`, `pg-aside`, `pg-sky`, `pg-stars`, `pg-sky-aside`, `pg-open`, `pg-cloud`, `pg-near`, `pg-far`, `pg-moon`
- `pixel`: `pixel-theme`, `pixel-bevel`, `pixel-bevel-sm`, `pixel-round`, `pixel-button`
- `press`: `press`
- `ps`: `ps-section`, `ps-mist`, `ps-glow`, `ps-glow-cyan`, `ps-glow-moon`, `ps-beam`, `ps-beam-l`, `ps-beam-r`, `ps-spot`, `ps-fall`, `ps-isl`, `ps-fire`, `ps-card`, `ps-photo`
- `px`: `px-star`
- `quest`: `quest-card`
- `route`: `route-line`
- `sc`: `sc-bar`, `sc-stage`, `sc-stage-land`, `sc-stage-ground`, `sc-head-in`, `sc-head`
- `scroll`: `scroll-shade`, `scroll-shade-y`
- `section`: `section-check`, `section-y`
- `show`: `show-closed`
- `signpost`: `signpost`
- `site`: `site-menu`
- `sn`: `sn-section`, `sn-stage`, `sn-canvas`, `sn-name`, `sn-pick`, `sn-swap`, `sn-bar`, `sn-fill`, `sn-rot`, `sn-rot-i`, `sn-still`
- `sp`: `sp-section`, `sp-sky`, `sp-scene`, `sp-ground`, `sp-hills`, `sp-mail`, `sp-wing`, `sp-post`, `sp-gutter-posts`, `sp-face`, `sp-slots`, `sp-lamp-glow`, `sp-live`
- `tilt`: `tilt`
- `under`: `under-nav`
- `underline`: `underline-draw`
- `w3`: `w3`
- `webp`: `webp`
- `woff2`: `woff2`
