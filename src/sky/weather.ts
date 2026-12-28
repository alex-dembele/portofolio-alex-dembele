/**
 * Every section of the site has its own weather. The engine blends between them
 * as you scroll. Altitude only ever goes down: 4,040 m at the top of the page,
 * sea level at the bottom.
 */
export interface Weather {
  altitude: number; // km
  yaw: number;
  pitch: number;
  sun: [elevation: number, azimuth: number]; // degrees, azimuth 0 = straight ahead
  zenith: string;
  mid: string;
  horizon: string;
  light: string;
  shade: string;
  base: number;
  top: number;
  cover: number;
  density: number;
  tower: number;
  stretch: number;
  wind: number;
  haze: number;
  glow: number;
  power: number; // sunlight strength
  stars: number;
  city: number;
  bow: number;
  storm: number;
  disc: number;
  dim: [corner: number, overall: number]; // keeps the text readable
}

const calm = { tower: 0.15, stretch: 1, wind: 0.02, haze: 0.045, glow: 1, power: 1, stars: 0, city: 0, bow: 0, storm: 0, disc: 1, dim: [0.85, 0] as [number, number], yaw: 0, density: 1.5 };

export const weather = {
  dawn: {
    ...calm, altitude: 4.04, pitch: 0.1, sun: [6, 1],
    zenith: "#1d3f69", mid: "#7f93ad", horizon: "#f6b98c", light: "#ffb780", shade: "#64769c",
    base: 1.1, top: 3.0, cover: 0.62, haze: 0.04, glow: 1.2, power: 1.15,
  },
  inside: {
    ...calm, altitude: 2.45, pitch: 0.14, sun: [28, -10],
    zenith: "#8fb0cb", mid: "#cbd8df", horizon: "#f3e6d8", light: "#fff0dd", shade: "#b9c8d6",
    base: 1.0, top: 3.6, cover: 0.86, density: 0.9, haze: 0.12, dim: [0, 0],
  },
  openrisk: {
    ...calm, altitude: 1.95, pitch: 0.2, sun: [4, 13],
    zenith: "#101d2a", mid: "#33505c", horizon: "#e0a062", light: "#ffb469", shade: "#2f4452",
    base: 2.35, top: 7.5, cover: 0.66, density: 1.9, tower: 0.75, haze: 0.022, glow: 0.9, storm: 0.25,
  },
  "aws-infrastructure-with-terraform": {
    ...calm, altitude: 1.7, pitch: 0.17, sun: [44, 62],
    zenith: "#0c4585", mid: "#3d86c4", horizon: "#bcdcea", light: "#fff6e6", shade: "#86a9cb",
    base: 0.45, top: 1.35, cover: 0.44, density: 1.6, haze: 0.03, glow: 0.6, disc: 0,
  },
  "deployment-control-center": {
    ...calm, altitude: 1.35, pitch: 0.24, sun: [34, 74],
    zenith: "#0f4a6e", mid: "#4c97ad", horizon: "#d3e6df", light: "#fff1d0", shade: "#6d97a8",
    base: 2.3, top: 3.5, cover: 0.47, density: 1.3, stretch: 0.3, wind: 0.3, haze: 0.03, glow: 0.8,
  },
  "threat-detection-system": {
    ...calm, altitude: 0.7, pitch: 0.19, sun: [12, 150],
    zenith: "#0a1018", mid: "#1b2733", horizon: "#5d7384", light: "#a9c0d4", shade: "#1f2c38",
    base: 1.45, top: 5.2, cover: 0.72, density: 2, tower: 0.3, wind: 0.07, haze: 0.026, glow: 0, power: 0.9, storm: 1, disc: 0,
  },
  "disaster-recovery-pipeline": {
    ...calm, altitude: 0.5, pitch: 0.21, sun: [11, 172],
    zenith: "#24445a", mid: "#527a88", horizon: "#e6bd9a", light: "#ffd2a6", shade: "#587891",
    base: 1.2, top: 3.4, cover: 0.5, density: 1.5, tower: 0.6, haze: 0.02, glow: 0, power: 1.15, bow: 1, disc: 0,
  },
  dusk: {
    ...calm, altitude: 0.32, pitch: 0.24, sun: [1.5, -16],
    zenith: "#0d1c33", mid: "#263f5c", horizon: "#c4683f", light: "#ff8450", shade: "#213149",
    base: 2.2, top: 3.2, cover: 0.42, density: 0.9, stretch: 0.4, haze: 0.03, glow: 0.5, power: 0.8, stars: 0.12, city: 0.3, dim: [0.5, 0.42],
  },
  night: {
    ...calm, altitude: 0.14, pitch: 0.36, sun: [28, 120],
    zenith: "#050b17", mid: "#0c1a2d", horizon: "#1f3a52", light: "#6d8db5", shade: "#0f1c2c",
    base: 2.4, top: 3.2, cover: 0.22, density: 0.7, stretch: 0.5, haze: 0.03, glow: 0, power: 0.25, stars: 1, city: 0.7, disc: 0,
  },
  shore: {
    ...calm, altitude: 0.013, pitch: 0.13, sun: [-3, -20],
    zenith: "#081527", mid: "#1b3a55", horizon: "#c9785a", light: "#ff9a6a", shade: "#1b2c42",
    base: 1.9, top: 2.9, cover: 0.42, density: 0.9, stretch: 0.45, haze: 0.025, glow: 0.5, power: 0.7, stars: 0.6, city: 1, disc: 0, dim: [0.3, 0.3],
  },
} satisfies Record<string, Weather>;

export type WeatherName = keyof typeof weather;

/** One line of forecast per project. */
export const forecast: Record<string, string> = {
  openrisk: "A storm is building. What would it cost you?",
  "aws-infrastructure-with-terraform": "Clear sky, and solid ground underneath",
  "deployment-control-center": "Steady wind, everything moving one way",
  "threat-detection-system": "Lightning, stopped before it lands",
  "disaster-recovery-pipeline": "The storm has passed and the light is back",
};
