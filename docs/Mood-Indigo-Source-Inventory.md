# Mood Indigo source inventory

Generated from the local checkout. Imports, declarations, hooks and literal art paths are extracted mechanically. Dynamic paths and CSS utilities can require source inspection.

## `src/App.jsx`

Route table, navigation, auth modal, pending registration redirects and CCP guards.

- Imports: `react`, `react-router-dom`, `lucide-react`, `./components/Navbar`, `./components/AuthModal`, `./pages/Home/HomePage`, `./pages/Accommodation/AccommodationPage`, `./pages/Competitions/CompetitionsPage`, `./pages/Competitions/GenreDetailPage`, `./pages/Multicities/MulticitiesPage`, `./pages/MICreator/MICreatorPage`, `./pages/PR/PRPage`, `./pages/CL/CLPage`, `./pages/IAP/IAPPage`, `./pages/CCP/CcpLayout`, `./pages/CCP/CcpHomePage`, `./pages/CCP/CcpProfilePage`, `./pages/CCP/CcpLeaderboardPage`, `./pages/CCP/CcpRewardsPage`, `./pages/CCP/CcpInfoPage`, `./pages/CCP/CcpCommunityPage`, `./pages/CCP/CcpTasksPage`, `./data/mockSession`
- Functions: `App`
- Hooks: `useEffect`, `useLocation`, `useNavigate`, `useState`
- Runtime: `sessionStorage`
- Literal assets: none

## `src/components/AuthModal.jsx`

Registration and welcome overlays, form state and demo session handoff.

- Imports: `react`, `react-router-dom`, `lucide-react`, `../data/avatars`, `../data/mockSession`
- Functions: `StepShell`, `lookupPincode`, `StepAboutYou`, `StepCollege`, `StepAvatar`, `WelcomeModal`, `AuthModal`
- Hooks: `useEffect`, `useMemo`, `useNavigate`, `useState`
- Runtime: `localStorage`
- Literal assets: `/assets/registrationbg-a2MQ4gf1.webp`

## `src/components/Navbar.jsx`

Desktop navigation, register action and responsive menu composition.

- Imports: `react-router-dom`, `./StaggeredMenu`, `../data/avatars`
- Functions: `Navbar`
- Hooks: `useLocation`, `useNavigate`
- Runtime: none
- Literal assets: none

## `src/components/StaggeredMenu.jsx`

Layered slide menu with GSAP timelines, icon and label motion.

- Imports: `react`, `react-router-dom`, `gsap`
- Functions: `StaggeredMenu`
- Hooks: `useCallback`, `useEffect`, `useLayoutEffect`, `useRef`, `useState`
- Runtime: `gsap`
- Literal assets: none

## `src/data/avatars.js`

Avatar lookup and generated initials fallback.

- Imports: none
- Functions: `resolveAvatar`, `getInitialsSvg`
- Hooks: none
- Runtime: none
- Literal assets: `/assets/avatar1-DsJ_x7g3.png`, `/assets/avatar2-DQk9AH9R.png`, `/assets/avatar3-DxVeGpEY.png`, `/assets/avatar4-CYARZ0AW.png`, `/assets/avatar5-ByljAoKX.png`, `/assets/avatar6-hh_F68TA.png`, `/assets/avatar7-DxTy_2TX.png`, `/assets/avatar8-BXt8Mnhz.png`, `/assets/avatar9-Dsme7qnT.png`, `/assets/avatar10-CgJ5nKBE.png`, `/assets/avatar11-BKU7kXGg.png`, `/assets/avatar12-JCDmLNeA.png`

## `src/data/clOrnaments.js`

Decorative art specifications for the leader page.

- Imports: none
- Functions: none
- Hooks: none
- Runtime: none
- Literal assets: none

## `src/data/competitionsData.js`

Genre and competition records.

- Imports: none
- Functions: `getGenreData`
- Hooks: none
- Runtime: `motion`
- Literal assets: none

## `src/data/mockSession.js`

Local demo identity, registrations, community, tasks and leaderboard.

- Imports: none
- Functions: `getStoredUser`, `saveStoredUser`, `clearStoredUser`, `getPortalRegistrations`, `savePortalRegistration`, `getCommunityState`, `saveCommunityState`, `computeLeaderboard`, `getTasksState`, `saveTasksState`
- Hooks: none
- Runtime: `localStorage`
- Literal assets: none

