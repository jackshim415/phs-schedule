import courses2027 from "@/lib/courses/2027-28";

const catalogs = new Map([["2027-28", courses2027]]);
const defaultYear = "2027-28";

export function GET(request: Request) {
  const year = new URL(request.url).searchParams.get("year") ?? defaultYear;
  const courses = catalogs.get(year);
  if (!courses) {
    return Response.json(
      { error: "Unknown school year", availableYears: [...catalogs.keys()] },
      { status: 404 },
    );
  }
  return Response.json({ year, courses });
}
