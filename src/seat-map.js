import flagsmith from "./flagsmith-client.js";

// A/B test: Flagsmith picks "classic", "dark" or "high_contrast" per user, by the weights in flags/*.yaml.
export function seatMapTheme() {
  return flagsmith.getValue("seat_map_theme") ?? "classic";
}
