const path = require('path');
const XLSX = require('xlsx');
const { test, expect } = require('../../fixtures/test');

const workbook = XLSX.readFile(path.join(__dirname, '../../data/login_test_data.xlsx'));
const sheetName = workbook.Sheets['LoginTestData'] ? 'LoginTestData' : workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const cases = XLSX.utils
  .sheet_to_json(sheet, { defval: '' })
  .filter((c) => String(c.title).trim() !== '');

test.describe('Login', { tag: '@regression' }, () => {
  for (const c of cases) {
    test(`shows error for ${String(c.title).trim()}`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(String(c.user), String(c.pass));
      await expect(loginPage.error).toContainText(String(c.error));
    });
  }
});