## `src/data/multicitiesData.js`

City and competition records for the touring programme.

- Imports: none
- Functions: none
- Hooks: none
- Runtime: `motion`
- Literal assets: none

## `src/index.css`

Global tokens, font faces, portal rules and responsive styles.

- Keyframes: `ccp-marquee`, `slideInLeft`, `jellyWobble`, `pop-in`, `slide-up-punch`, `pulse-glow`, `yellow-pass`, `yellow-settle`, `cp-marquee`

## `src/main.jsx`

React root, BrowserRouter, global CSS and GSAP plugin registration.

- Imports: `react`, `react-dom/client`, `react-router-dom`, `gsap`, `gsap/ScrollTrigger`, `./App`
- Functions: none
- Hooks: none
- Runtime: `ScrollTrigger`, `gsap`
- Literal assets: none

## `src/pages/Accommodation/AccommodationPage.jsx`

Accommodation information, registration and responsive visual sections.

- Imports: `react`, `react-dom`, `react-router-dom`, `framer-motion`, `gsap`, `../../data/mockSession`
- Functions: `Reveal`, `BgSection`, `BookNowButton`, `AccoHero`, `AccoFaqItem`, `AccoModal`, `AccommodationPage`
- Hooks: `useEffect`, `useLayoutEffect`, `useLocation`, `useNavigate`, `useRef`, `useState`
- Runtime: `IntersectionObserver`, `gsap`, `motion`, `sessionStorage`
- Literal assets: `/assets/hero-C7vpYokA.webm`, `/assets/hero-burst-BhM7YpBN.webp`, `/assets/m-intro-D43Fvfa3.webp`, `/assets/d-intro-Cok9WTWo.webp`, `/assets/m-process-D1upvJMF.webp`, `/assets/d-process-Bh8GttLV.webp`, `/assets/m-arrival-CaHyFl4w.webp`, `/assets/d-arrival-CLEeqPQo.webp`, `/assets/m-fees-C3aMH_Av.webp`, `/assets/d-fees-CkQ-CBZM.webp`, `/assets/m-lost-UM_1cLda.webp`, `/assets/d-lost-Y7g9GJas.webp`, `/assets/m-faq-DdUWXY_t.webp`, `/assets/d-faq-C1ZPAn5h.webp`, `/assets/m-contact-DmaaOHob.webp`, `/assets/d-contact-JRQ1Mq8O.webp`, `/assets/sparsh-DdV3JQdh.JPEG`, `/assets/tejasv-BUPuApKG.JPEG`

## `src/pages/CCP/CcpCommunityPage.jsx`

Club membership, threads, replies and local state.

- Imports: `react`, `react-router-dom`, `lucide-react`, `./CcpLayout`, `../../data/avatars`, `../../data/mockSession`
- Functions: `NewThreadModal`, `ThreadCard`, `CcpCommunityPage`
- Hooks: `useEffect`, `useNavigate`, `useRef`, `useState`
- Runtime: none
- Literal assets: `/assets/Art`, `/assets/Career-Bf_-9u3D.webp`, `/assets/Gaming-C33ZNnFd.webp`, `/assets/Music-CM_pOXMW.webp`, `/assets/Sports-DlDw0QEK.webp`

## `src/pages/CCP/CcpHomePage.jsx`

CCP dashboard, activity cards and programme navigation.

- Imports: `react`, `react-router-dom`, `lucide-react`, `./CcpLayout`, `../../data/mockSession`
- Functions: `todayKey`, `pickWeightedSegment`, `JourneyStepCard`, `JourneyRoadmap`, `AnnouncementsBoard`, `SpinWheelCard`, `OpportunityModal`, `OpportunitiesSection`, `CcpHomePage`
- Hooks: `useEffect`, `useNavigate`, `useRef`, `useState`
- Runtime: `localStorage`, `requestAnimationFrame`
- Literal assets: `/assets/register-CY7ZBWn0.png`, `/assets/tasks-CG1lsInK.png`, `/assets/micoins-DEUkA0k8.png`, `/assets/rewards-CI2X2F6r.png`, `/assets/yellowbg-yxfyB3Ek.webp`, `/assets/thenoah-CUSmG-tW.png`

## `src/pages/CCP/CcpInfoPage.jsx`

CCP information and programme resources.

