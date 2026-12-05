# Shared Architecture & Feature Boundary Rules

The monorepo contains a centralized, modular business logic layer: `@cake-planet/shared` located at `packages/shared/`.

## 1. 100% Platform-Agnostic Guarantee
- **PROHIBITED in `@cake-planet/shared`**:
  - `window`, `document`, `navigator`, or browser DOM APIs.
  - `react-native`, `expo-*`, or native device hooks.
  - HTML tags (`<div>`, `<span>`, `<button>`) or Native elements (`<View>`, `<Text>`).
  - CSS styling or Tailwind class utilities.
- **PERMITTED in `@cake-planet/shared`**:
  - Pure TypeScript domain models (`src/types/`).
  - Validation rules using `zod` (`src/schemas/`).
  - Pure calculation & formatting utilities (`src/utils/`).
  - TanStack Query hooks, Zustand store creators, and Axios API factories.

## 2. Subpath Exports (Partial Importing)
Apps must import through granular modular paths rather than monolithic root imports:

```typescript
// Shared Customer Features
import { CustomizerSchema } from '@cake-planet/shared/schemas';
import { useCartStore } from '@cake-planet/shared/cart';
import { formatINR } from '@cake-planet/shared/utils';

// Web-Only Features (Imported ONLY by web/)
import { createAdminDispatchApi } from '@cake-planet/shared/admin-dispatch';
import { createAdminPricingApi } from '@cake-planet/shared/admin-pricing';
import { createAdminCrmApi } from '@cake-planet/shared/admin-crm';

// Native-Only Features (Imported ONLY by mobile/)
import { FragileInspectionChecklistSchema } from '@cake-planet/shared/rider-inspection';
import { createRiderRouteApi } from '@cake-planet/shared/rider-route';
```

## 3. Storage Inversion
State stores with persistence must never hardcode `localStorage` or `MMKV`. Use the injected `IStorage` interface:
- `web/` supplies `window.localStorage`.
- `mobile/` supplies `MMKV` or `AsyncStorage`.

## 4. Hardware Inversion
Native features requiring camera, location, or tilt sensors:
- The data shape, schema validation, and API mutation endpoints live in `packages/shared/src/features/rider-*`.
- The physical device hardware call (`expo-camera`, `expo-location`, `expo-sensors`) is made inside the native UI component in `mobile/`, which then dispatches the validated payload to the shared hook.
