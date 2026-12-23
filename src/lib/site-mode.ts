// Server-only display selection. The demo flag does not grant workspace access.
export function siteMode(): "portfolio" | "cutdesk" | "hooves" {
  if (process.env.hooves === "true") return "hooves";
  return process.env.SITE_MODE === "cutdesk" ? "cutdesk" : "portfolio";
}