- Imports: `react`, `react-router-dom`, `lucide-react`, `./CcpLayout`, `../../data/mockSession`
- Functions: `TeamMemberCard`, `CcpInfoPage`
- Hooks: `useEffect`, `useNavigate`, `useState`
- Runtime: none
- Literal assets: `/assets/sparsh-DdV3JQdh.JPEG`, `/assets/tejasv-BUPuApKG.JPEG`, `/assets/kovid-B--wW6pj.jpg`, `/assets/vishakh-BssMdyC-.jpg`, `/assets/khushi-BD_3H4mp.jpg`

## `src/pages/CCP/CcpLayout.jsx`

Responsive sidebar and bottom navigation, onboarding and PR banner.

- Imports: `react`, `react-router-dom`, `lucide-react`, `../../data/avatars`, `../../data/mockSession`
- Functions: `CcpSidebar`, `PrCongratsBanner`, `measureTourTargets`, `OnboardingWalkthrough`
- Hooks: `useCallback`, `useEffect`, `useLayoutEffect`, `useLocation`, `useNavigate`, `useState`
- Runtime: none
- Literal assets: `/assets/BG_1-CzHu5YS5.webp`, `/assets/freddy-Cq8i3TKp.webp`

## `src/pages/CCP/CcpLeaderboardPage.jsx`

Ranked demo users and current user position.

- Imports: `react`, `react-router-dom`, `./CcpLayout`, `../../data/mockSession`
- Functions: `PodiumBar`, `LeaderRow`, `CcpLeaderboardPage`
- Hooks: `useEffect`, `useMemo`, `useNavigate`, `useState`
- Runtime: none
- Literal assets: none

## `src/pages/CCP/CcpProfilePage.jsx`

Profile editing, ID and offer letter canvas rendering and download.

- Imports: `react`, `react-router-dom`, `lucide-react`, `./CcpLayout`, `../../data/avatars`, `../../data/mockSession`
- Functions: `loadImg`, `wrapWords`, `fitNameText`, `renderIdCardCanvas`, `canvasToPngBlob`, `renderOfferLetterCanvas`, `canvasToPdfBlob`, `IdCardPreview`, `MobileActionButton`, `ModalPillButton`, `EditInfoModal`, `CcpProfilePage`
- Hooks: `useEffect`, `useNavigate`, `useRef`, `useState`
- Runtime: none
- Literal assets: `/assets/indigosquad-zbXt1nd4.webp`, `/assets/pr-DcBZFxOI.webp`, `/assets/letterhead-C1UcPp9t.png`, `/assets/sign_aditya-gSYxT_3Y.png`, `/assets/sign_yog-DNS1x7iP.png`

## `src/pages/CCP/CcpRewardsPage.jsx`

Reward cards and redemption interactions.

- Imports: `react`, `react-router-dom`, `lucide-react`, `./CcpLayout`, `../../data/mockSession`
- Functions: `tierForRank`, `TierCard`, `TierModal`, `CcpRewardsPage`
- Hooks: `useEffect`, `useNavigate`, `useRef`, `useState`
- Runtime: none
- Literal assets: `/assets/accom_100-CXpB1lBX.webp`, `/assets/accom_50-B7XMUcMc.webp`, `/assets/accom_20-DHRgAI4H.webp`, `/assets/merch-ByPfbmFV.webp`, `/assets/intern-CfiWpmVN.webp`, `/assets/FnB-BK7ry5SQ.webp`, `/assets/discount-D36WDepM.webp`, `/assets/workshop-QIQ-hOOV.webp`, `/assets/cert-DSMG2ij9.webp`

## `src/pages/CCP/CcpTasksPage.jsx`

Task list, completion and points state.

- Imports: `react`, `react-router-dom`, `framer-motion`, `lucide-react`, `./CcpLayout`, `../../data/mockSession`
- Functions: `TaskSubmissionBox`, `TaskCard`, `GenreTile`, `CompletedCard`, `StreakCounter`, `HistoryDrawer`, `GenreExplorer`, `CcpTasksPage`
- Hooks: `useEffect`, `useNavigate`, `useState`
- Runtime: `motion`
- Literal assets: `/assets/campaigns_and_worskshops-DMUBDds4.webp`, `/assets/community_building-DWE5M3ic.webp`, `/assets/creatives-C2Cuh1ZT.webp`, `/assets/events_and_ideations-D6evrx4q.webp`, `/assets/marketing-CttshXN2.webp`, `/assets/social_media_outreach-CKds-5K2.webp`

