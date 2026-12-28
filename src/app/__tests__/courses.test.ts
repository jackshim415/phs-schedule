import { expect, it } from "vitest";
import { GET } from "../courses.json/route";

function request(query = "") {
  return GET(new Request("https://phs-schedule.com/courses.json" + query));
}

it("defaults to the configured catalog", async () => {
  expect(await request().json()).toEqual(await request("?year=2027-28").json());
});

it("lists distinct offered courses with schedule labels and flags", async () => {
  const { year, courses } = await request("?year=2027-28").json();
  expect(year).toBe("2027-28");
  const names = new Set();
  for (const course of courses) {
    names.add(course.name);
    expect(course.shortName.trim()).toBeTruthy();
  }
  expect(names.size).toBe(courses.length);
  expect(names.size).toBe(130);
  expect(names.has("The Joy of Computing")).toBe(false);
  expect(courses).toContainEqual({
    name: "AP U.S. History", shortName: "APUSH", weighted: true, honors: false, ap: true,
  });
  for (const [name, honors, weighted] of [
    ["French 4 Honors", true, true],
    ["Linear Algebra", false, true],
    ["Art I", false, false],
  ]) {
    expect(courses).toContainEqual(expect.objectContaining({ name, honors, weighted, ap: false }));
  }
});

it.each(["", "2026-27", "__proto__"])("rejects unavailable year %s", async (year) => {
  const response = request("?year=" + year);
  expect(response.status).toBe(404);
  expect((await response.json()).availableYears).toContain("2027-28");
});
