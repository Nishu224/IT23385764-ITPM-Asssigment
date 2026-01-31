import { test, expect } from "@playwright/test";

// Increase navigation timeout for all tests in this file
test.use({ navigationTimeout: 60000 });

const testCases = [
  {
    id: "Pos_Fun_0001",
    name: "Greeting phrase",
    input: "oyaa saniipendha?",
    expected: "ඔයා සනීපෙන්ද?",
  },
  {
    id: "Pos_Fun_0002",
    name: "Compound sentence",
    input: "adha mama gamanak yanavaa heta ennam.",
    expected: "අද මම ගමනක් යනවා හෙට එන්නම්.",
  },
  {
    id: "Pos_Fun_0003",
    name: "Simple sentence",
    input: "mama mehee edhdhii beheth aragena aavaa.",
    expected: "මම මෙහේ එද්දී බෙහෙත් අරගෙන ආවා.",
  },
  {
    id: "Pos_Fun_0004",
    name: "past sentence",
    input: "magee pissuva hoDHA veyi kiyalaa hithalaa mama beheth ganna eka naevaeththuvaa.",
    expected: "මගේ පිස්සුව හොඳ වෙයි කියලා හිතලා මම බෙහෙත් ගන්න එක නැවැත්තුවා.",
  },
  {
    id: "Pos_Fun_0005",
    name: "Simple sentence",
    input: "oyaata vihiluvakdha? meeka aathal ekakata ganna epaa.",
    expected: "ඔයාට විහිලුවක්ද? මේක ආතල් එකකට ගන්න එපා.",
  },
  {
    id: "Pos_Fun_0006",
    name: "Simple sentence",
    input: " magee yakaa avussanna epaa aaya kiyannaee.",
    expected: "මගේ යකා අවුස්සන්න එපා ආය කියන්නෑ.",
  },
  {
    id: "Pos_Fun_0007",
    name: "Question sentence",
    input: "oyaata amaarudha?",
    expected: "ඔයාට අමාරුද?",
  },
  {
    id: "Pos_Fun_0008",
    name: "Motivation phrase",
    input: "oyaata eeka anivaarAyenma karanna puLuvan",
    expected: "ඔයාට ඒක අනිවාරයෙන්ම කරන්න පුළුවන්",
  },
  {
    id: "Pos_Fun_0009",
    name: "Mixed-language input",
    input: "mama heta trip ekak yanavaa",
    expected: "මම හෙට trip එකක් යනවා",
  },
  {
    id: "Pos_Fun_0010",
    name: "Mixed-language input",
    input: "Teams meeting ekee link eka WhatsApp karanna puLuvandha? LinkedIn profile eka check karanna.",
    expected: "Teams meeting එකේ link එක WhatsApp කරන්න පුළුවන්ද? LinkedIn profile එක check කරන්න",
  },
  {
    id: "Pos_Fun_0011",
    name: "Simple sentence",
    input: "mee issoo themparaadhuva nam harima rasayi.",
    expected: "මේ ඉස්සෝ තෙම්පරාදුව නම් හරිම රසයි.",
  },
  {
    id: "Pos_Fun_0012",
    name: "Simple sentence",
    input: "mee tharam raha dhaval kaeemak nam mama kaalekin kaeevee naee.",
    expected: "මේ තරම් රහ දවල් කෑමක් නම් මම කාලෙකින් කෑවේ නෑ.",
  },
  {
    id: "Pos_Fun_0013",
    name: "Simple sentence",
    input: "hari ehenam dhaen api uyanna patan gamu.",
    expected: "හරි එහෙනම් දැන් අපි උයන්න පටන් ගමු.",
  },
  {
    id: "Pos_Fun_0014",
    name: "Simple sentence",
    input: "dhaen hoDHAtama raee velaa,mama gedhara yannam.",
    expected: "දැන් හොඳටම රෑ වෙලා,මම ගෙදර යන්නම්.",
  },
  {
    id: "Pos_Fun_0015",
    name: "Simple sentence",
    input: "dhaen mata harima mahansi.",
    expected: "දැන් මට හරිම මහන්සි.",
  },
  {
    id: "Pos_Fun_0016",
    name: "Compound sentence",
    input: "mama gedhara yanavaa.oyaa enavadha?",
    expected: "මම ගෙදර යනවා.ඔයා එනවද?",
  },
  {
    id: "Pos_Fun_0017",
    name: "Question sentence ",
    input: "siraavatama api ehee yanavadha?",
    expected: "සිරාවටම අපි එහේ යනවද?",
  },
  {
    id: "Pos_Fun_0018",
    name: "Mixed language",
    input: "magee request eka accept karaadha?",
    expected: "මගේ request එක accept කරාද?",
  },
  {
    id: "Pos_Fun_0019",
    name: "Mixed language",
    input: "anee haloo mata nam epaa velaa thiyennee.",
    expected: "අනේ හලෝ මට නම් එපා වෙලා තියෙන්නේ.",
  },
  {
    id: "Pos_Fun_0020",
    name: "Question sentence",
    input: "api heta gamanak yanna inne oyath enavadha?",
    expected: "අපි හෙට ගමනක් යන්න ඉන්නේ ඔයත් එනවද?",
  },
  {
    id: "Pos_Fun_0021",
    name: "Question sentence",
    input: "mama havasata pansal yanavaa. oyath enavadha?",
    expected: "මම හවසට පන්සල් යනවා. ඔයත් එනවද?",
  },
  {
    id: "Pos_Fun_0022",
    name: "Question sentence",
    input: "oyaata dhaen leda saniipadha?",
    expected: "ඔයාට දැන් ලෙඩ සනීපද?",
  },
  {
    id: "Pos_Fun_0023",
    name: "Mixed language",
    input: "dhaen exam ekath LaGAyi needha? ",
    expected: "දැන් exam එකත් ළඟයි නේද? ",
  },
  {
    id: "Pos_Fun_0024",
    name: "Mixed language",
    input: "Wow lassana aeDHumak kavadhdha gaththee?",
    expected: "Wow ලස්සන ඇඳුමක් කවද්ද ගත්තේ?",
  },
];

test.describe("Positive Functional Tests", () => {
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
      await expect(outputBox).toContainText(tc.expected, { timeout: 10000 });
      const output = await outputBox.textContent();
      expect(output).toContain(tc.expected);
      await page.close();
    });
  }
});
