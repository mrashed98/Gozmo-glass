# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run Metro bundler
npm start

# Launch on device/simulator
npm run ios
npm run android

# iOS — first time or after native dep changes
bundle install && bundle exec pod install

# Type-check (no emit)
npm run typecheck

# Lint
npm run lint
npm run lint:fix

# Test (all)
npm test

# Test (single file)
npm test -- --testPathPattern="path/to/file"

# Test (watch mode)
npm test -- --watch
```

## Branch & Development Lifecycle

```
feature/your-thing  →  PR → sanity  →  PR → main
```

- **Feature branches** always cut from `sanity`, never from `main`.
- **`sanity`** is the release integration branch. All work for a release cycle merges here first and is tested end-to-end before a final PR goes to `main`.
- **`main`** is production. Only `sanity` PRs (or hotfix PRs in emergencies) land here.

Both `main` and `sanity` are protected by GitHub Rulesets (IDs 17002234 and 17002242):

- Direct pushes are blocked — all changes must come via PR.
- 0 required reviewers (solo project); you merge your own PRs.
- **Required passing checks before merge:** `Lint`, `Type Check`, `Test`, `Conventional Commits`.
- Linear history enforced — squash or rebase only, no merge commits.
- Branch deletion blocked; force pushes blocked.
- Admin bypass is available for emergencies.

### Commit format

Enforced locally by commitlint (husky `commit-msg` hook) and on PRs by CI:

```
<type>: <subject>          # subject must not start with uppercase
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Max header length: 100 chars.

The pre-commit hook runs `lint-staged`: ESLint + Prettier on staged `.ts`/`.tsx` files, Prettier on `.js`/`.json`/`.md`.

## Architecture

### Entry point & navigation

`App.tsx` → `SafeAreaProvider` → `AppNavigator` (contains `NavigationContainer`).

`AppNavigator` (`src/navigation/AppNavigator.tsx`) owns the root native stack and exports `RootStackParamList`. All type-safe navigation params are defined there — add new routes to that type first.

`TabNavigator` (`src/navigation/TabNavigator.tsx`) is mounted as the `Main` screen inside the root stack. It owns `MainTabParamList` and renders a fully custom tab bar (no default RN tab bar).

Navigation flow:

```
Onboarding → AuthWelcome → [Phone→OTP | Email | OAuth] → AuthAge → AuthUsername → Main
                                                                                     ├── Play (HomeScreen)
                                                                                     ├── Catalog
                                                                                     ├── Clubs
                                                                                     ├── Chat
                                                                                     ├── Events
                                                                                     └── Me
```

Modal/detail screens pushed onto the root stack (not the tabs): `GameDetail`, `Lobby`, `JoinRoom`, `ImposterGame`, `ClubDetail`, `ChatRoom`, `Leaderboard`, `Settings`.

Screens that need to navigate to root-stack routes from inside a tab must use `CompositeScreenProps` — see `HomeScreen.tsx` for the pattern.

### Design system — Liquid

All tokens live in `src/theme/`:

- `colors.ts` — `Colors` object (bgVoid `#040C14`, orb `#4EEBC8`, gold `#F7C44A`, fg1/fg2/fg3, gain/loss, category colors) and `CategoryColors` map keyed by `GameCategory`.
- `index.ts` — re-exports `Colors`, `CategoryColors`, and the static scales: `Spacing`, `Radius`, `FontSize`, `FontWeight`, `Typography`.

Always import from `../../theme` (the barrel), never from `colors.ts` directly.

### Shared components (`src/components/`)

| Component   | Key props / notes                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Icon`      | `name: IconName` — fixed union of ~45 SVG paths via react-native-svg. Check `IconName` type before using a name; not all Lucide icons exist here. |
| `GButton`   | `variant`: `primary` (gold gradient) \| `orb` (teal) \| `danger` \| `secondary` \| `ghost` \| `outline`. `size`: `sm \| md \| lg`.                |
| `GlassCard` | Semi-transparent card with optional 2px `accentColor` top stripe. Accepts `StyleProp<ViewStyle>` for `style`.                                     |
| `Avatar`    | Deterministic gradient color from name hash. Accepts `size`, `status` dot.                                                                        |
| `GameArt`   | Abstract SVG hero art keyed by `GameCategory`. Used in `GameTile` and `GameDetailScreen`.                                                         |
| `GozmoOrb`  | Animated glow sphere. States: `idle \| excited \| danger \| quiet`.                                                                               |

### Data layer (`src/data/`)

Static mock data only — no API calls yet. `games.ts` exports `GAMES: Game[]` and `getGameById`. `friends.ts` exports `FRIENDS`, `ACTIVE_ROOMS`, `CLUBS`, `DM_LIST`, `EVENTS_DATA`, `LEADERBOARD`. Import from the barrel `../../data`.

The `Game` type's `cat` field (`GameCategory`) drives color throughout the app via `CategoryColors` — keep it consistent when adding games.

### Screen conventions

Every screen:

- Wraps content in `LinearGradient` with `[Colors.bgVoid, Colors.bgBase, Colors.bgVoid]` as the root background.
- Uses `useSafeAreaInsets()` to pad the top/bottom of `ScrollView` content — no `SafeAreaView` wrappers.
- Sets `<StatusBar barStyle="light-content" />` at the top of the render.
- Defines its `styles` via `StyleSheet.create` at the bottom of the file.

### Key dependencies

| Package                          | Purpose                               |
| -------------------------------- | ------------------------------------- |
| `@react-navigation/native-stack` | Root stack navigator                  |
| `@react-navigation/bottom-tabs`  | Tab navigator (custom bar)            |
| `react-native-linear-gradient`   | Screen backgrounds and button fills   |
| `react-native-svg`               | All icons and game art                |
| `react-native-safe-area-context` | Insets (used via hook, not component) |
| `react-native-screens`           | Native screen optimization            |
