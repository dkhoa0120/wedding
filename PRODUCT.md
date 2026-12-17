# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Wedding guests of Khoa & Ngân — Vietnamese-speaking friends and family as well as Japanese-speaking guests — opening the online invitation on mobile phones or desktop browsers to read event details, view couple memories, and submit their RSVP.

## Product Purpose

Deliver a tactile, memorable digital wedding invitation ("Kỷ Niệm Ấm Áp") that opens from an animated four-corner floral cover into an arched hero and wedding schedule (23.01.2027, lunar 16.12.2026), supporting seamless switching between Vietnamese (`/vn`) and Japanese (`/jpn`).

## Positioning

A bilingual Vietnamese–Japanese botanical keepsake folio that treats the invitation cover as an interactive floral threshold rather than a static hero banner, guiding guests from the opening seal directly into a structured main menu and ceremony experience.

## Operating Context

- Guests open the link on mobile (`375px`) or desktop (`1440px`), often via messaging apps.
- Language selection is driven directly by URL path (`/vn` or `/jpn`, case-insensitive) and in-app path switcher controls so Japanese guests can share or open `/jpn` directly.

## Capabilities and Constraints

- Animated botanical flowers anchored at all four corners of the cover with idle motion and cursor-proximity / hover response.
- Clicking "Mở thiệp" / "招待状を開く" transitions from the cover into the Main Menu and full invitation content, with an option to return to the cover.
- Botanical floral accents in the Main Menu that respond gently to cursor movement/hover.
- Client-side path routing supporting `/`, `/vn`, `/VN`, `/jpn`, `/JPN` without external routing dependencies.
- Pure CSS design system (`src/styles.css`) with React 18, Vite, and `lucide-react` icons; no Tailwind dependency.
- Note: Wedding venue address (`156 Lý Chiêu Hoàng, Phường Bình Phú, TP. Hồ Chí Minh` — corrected from prior typo `TP. Hồ Chí Khoa`), event date (`23.01.2027`, 18:00, Lunar `16.12.2026`), couple names (`Khoa & Ngân`), and stock photography URLs are retained/updated per user brief; RSVP submission is client-side state (no backend endpoint configured).

## Brand Commitments

- Couple: Khoa & Ngân (monogram `K & N`).
- Date: Saturday, 23 January 2027 (17:30 welcome, 18:00 ceremony; Lunar 16/12/2026 Bính Ngọ).
- Venue: Dai Hy Palace, 156 Lý Chiêu Hoàng, Phường Bình Phú, TP. Hồ Chí Minh.
- Languages: Vietnamese (`vi`, `/vn`) and Japanese (`ja`, `/jpn`).

## Product Principles

- Tactile arrival: the cover earns attention through interactive botanical craft before revealing the main menu.
- Clarity across cultures: Vietnamese diacritics and Japanese kanji/kana share balanced typographic hierarchy without layout breakage.
- Purposeful motion: cursor-reactive flora and cover transitions never obscure controls or ignore `prefers-reduced-motion`.