## `src/pages/CL/CLPage.jsx`

Pointer spotlight, decorated cards, sticky perks and leader application.

- Imports: `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`, `../../data/mockSession`, `../../data/clOrnaments`
- Functions: `RichClText`, `GoldButton`, `DecorArt`, `SpotlightHero`, `ResponsibilitiesCarousel`, `StickyPerksDeck`, `ClModal`, `CLPage`
- Hooks: `useEffect`, `useLayoutEffect`, `useLocation`, `useNavigate`, `useRef`, `useState`
- Runtime: `IntersectionObserver`, `motion`, `requestAnimationFrame`, `sessionStorage`
- Literal assets: `/assets/bg-blue-C6Ao9jHv.webp`, `/assets/hero-B5EuGkM4.jpg`, `/assets/torch-D8I27WjY.webp`, `/assets/arrow-Dn15F_yk.webp`, `/assets/leafy-LKjub3tM.webp`, `/assets/spiral-1GSHVd4Y.webp`, `/assets/bg-vector-BIZpRuw8.svg`, `/assets/perk-b-DI3It7UA.webp`, `/assets/perk-e-DPfoCX-1.webp`, `/assets/perk-d-Cg70zcuu.webp`, `/assets/perk-a-internship-DeyXet7_.webp`, `/assets/perk-c-ChP96IjN.webp`, `/assets/sparsh-DdV3JQdh.JPEG`, `/assets/tejasv-BUPuApKG.JPEG`

## `src/pages/Competitions/CompetitionsPage.jsx`

Competition genre discovery and links to genre details.

- Imports: `react`, `react-router-dom`, `framer-motion`, `lucide-react`, `../../data/mockSession`
- Functions: `useDesktop`, `useUnits`, `SectionHeading`, `TrophyParallax`, `CompetitionsHero`, `GenreCard`, `CompetitionsPage`
- Hooks: `useEffect`, `useLocation`, `useNavigate`, `useRef`, `useState`
- Runtime: `motion`
- Literal assets: `/assets/farha-khan-D4AAwpuY.webp`, `/assets/samay-raina-Dl1gkK7P.webp`, `/assets/ayushmann-khurana-DBM4yEzq.webp`, `/assets/bhoomi-trivedi-DN9wkUTs.webp`, `/assets/guest-1064-BcQGy9dI.webp`, `/assets/guest-1065-Cbcj5XhY.webp`, `/assets/guest-screenshot-tqQ1fDBn.webp`, `/assets/guest-1063-CpA7WY7H.webp`, `/assets/dance-_Dpz83Gd.webp`, `/assets/drama-B5QlJEjd.webp`, `/assets/music-0GXQr91v.webp`, `/assets/literary-arts-CigjuDV0.webp`, `/assets/speaking-arts-By3XAZHo.webp`, `/assets/fine-arts-C9Ls9DI9.webp`, `/assets/digital-arts-DaiGQK6w.webp`, `/assets/lifestyle-CXja7295.webp`, `/assets/journalism-BY43Fjn7.webp`, `/assets/partner-179-CuXtcnRP.webp`, `/assets/partner-180-CEoZ1EIb.webp`, `/assets/partner-181-CS7n6_F-.webp`, `/assets/partner-182-DdGFOW1P.webp`, `/assets/partner-183-BrYRpWdz.webp`, `/assets/partner-184-B2pkFTDY.webp`, `/assets/partner-185-BxTEATd5.webp`, `/assets/partner-186-DT6gSLvw.webp`, `/assets/partner-187-DrBGDaD5.webp`, `/assets/partner-188-C104DlVx.webp`, `/assets/partner-leeds-ZQqnyyA8.webp`, `/assets/partner-powai-CcNBmCh_.webp`, `/assets/partner-miff-D3b_gbCJ.webp`, `/assets/team-kushagra-BrjbGXlh.webp`, `/assets/team-bhoomi-CgZczyIx.webp`, `/assets/trophy-Dz_BSdQG.webp`, `/assets/hero-B6UfovGs.mp4`, `/assets/card-bg-C8hXNeOY.webp`, `/assets/halftone-tE7M92Ob.webp`, `/assets/comp-icon-wa.png`, `/assets/comp-icon-in.png`, `/assets/comp-icon-ig.png`, `/assets/footer-wordmark-CKg3koSw.webp`, `/assets/comp-footer-socials.webp`

