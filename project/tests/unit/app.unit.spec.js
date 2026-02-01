import { test, expect } from "@playwright/test";

// توجه: مسیر را دقیق مطابق پروژه‌ات گذاشتم
import {
  nextStatus,
  createAppFromForm,
  fillForm,
  toTimeSafe,
  sortApps,
  escapeCsv,
  appsToCsv
} from "../../public/js/app.js";

function makeForm(values = {}) {
  // یک mock ساده از form (بدون DOM)
  return {
    appId: { value: values.appId ?? "" },
    company: { value: values.company ?? "" },
    position: { value: values.position ?? "" },
    location: { value: values.location ?? "" },
    appliedDate: { value: values.appliedDate ?? "" },
    status: { value: values.status ?? "sent" },
    interviewDateTime: values.hasInterview
      ? { value: values.interviewDateTime ?? "" }
      : undefined,
    jobLink: { value: values.jobLink ?? "" },
    notes: { value: values.notes ?? "" },
    reset: () => {} // فقط برای اینکه اگر جایی صدا زده شد نشکند
  };
}

test.describe("app.js helpers (Playwright-only unit tests)", () => {
  test("nextStatus follows the flow + handles edge cases", () => {
    expect(nextStatus("draft")).toBe("sent");
    expect(nextStatus("sent")).toBe("interview");
    expect(nextStatus("interview")).toBe("interview"); // last stays
    expect(nextStatus("unknown")).toBe("sent"); // fallback
  });

  test("createAppFromForm trims values and reads fields correctly", () => {
    const form = makeForm({
      appId: " 123 ",
      company: "  TestCo ",
      position: " Dev ",
      location: " Graz ",
      appliedDate: "2026-02-01",
      status: "sent",
      hasInterview: true,
      interviewDateTime: "2026-02-10T10:00",
      jobLink: " https://example.com ",
      notes: " hello "
    });

    const app = createAppFromForm(form);

    expect(app.id).toBe("123");
    expect(app.company).toBe("TestCo");
    expect(app.position).toBe("Dev");
    expect(app.location).toBe("Graz");
    expect(app.appliedDate).toBe("2026-02-01");
    expect(app.status).toBe("sent");
    expect(app.interviewDateTime).toBe("2026-02-10T10:00");
    expect(app.jobLink).toBe("https://example.com");
    expect(app.notes).toBe("hello");
  });

  test("fillForm writes defaults safely", () => {
    const form = makeForm({ hasInterview: true });

    fillForm(form, {
      id: "1",
      company: "",
      position: undefined,
      location: null,
      appliedDate: "",
      status: "",
      interviewDateTime: "",
      jobLink: "",
      notes: ""
    });

    expect(form.appId.value).toBe("1");
    expect(form.company.value).toBe("");
    expect(form.position.value).toBe("");
    expect(form.location.value).toBe("");
    expect(form.appliedDate.value).toBe("");
    expect(form.status.value).toBe("sent"); // default
    expect(form.interviewDateTime.value).toBe("");
    expect(form.jobLink.value).toBe("");
    expect(form.notes.value).toBe("");
  });

  test("toTimeSafe returns null for empty/invalid and number for valid", () => {
    expect(toTimeSafe("")).toBeNull();
    expect(toTimeSafe(null)).toBeNull();
    expect(toTimeSafe("not-a-date")).toBeNull();

    const t = toTimeSafe("2026-02-01");
    expect(typeof t).toBe("number");
    expect(Number.isNaN(t)).toBe(false);
  });

  test("sortApps: company A-Z and Z-A", () => {
    const list = [
      { id: "3", company: "Bravo" },
      { id: "2", company: "Alpha" },
      { id: "1", company: "Charlie" }
    ];

    const az = sortApps(list, "company_az").map(a => a.company);
    expect(az).toEqual(["Alpha", "Bravo", "Charlie"]);

    const za = sortApps(list, "company_za").map(a => a.company);
    expect(za).toEqual(["Charlie", "Bravo", "Alpha"]);
  });

  test("sortApps: applied_newest puts missing dates last", () => {
    const list = [
      { id: "1", appliedDate: "" },
      { id: "2", appliedDate: "2026-01-01" },
      { id: "3", appliedDate: "2026-02-01" }
    ];

    const sorted = sortApps(list, "applied_newest").map(a => a.id);
    expect(sorted).toEqual(["3", "2", "1"]); // missing last
  });

test("escapeCsv quotes and escapes quotes", () => {
  expect(escapeCsv("a")).toBe('"a"');
  expect(escapeCsv('a"b')).toBe('"a""b"');

  // null/undefined => empty string (طبق پیاده‌سازی فعلی)
  expect(escapeCsv(null)).toBe("");
  expect(escapeCsv(undefined)).toBe("");
});


  test("appsToCsv creates headers + rows", () => {
    const csv = appsToCsv([
      {
        id: "1000",
        company: "Acme",
        position: "Engineer",
        location: "Graz",
        appliedDate: "2026-02-01",
        interviewDateTime: "",
        status: "sent",
        jobLink: "https://example.com",
        notes: "note"
      }
    ]);

    // header line
    expect(csv.split("\n")[0]).toContain("id,createdDate,company,position");

    // row contains fields
    expect(csv).toContain('"1000"');
    expect(csv).toContain('"Acme"');
    expect(csv).toContain('"Engineer"');
    expect(csv).toContain('"sent"');
    expect(csv).toContain('"https://example.com"');
  });
});
