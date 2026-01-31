import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Neg_Fun_0001",
    name: "No spaces",
    input: "apithmaaluvaadiyapaeththe gihinbalamudha",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0002",
    name: "Wrong spellings",
    input: "kalabala venna epaa. dhaen polisiyene.",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0003",
    name: "Mixed symbols",
    input: "oyaata!mQQnaethuvainnapuLuvandha?",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0004",
    name: "No spaces",
    input: "meekanamharimakaradharayak?",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0005",
    name: "Wrong spelling",
    input: "ee fotoo ekee oyaa maara lassaanaayi.",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0006",
    name: "Mixed symbols",
    input: "mama! hoDHAyi",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0007",
    name: "Numbers only",
    input: "45287",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0008",
    name: "Mixed symbols",
    input: "mama oyataa#adhareyi.",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0009",
    name: "Wrong spellings",
    input: "haemaveleema oyaat puLavan raNdu venna vitharayi.",
    expected: "something-wrong",
  },
  {
    id: "Neg_Fun_0010",
    name: "Numbers only",
    input: "10/12/2025",
    expected: "something-wrong",
  },
];

test.describe("Negative Functional Tests (Expected to Fail)", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');
      // Force the test to always fail for demonstration
      expect(false).toBe(true);
      await page.close();
    });
  }
});
