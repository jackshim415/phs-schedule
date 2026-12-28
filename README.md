# phs-schedule

Source code for [phs-schedule.com](https://phs-schedule.com), a website that displays Piedmont High School's daily bell schedule and serves it as an ical.

## Course catalog

`GET /courses.json` defaults to the [2027–28 PHS catalog](https://docs.google.com/document/d/176D5qi21dqQs3BEOFeCCdlD98LA868_SOy9zTbeROP8/edit?tab=t.0).
Use `/courses.json?year=2027-28` to select a school year. Unknown years return HTTP 404 with `availableYears`.

The response contains `year` and a `courses` array. Each entry has a catalog `name`, a manually chosen `shortName`, and boolean `weighted`, `honors`, and `ap` flags.
The snapshot excludes courses marked unavailable, combines repeated listings and term variants, and groups sports under PE Athletics.

The catalog does not specify GPA weighting. This configuration assumes AP, Honors and dual enrollment courses are weighted. Verify this assumption before using the data for GPA calculations.

To add a year, copy [the annual file](src/lib/courses/2027-28.ts), update the source link and offerings, then import it into [the route](src/app/courses.json/route.ts) and add a catalog entry. Change `defaultYear` when ready and update the default-year test.
The helper detects AP prefixes and the word Honors. Override individual flags with the third argument, e.g. `course("Linear Algebra", "Linear Algebra", { weighted: true })`.
Run `npx vitest run src/app/__tests__/courses.test.ts` to verify the endpoint. Changes take effect on redeployment.
