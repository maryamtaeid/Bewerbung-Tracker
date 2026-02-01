import { test, expect } from "@playwright/test";
import { validateApp } from "../../public/js/validators.js"; 

test("fails when required fields are missing", async () => {
  const result = validateApp({ company: "", position: "" });
  expect(result.isValid).toBe(false);
  expect(result.errors.company).toBeTruthy();
  expect(result.errors.position).toBeTruthy();
});

test("fails when jobLink is invalid", async () => {
  const result = validateApp({ company: "X", position: "Y", jobLink: "notaurl" });
  expect(result.isValid).toBe(false);
  expect(result.errors.jobLink).toBeTruthy();
});

test("passes for a valid app", async () => {
  const result = validateApp({ company: "X", position: "Y", jobLink: "https://example.com" });
  expect(result.isValid).toBe(true);
  expect(Object.keys(result.errors).length).toBe(0);
});
