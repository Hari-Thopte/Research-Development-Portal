# LŪMEN // ÍNDEX

React 18, TypeScript, Vite 5, Tailwind CSS 3, and lucide-react.

Run `npm install` and `npm run dev`. Run `npm run build` for production.

The landing page is one React component with one viewport-height section and one state value, `menuOpen`. It follows the supplied typography, video, grid, node positions, spacing, and animation timeline.

The original `AAD PROJECT.html` is preserved. `public/component-management.html` contains a copy with hash-based entry points, preserving its student, faculty, HOD, admin, checkout, project approval, inventory, and damage-report workflows. The landing controls open these views:

| Control | Existing app view |
| --- | --- |
| ECOSYSTEM | Home |
| LIQUIDITY_POOLS | Inventory |
| LUMEN_INDEX | R&D cell |
| GOVERNANCE | Login / role selection |
| Explore Private Banking | Login / role selection |
| VIEW_TRANSPARENCY_REPORT | Inventory |

These workflows remain on a separate page to preserve the requested hero. The wallet address and connection status are display mockups, not a wallet integration. The existing app uses its original in-memory demo data and authentication. Remote fonts and the supplied video require network access.

## Interactive book atmosphere

The landing page now uses the open-book scene from the Stitch project "Interactive Fluttering Book Animation" (3891410934214948564), adapted as a lazy-loaded Three.js component. It replaces the remote background video and the unfinished book markup.

- Move the cursor to pan the camera and gently lift the page edges.
- Select **Enable ambience** to hear locally synthesized room noise, paper rustles, and distant whisper-like sounds. Select it again to mute. Audio is off initially.
- The book fits desktop and mobile layouts. Reduced-motion preferences stop continuous rendering. Rendering and audio pause while the tab is hidden.
- A static CSS book appears if WebGL is unavailable. No external textures or audio files are required.
- Scene resources, animation frames, event handlers, and audio timers are released on unmount.

Implementation: `src/components/BookAtmosphere.tsx`, `book-scene.js`, and `useLibraryAudio.ts`; styles in `src/index.css`. Three.js is pinned to 0.125.2 to match the original Stitch scene. The production build keeps it in a separate lazy-loaded chunk. Existing portal links and component-management workflows are preserved.
