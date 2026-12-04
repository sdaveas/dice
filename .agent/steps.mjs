export default async (page) => {
  await page.fill('#expr', '');
  await page.locator('#expr').pressSequentially('2d63d12');
  await page.press('#expr', 'Enter');
  await page.waitForSelector('#dice.done');
};
