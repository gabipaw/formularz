// Testy e2e formularza rejestracji z walidacją.
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("przycisk Zarejestruj jest zablokowany na starcie", async ({ page }) => {
  await expect(page.getByTestId("submit")).toBeDisabled();
});

test("niepoprawny e-mail pokazuje błąd i blokuje wysyłkę", async ({ page }) => {
  await page.fill("#email", "to-nie-email");
  await expect(page.getByTestId("err-email")).toHaveText(/poprawny adres/i);
  await expect(page.getByTestId("submit")).toBeDisabled();
});

test("hasło krótsze niż 8 znaków pokazuje błąd", async ({ page }) => {
  await page.fill("#password", "krotkie");
  await expect(page.getByTestId("err-password")).toHaveText(/min\. 8 znaków/i);
  await expect(page.getByTestId("submit")).toBeDisabled();
});

test("niezgodne hasła pokazują błąd", async ({ page }) => {
  await page.fill("#email", "ty@przyklad.pl");
  await page.fill("#password", "Silne!Haslo123");
  await page.fill("#confirm", "Inne!Haslo123");
  await expect(page.getByTestId("err-confirm")).toHaveText(/nie są identyczne/i);
  await expect(page.getByTestId("submit")).toBeDisabled();
});

test("wskaźnik siły hasła: słabe vs mocne", async ({ page }) => {
  await page.fill("#password", "aaaaaaaa");
  await expect(page.getByTestId("strength")).toHaveText(/słabe/i);

  await page.fill("#password", "Silne!Haslo123");
  await expect(page.getByTestId("strength")).toHaveText(/mocne/i);
});

test("poprawne dane odblokowują przycisk i pokazują „Konto utworzone”", async ({ page }) => {
  await page.fill("#email", "ty@przyklad.pl");
  await page.fill("#password", "Silne!Haslo123");
  await page.fill("#confirm", "Silne!Haslo123");

  const submit = page.getByTestId("submit");
  await expect(submit).toBeEnabled();
  await submit.click();

  await expect(page.getByTestId("success")).toBeVisible();
  await expect(page.getByTestId("success")).toContainText("Konto utworzone");
});

test("walidacja działa na żywo (przy zmianie pola, nie tylko przy submit)", async ({ page }) => {
  // wpisujemy zły e-mail — błąd pojawia się bez klikania submit
  await page.fill("#email", "zle");
  await expect(page.getByTestId("err-email")).not.toHaveText("");
  // poprawiamy — błąd znika
  await page.fill("#email", "ok@przyklad.pl");
  await expect(page.getByTestId("err-email")).toHaveText("");
});
