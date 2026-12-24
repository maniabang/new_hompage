// Server-only display selection. Unset or any other value shows the portfolio.
export function siteMode(): "portfolio" | "hooves" {
  return process.env.hooves === "true" ? "hooves" : "portfolio";
}
