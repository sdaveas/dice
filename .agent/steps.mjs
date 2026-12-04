export default async (page) => {
  await page.fill('#expr', '2d6 + 3d12');
  await page.press('#expr', 'Enter');
  await page.waitForSelector('#dice.done');
};
