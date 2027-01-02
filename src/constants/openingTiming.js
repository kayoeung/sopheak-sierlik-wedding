/**
 * Central timing constants for the ~6.2s fairytale gate opening animation.
 * Edit these values in one place to tune the choreography.
 */
export const OPENING_TIMING = {
  // 0.0s -> 0.5s: button, couple names, and guest badge gently fade while S & S crest glows brighter
  textFadeMs: 500,

  // 0.5s -> 2.5s (2.0s swing): ornate frosted-glass double gates swing slowly inward in 3D
  gateSwingDelayMs: 500,
  gateSwingMs: 2000,

  // 1.5s -> 4.8s (3.3s glide): smooth forward zoom into garden-path.png (scale 1 -> 1.18)
  gardenGlideDelayMs: 1500,
  gardenGlideMs: 3300,

  // 2.6s -> 5.4s (2.8s wave): staggered wave of pastel/cobalt blue butterflies sweeps across
  butterflyWaveStartMs: 2600,
  butterflyWaveMs: 2800,

  // 4.8s -> 6.2s (1.4s fade): smooth cross-fade into the main Hero section (floral-arch.png)
  heroFadeDelayMs: 4800,
  heroFadeMs: 1400,

  // Total duration before WaxSealGate unmounts cleanly
  totalMs: 6200,

  // Fast gentle fade when prefers-reduced-motion is enabled
  reducedMotionMs: 340,
};