## `src/pages/Competitions/GenreDetailPage.jsx`

Competition cards, team registration and submission state.

- Imports: `react`, `react-dom`, `react-router-dom`, `../../data/competitionsData`, `../../data/mockSession`, `./CompetitionsPage`
- Functions: `parseTeamSize`, `RegisterTeamModal`, `CompetitionCard`, `GenreDetailPage`
- Hooks: `useEffect`, `useNavigate`, `useState`
- Runtime: `sessionStorage`
- Literal assets: none

## `src/pages/Home/EmotionAndCcp.jsx`

Guitar and rotating ornament parallax, tiger art and CCP introduction.

- Imports: `react`, `react-router-dom`, `gsap`, `gsap/ScrollTrigger`
- Functions: `EmotionSection`, `TigerSection`, `CcpIntroSection`
- Hooks: `useEffect`, `useNavigate`, `useRef`
- Runtime: `ScrollTrigger`, `gsap`
- Literal assets: `/assets/GuitarShurricane-Do9z1azM.svg`, `/assets/1_GUITAR-CV76onQF.webp`, `/assets/tiger-CBG7LDzt.webp`, `/assets/tigermobile-BoKzafsE.webp`, `/assets/bigstar-vQ4IFaHK.webp`, `/assets/smallstar-DH7FKA5g.webp`

## `src/pages/Home/FaqAndTestimonials.jsx`

FAQ accordion, scroll reactive ornament, desktop and mobile carousels.

- Imports: `react`, `gsap`
- Functions: `FaqAccordionItem`, `FaqSection`, `Mi25Badge`, `DesktopCard`, `MobileCard`, `TestimonialCard`, `Desktop3DCarousel`, `MobileSwipeCarousel`, `TestimonialsSection`
- Hooks: `useCallback`, `useEffect`, `useMemo`, `useRef`, `useState`
- Runtime: `IntersectionObserver`, `gsap`, `requestAnimationFrame`
- Literal assets: `/assets/shurricane-DwBo3m3E.webp`, `/assets/Shivansh%20Tiwari-BefQPJd6.jpeg`, `/assets/Areebah-Cv6om2mW.jpeg`, `/assets/Samiksha-D_bP8kpd.jpeg`, `/assets/mayank-D-jAvfGQ.jpeg`, `/assets/Prajakta-yfEoloG0.jpeg`

## `src/pages/Home/Footer.jsx`

Footer navigation, team and social links.

- Imports: `lucide-react`
- Functions: `HomeFooter`
- Hooks: none
- Runtime: none
- Literal assets: `/assets/sparsh-DdV3JQdh.JPEG`, `/assets/tejasv-BUPuApKG.JPEG`

## `src/pages/Home/HeroVideo.jsx`

Responsive video selection, playback visibility and animated text.

- Imports: `react`, `react-router-dom`, `framer-motion`
- Functions: `buildKeyframes`, `BlurText`, `AnimatedHeading`, `HeroVideo`
- Hooks: `useEffect`, `useMemo`, `useNavigate`, `useRef`, `useState`
- Runtime: `IntersectionObserver`, `motion`
- Literal assets: `/assets/hero_section_laptop-B-Djz1j3.mp4`, `/assets/hero_section_mobile-BYZ1DEgy.mp4`

## `src/pages/Home/HomePage.jsx`

Fixed video backdrop, scrolling content sheet and home section composition.

- Imports: `react`, `./HeroVideo`, `./EmotionAndCcp`, `./StatsAndAnthem`, `./WhyAndIncentives`, `./FaqAndTestimonials`, `./Footer`
- Functions: `HomePage`
- Hooks: none
- Runtime: none
- Literal assets: `/assets/longBg-B8NDvaWx.webp`

## `src/pages/Home/StatsAndAnthem.jsx`

Count up statistics, vinyl control and audio playback.

- Imports: `react`, `gsap`, `gsap/ScrollTrigger`
- Functions: `PlayIcon`, `PauseIcon`, `VinylButton`, `StatsAndAnthem`
- Hooks: `useCallback`, `useEffect`, `useRef`, `useState`
- Runtime: `ScrollTrigger`, `gsap`
- Literal assets: `/assets/blackpart-DZA3qaLk.webp`, `/assets/disk-CEut4KJP.png`, `/assets/MIAnthem-C_PKsy-8.mp3`

