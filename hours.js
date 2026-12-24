// Hours as published on Toast. Index 0 = Sunday. Minutes from midnight.
const h = (a, b) => [a * 60, b * 60];
export const WEEK = [[h(11, 15), h(17, 21)], [], [h(11.5, 14.5), h(17.5, 21.5)], [h(11.5, 14.5), h(17.5, 21.5)], [h(11.5, 14.5), h(17.5, 21.5)], [h(11, 15), h(17, 22)], [h(11, 15), h(17, 22)]];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const clock = (m) => `${((Math.floor(m / 60) + 11) % 12) + 1}${m % 60 ? ":" + String(m % 60).padStart(2, "0") : ""} ${m < 720 ? "am" : "pm"}`;

// What to tell someone at this moment, in the restaurant's own time zone.
export function status(date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(date).map((x) => [x.type, x.value]));
  const day = DAYS.indexOf(p.weekday), now = p.hour * 60 + Number(p.minute);
  for (const [a, b] of WEEK[day]) { if (now >= a && now < b) return { day, open: true, text: `Open now, until ${clock(b)}` }; if (now < a) return { day, open: false, text: `Closed now, opens at ${clock(a)} today` }; }
  for (let i = 1; i < 8; i++) { const d = (day + i) % 7; if (WEEK[d].length) return { day, open: false, text: `Closed now, opens ${i === 1 ? "tomorrow" : DAYS[d]} at ${clock(WEEK[d][0][0])}` }; }
}
