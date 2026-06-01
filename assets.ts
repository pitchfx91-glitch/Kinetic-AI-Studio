// Place your high-resolution images in public/assets/
// Using `as const` for strict TypeScript literal types
export const ASSETS = {
  unprocessed: '/assets/unprocessed.jpg', // Your raw flat-lay or factory product photo
  processed: '/assets/processed.jpg'      // Your premium, hyper-realistic AI editorial campaign render
} as const;

// Type export for use in components
export type AssetKey = keyof typeof ASSETS;
export type AssetPath = typeof ASSETS[AssetKey];