## `src/pages/Home/WhyAndIncentives.jsx`

Responsive illustrated cards for CCP benefits and incentives.

- Imports: `react`
- Functions: `WhyCard`, `WhyCardMobile`, `WhyCcpSection`, `IncentivesSection`
- Hooks: none
- Runtime: none
- Literal assets: `/assets/1-Dlrkwi0q.webp`, `/assets/2-C6bSGBXZ.webp`, `/assets/3-CQvtAr1z.webp`, `/assets/4-C2Y4xbVG.webp`, `/assets/blurcoinright-CfBctFuZ.webp`, `/assets/INCENTIVES-DzWDdJM5.webp`, `/assets/blurcoinleft-CgA7tZRm.webp`, `/assets/coinright-DQMNFOYb.webp`, `/assets/coinbehindtext-D_pQ0EpF.webp`

## `src/pages/IAP/IAPPage.jsx`

Video and layered artwork, rotated image placements and application dialog.

- Imports: `react`, `lucide-react`, `../../data/mockSession`
- Functions: `IapRegButton`, `HeroVideoBg`, `RotatedImg`, `IapModal`, `IAPPage`
- Hooks: `useCallback`, `useEffect`, `useRef`, `useState`
- Runtime: none
- Literal assets: `/assets/hero-BodDDEUr.webp`, `/assets/art-project-title-4HqT4pB6.webp`, `/assets/what-is-iap-L1WwJwut.webp`, `/assets/what-is-sap-52_pUwxw.webp`, `/assets/incentives-sign-IAdLKXWN.webp`, `/assets/curator-sign-DXFT_x4G.webp`, `/assets/testimonial-sign-CxabIz_Y.webp`, `/assets/about-us-sign-CG4T84nQ.webp`, `/assets/inc-2-28-t3G_3C7v.webp`, `/assets/inc-1-63002-D3lesjzh.webp`, `/assets/inc-3-2-s0BTsfMz.webp`, `/assets/inc-4-2-BSJk_1kq.webp`, `/assets/inc-6-2-BJAl4kbS.webp`, `/assets/more-7-3-yr34eTKL.webp`, `/assets/more-8-2-DvOWjs_F.webp`, `/assets/more-9-2-BO2XNg7P.webp`, `/assets/curator-photo-C_xeQD8d.webp`, `/assets/curator-10-2-U874TUug.webp`, `/assets/curator-11-3-6t_G6YIR.webp`, `/assets/sap-16-3002-BbszxxyK.webp`, `/assets/sap-12-2-Dv3lrJ7p.webp`, `/assets/sap-13-2-Ccm0Y97T.webp`, `/assets/sap-14-2-C3vz4s88.webp`, `/assets/sap-15-2-QYHBU-Jn.webp`, `/assets/testimonial-134-BfytiTGH.webp`, `/assets/black-part-2-DWxYkZRy.webp`, `/assets/shivam-singh-CTaYUqe5.webp`, `/assets/hero-BM1PgE_O.mp4`, `/assets/hero-720-SR3saycE.mp4`, `/assets/hero-poster-Bssizjpu.webp`, `/assets/bg-background-2-CWRaS_8s.webp`, `/assets/bg-image-121-Bv1BN4Uu.webp`, `/assets/bg-image-111-W_iapwwi.webp`, `/assets/bg-image-112-CzHFA0E4.webp`, `/assets/bg-image-119-BXVjBzUF.webp`, `/assets/bg-1-BKzTqHag.webp`

## `src/pages/MICreator/MICreatorPage.jsx`

Creator artwork layers, custom sticker elements and application popup.

- Imports: `react`, `react-dom`, `../../data/mockSession`
- Functions: `useIsMobile`, `CreatorPopup`, `MerchTag`, `CreatorPassTicket`, `NetworkNote`, `StepSticker`, `HeroArtworkLayers`, `MICreatorPage`
- Hooks: `useEffect`, `useRef`, `useState`
- Runtime: none
- Literal assets: `/assets/hero-bg-CfZp7cdS.webp`, `/assets/hero-stage-BZpOuIPF.webp`, `/assets/hero-logs-DvrLFBaG.webp`, `/assets/bg-5pllq4Ix.webp`

## `src/pages/Multicities/MulticitiesPage.jsx`

Stamp hero, city grid, city dialogs, FAQ and registration handoff.

