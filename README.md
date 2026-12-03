# Shoplify

**Shopping made simpler.**

Shoplify is a React Native shopping list application built with Expo. It helps users organise shopping items, manage quantities and prices, track purchased items, and keep their shopping list saved locally between app sessions.

## Features

- **Manage shopping items:** Add, edit and delete shopping list items.
- **Track purchases:** Mark items as purchased or not purchased.
- **Manage quantities:** Increase or decrease item quantities.
- **Optional pricing:** Add unit prices and view estimated shopping totals.
- **Shopping summary:** View the number of items, purchased items and estimated total.
- **Clear purchased items:** Remove purchased items with confirmation.
- **Local persistence:** Shopping list data is stored on the device using AsyncStorage.
- **Input validation:** Validate item details using Zod.
- **User feedback:** Receive feedback for successful actions and errors.
- **Responsive interface:** Designed for mobile devices with system-based appearance support.

## Technology Stack

| Technology          | Purpose                              |
| ------------------- | ------------------------------------ |
| React Native        | Mobile application framework         |
| Expo SDK 58         | Development and application tooling  |
| TypeScript          | Type safety                          |
| Expo Router         | File-based navigation                |
| Redux Toolkit       | Application state management         |
| React Redux         | Connecting React components to Redux |
| AsyncStorage        | Local data persistence               |
| Zod                 | Input and data validation            |
| Jest                | Automated testing                    |
| Jest Expo           | Expo-compatible testing environment  |
| Lucide React Native | Icons                                |

## Prerequisites

Before running Shoplify, install:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Expo Go](https://expo.dev/go) on a compatible mobile device, or an Android emulator.
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/).

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/surprise2024-cpu/react-native-shopping-list-app.git
   ```

2. Navigate into the project directory:

   ```bash
   cd react-native-shopping-list-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npx expo start
   ```

5. Open the application using Expo Go by scanning the QR code displayed in the terminal, or use a supported emulator.

## Running the Application

The following commands are available:

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm start`       | Starts the Expo development server            |
| `npm run android` | Starts the application on an Android emulator |
| `npm run ios`     | Starts the application on an iOS simulator    |
| `npm run web`     | Starts the web development target             |
| `npx expo start`  | Starts the Expo development server            |

Some targets require their respective development environments to be installed and configured.

## Testing and Code Quality

Shoplify uses Jest and Jest Expo for automated testing.

Run the complete test suite:

```bash
npx jest --runInBand
```

Alternatively:

```bash
npm test -- --runInBand
```

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Run ESLint:

```bash
npm run lint
```

Check Git changes for whitespace errors:

```bash
git diff --check
```

The project passed its final verification on 3 December 2026:

- 5 Jest test suites passed.
- 39 automated tests passed.
- TypeScript compilation check passed.
- Expo lint passed.
- Git diff whitespace check passed.

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
│
├── components/
│   ├── common/
│   │   ├── AppHeader.tsx
│   │   ├── ConfirmModal.tsx
│   │   ├── FloatingAddButton.tsx
│   │   ├── ItemActionMenu.tsx
│   │   └── ShoplifyToast.tsx
│   │
│   └── shopping/
│       ├── AddEditItemForm.tsx
│       ├── AddEditItemSheet.tsx
│       ├── ShoppingItemList.tsx
│       ├── ShoppingItemRow.tsx
│       └── ShoppingSummary.tsx
│
├── constants/
│   └── theme.ts
│
├── features/
│   └── shopping/
│       ├── shoppingSlice.ts
│       ├── shoppingSlice.test.ts
│       ├── useClearPurchased.ts
│       ├── useItemActions.ts
│       └── useSubmitItem.ts
│
├── schemas/
│   ├── shopping.ts
│   └── shopping.test.ts
│
├── services/
│   ├── shoppingStorage.ts
│   ├── shoppingStorage.test.ts
│   └── shoppingStorage.failures.test.ts
│
├── store/
│   ├── hooks.ts
│   ├── store.ts
│   └── store.integration.test.ts
│
├── types/
│   └── shopping.ts
│
└── utils/
    └── toast.ts
```

## Data Persistence

Shoplify stores shopping list data locally using AsyncStorage.

The application loads saved shopping items during startup and restores the Redux state. Changes to the shopping list are persisted locally.

No user account, remote database or cloud synchronisation is required.

## Documentation

Additional documentation is available in the `docs/` directory:

- `USER_GUIDE.md` — instructions for using Shoplify.

## Project Information

- **Project:** Shoplify
- **Version:** 1.0.0
- **Platform:** React Native with Expo
- **Application orientation:** Portrait
- **State management:** Redux Toolkit
- **Persistence:** AsyncStorage
