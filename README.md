# Nadebase — Frontend

The frontend of [nadebase.com](https://nadebase.com), a CS2 lineup database where players can find, save and upload lineups, and track their utility from match demos.

This is a **code showcase**. The backend is private, so the app won't run from this repo alone.

## Tech stack

- [React 19](https://react.dev) + [React Router 7](https://reactrouter.com)
- [Vite 8](https://vite.dev) for the dev server and builds
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) and AOS for animation
- [Headless UI](https://headlessui.com) for tabs
- `react-easy-crop` for cropping lineup screenshots
- `react-icons` for icons and `react-helmet-async` for page titles

## Project layout

```
nadefront/
├── public/            static assets, config.json (maintenance-mode flag)
├── src/
│   ├── main.jsx       entry point: providers (Helmet, Auth, Theme)
│   ├── App.jsx        route table
│   ├── index.css      Tailwind setup, theme and name color styles
│   ├── pages/         one file per route
│   ├── C/             components (short names; see the glossary below)
│   └── hooks/         small hooks (short names; see the glossary below)
└── changelog.txt
```

## Pages (`src/pages`)

| Route                                  | File                       | What it is                                             |
| -------------------------------------- | -------------------------- | ------------------------------------------------------ |
| `/`                                    | `home.jsx`                 | Landing page                                           |
| `/nades`                               | `nades.jsx`                | Lineup browser with filters                            |
| `/collections`                         | `collections.jsx`          | Map-based collection editor and lineup upload          |
| `/mycollections`                       | `mycollections.jsx`        | The user's saved collections                           |
| `/challenges`                          | `challenges.jsx`           | Daily/weekly utility challenges and streaks            |
| `/matches`, `/matches/:matchId`        | `matches.jsx`, `C/UMD.jsx` | The user's analysed matches and match detail           |
| `/profile/*`                           | `profile.jsx`              | Profile: uploads, likes, stats, settings, transactions |
| `/upgrade`                             | `upgrade.jsx`              | Subscription plans                                     |
| `/pro`, `/pro/...`                     | `pro*.jsx`                 | Pro lineups by tournament, team and player             |
| `/privacy-policy`, `/terms-of-service` | `privacy.jsx`, `terms.jsx` | Legal pages                                            |
| —                                      | `maintenance.jsx`          | Shown when maintenance mode is on                      |
| `*`                                    | `notfound.jsx`             | 404                                                    |

## Glossary of short names

Components and hooks use short abbreviated file names. Where the code states the full name (such as `AuthProvider` or `CookieBanner`), it's listed as is. The other full names are descriptive readings of what each file does.

### Components (`src/C`)

#### App shell and global state

| Short  | Full name            | What it does                                                                                  |
| ------ | -------------------- | --------------------------------------------------------------------------------------------- |
| `AC`   | Auth Context         | React context that holds the user, subscription info and auth helpers                         |
| `AP`   | Auth Provider        | Fills `AC`: checks the session, subscription status and saved collections, and handles logout |
| `TC`   | Theme Context        | `ThemeProvider` / `useTheme`: light or dark theme, saved in `localStorage`                    |
| `L`    | Layout               | Page shell: navbar, scroll reset, page tracking and the routed page                           |
| `N`    | Navbar               | Animated logo, top navigation, Steam login popup, profile menu and mobile menu                |
| `F`    | Footer               | Copyright, legal links and contact                                                            |
| `LG`   | Logo                 | Animated "nadebase" logo drawn as vector outlines, used on the maintenance page               |
| `MR`   | Maintenance Redirect | Wraps the app; reads `config.json` and handles maintenance-mode access                        |
| `MD`   | Mobile Detect        | Helper that returns `true` on phones and touch-only devices                                   |
| `CB`   | Cookie Banner        | Analytics consent banner                                                                      |
| `noti` | Notifications        | `useNotification` hook plus toast rendering                                                   |

#### Lineup browsing (`/nades`)

| Short | Full name          | What it does                                                         |
| ----- | ------------------ | -------------------------------------------------------------------- |
| `FM`  | Filter Manager     | Holds the filter state and loads filter options; renders `FL` + `IL` |
| `FL`  | Filter List        | The filter controls: map, side, utility type and so on               |
| `IL`  | Item (Lineup) List | Paged lineup grid with likes, image switching and level badges       |
| `LP`  | Lineup Popup       | Full-size lineup modal with both images and descriptions             |
| `TT`  | Throw Types        | Icon set for throw inputs (LMB, RMB, MMB, JUMP)                      |

#### Collections and uploads (`/collections`)

| Short | Full name         | What it does                                                       |
| ----- | ----------------- | ------------------------------------------------------------------ |
| `IC`  | Image Cropper     | Upload flow: select and crop screenshots, enforce upload limits    |
| `UF`  | Upload Form       | Lineup details form: map, side, throw input, movement, description |
| `UL`  | Upload Limits     | Card showing remaining daily, monthly and private uploads          |
| `NC`  | New Collection    | "Name your collection" modal                                       |
| `SC`  | Save Collection   | Save-collection button and logic                                   |
| `D`   | Demo/Video Dialog | Modal that autoplays a tutorial video                              |

#### Home / landing page

| Short | Full name          | What it does                                                    |
| ----- | ------------------ | --------------------------------------------------------------- |
| `CBX` | Chat Box (hero)    | Hero section with the animated chat-style intro                 |
| `DS`  | Dot Spotlight      | Background dots that light up around the mouse; desktop only    |
| `CS`  | Challenges Section | Active challenges                                               |
| `SD`  | Showcase Display   | Top 3 most-liked lineups                                        |
| `CD`  | Collections Demo   | Interactive movable and resizable block showing off collections |
| `LR`  | Level Rewards      | "Level up and unlock more" section                              |

#### Challenges, levels and cosmetics

| Short | Full name       | What it does                                                                        |
| ----- | --------------- | ----------------------------------------------------------------------------------- |
| `CC`  | Challenge Card  | One challenge, shared by the home and challenges pages; opens the lineup it's about |
| `ST`  | Streak Tracker  | Streak rewards display (challenges and matches pages)                               |
| `LM`  | Level Meter     | Level and XP progress bar                                                           |
| `LC`  | Level Color     | `getLevelRGB(level)`: color for a level badge                                       |
| `UC`  | Username Colors | `NAME_COLORS` list and `getNameStyle(colorId)`                                      |

#### Profile (`/profile`)

| Short | Full name         | What it does                                                           |
| ----- | ----------------- | ---------------------------------------------------------------------- |
| `PH`  | Profile Header    | Avatar, name (with name color), level and tabs                         |
| `UU`  | User Uploads      | The user's uploads, both approved and pending; delete                  |
| `ULI` | User Liked Items  | Liked lineups; unlike and favorite                                     |
| `US`  | User Stats        | Account and utility statistics                                         |
| `CH`  | Challenge History | Past challenges                                                        |
| `CZ`  | Customizer        | Choose a name color                                                    |
| `S`   | Settings          | Profile settings, subscription management, account deletion            |
| `TR`  | Transactions      | Payment history inside settings, with purchase and cancellation status |
| `AT`  | Admin Tab         | Review pending lineups: approve or deny (admins only)                  |

#### Matches

| Short | Full name         | What it does                                                                                     |
| ----- | ----------------- | ------------------------------------------------------------------------------------------------ |
| `UMD` | User Match Detail | One parsed match: the score, and each matched throw with its accuracy, effect and all-time trend |
| `MT`  | Match Tips        | Tips based on how the match went, such as low utility damage or few matched lineups              |

#### Pro scene

| Short        | Full name         | What it does                                                                      |
| ------------ | ----------------- | --------------------------------------------------------------------------------- |
| `PM`         | Pro Mockup        | Animated team logos and lineup cards on the "coming soon" page                    |
| `PC`         | Pro (lineup) Card | One pro lineup with its image and video clip, linking to the player and team      |
| `PF`         | Pro Filters       | Compact filter row for the pro pages                                              |
| `proHelpers` | —                 | `slugify`, map and utility lists, type labels and paged loading for the pro pages |

#### Upgrade and legal

| Short | Full name        | What it does                        |
| ----- | ---------------- | ----------------------------------- |
| `U`   | Upgrade          | Supporter plan and Stripe checkout  |
| `SU`  | Subscribe        | Supporter section for the home page |
| `P`   | Privacy          | Privacy policy text                 |
| `TOS` | Terms of Service | Terms text                          |

### Hooks (`src/hooks`)

| Short | Full name     | What it does                                |
| ----- | ------------- | ------------------------------------------- |
| `A`   | Analytics     | Loads Google Analytics after cookie consent |
| `PT`  | Page Tracking | Sends a page view on every route change     |
| `ST`  | Scroll to Top | Scrolls to the top when the route changes   |
| `UA`  | Use Auth      | `useAuth()`: reads `AC`                     |

> Note: `ST` exists both as a component (Streak Tracker) and as a hook (Scroll to Top).

## License

**All rights reserved.** This code is published for viewing only. It may not be copied, modified, redistributed or used in any other project without written permission. See [LICENSE](nadefront/LICENSE).