- Imports: `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`, `../../data/multicitiesData`, `../../data/mockSession`
- Functions: `useInViewOnce`, `formatDates`, `StampHero`, `ChampionshipSection`, `CityStampsGrid`, `StampPerforatedBorder`, `CityPopupModal`, `MulticitiesFaq`, `MulticitiesAbout`, `MulticitiesFooter`, `MulticitiesPage`
- Hooks: `useContext`, `useEffect`, `useMemo`, `useNavigate`, `useRef`, `useState`
- Runtime: `IntersectionObserver`, `motion`, `requestAnimationFrame`, `sessionStorage`
- Literal assets: `/assets/Blr%201-CX2YzjvU.png`, `/assets/Jpr%201-CftGBjJM.png`, `/assets/Hyd%201-BwxCNuDv.png`, `/assets/Del%201-Ksy6YAVv.png`, `/assets/Pune%201-Dk_OpWj0.png`, `/assets/Amd%201-Cs6620cL.png`, `/assets/Mumbai%201-DxM3oVmB.png`, `/assets/Nag%201-Dc0NsOfr.png`, `/assets/Chandigarh%201-DqSL0-WY.png`, `/assets/Indore%201-B0NVP2Bm.png`, `/assets/kerela-CxIkAUmh.png`, `/assets/Tiruchirapalli%201-DPpPZfIc.png`, `/assets/srinagar-DpLVaMAG.png`, `/assets/raipur-ClmFYt-r.png`, `/assets/ropar-PI9zVzH3.png`, `/assets/Pondi%201-DZSBRUCA.png`, `/assets/Kuruk%201-CCPDTvkK.png`, `/assets/hamripur-BAZ1L4oC.png`, `/assets/pic2-COadCCMf.jpeg`, `/assets/pic1-BBc8o633.jpeg`, `/assets/STAMPAGEPhone-CDmse5b2.png`, `/assets/MULTICITIESphone-Bv81azuF.svg`, `/assets/RectanglePhone-CUtpJLJ2.png`, `/assets/MONUMENTS-BUCzZuIW.svg`, `/assets/STAMPAGE-DtlgDcYT.png`, `/assets/INDIA-B7AP7eFS.svg`, `/assets/Rectangle%20359-D03V6pGr.jpg`, `/assets/kaarvap-B_pe6mRG.svg`, `/assets/spiral-QfTdUCH_.png`, `/assets/question-D4G6b20p.png`, `/assets/logo-PZu2k1os.png`, `/assets/mobilelongbackground-DeOLFFvc.webp`, `/assets/desktoplongbackground-Cpt-kN4b.webp`

## `src/pages/PR/PRPage.jsx`

PR programme content and registration interaction.

- Imports: `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`, `../../data/mockSession`
- Functions: `IncentiveBubble`, `PrModal`, `PRPage`
- Hooks: `useEffect`, `useLocation`, `useNavigate`, `useState`
- Runtime: `motion`, `sessionStorage`
- Literal assets: `/assets/letter-DOIH-fPx.webp`, `/assets/upSkill-Ci5itGYB.webp`, `/assets/accomodation-DmIBeL8l.webp`, `/assets/intern-C8IK4Rdo.webp`, `/assets/gifts-X0ek--8W.webp`, `/assets/miStore-FaEwa7ZF.webp`, `/assets/image%2036-BI_DbEux.webp`, `/assets/image%2035-5sg0kSpi.webp`, `/assets/pr-bubble-left.webp`, `/assets/pr-bubble-right.webp`, `/assets/background-DqFwXbO6.webp`, `/assets/title-text-CgOfPbkF.webp`, `/assets/pr-hero-register.webp`, `/assets/longbg-rQxAdQJA.webp`, `/assets/Ill%204%201-7lBRrQ35.webp`, `/assets/INCENTIVES-D6yGqzv4.webp`, `/assets/PR%20ILL%201-BuULYB6-.webp`, `/assets/BECOME%20A%20PR%20REPRESENTATIVE-DJGLvKWP.webp`, `/assets/pr-cta-bg.webp`, `/assets/pr-cta-label.webp`, `/assets/starburst_bg-BG-Lo6OL.webp`, `/assets/FAQS-BitpEk_s.webp`, `/assets/AboutUs-DiAgSXOK.webp`, `/assets/Rectangle%20547-XcHuUhkx.webp`
