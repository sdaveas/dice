export default async (page) => {
  const base = page.url().split('?')[0];
  const failures = [];
  page.on('console', m => { if (m.type() === 'error') failures.push(m.text()); });

  // Run the page's own self-check and fail on any logged FAIL.
  await page.goto(base + '?selftest');
  await page.waitForTimeout(800);
  if (failures.length) throw new Error('selftest failures: ' + failures.join(' | '));

  // Extra checks for the new dice.
  await page.goto(base);
  await page.evaluate(() => {
    const assert = (ok, msg) => { if (!ok) throw new Error('FAIL ' + msg); };
    assert(SIDES.includes(2), 'd2 is supported');
    assert(SIDES.includes(3), 'd3 is supported');
    assert(JSON.stringify(parseExpr('d2')) === '[{"sides":2,"n":1}]', 'parses d2');
    assert(JSON.stringify(parseExpr('2d3')) === '[{"sides":3,"n":2}]', 'parses d3');
    const two = Array.from({ length: 400 }, () => rollOne(2));
    assert(Math.min(...two) >= 1 && Math.max(...two) <= 2 && new Set(two).size === 2, 'd2 rolls in 1..2');
    const three = Array.from({ length: 400 }, () => rollOne(3));
    assert(Math.min(...three) >= 1 && Math.max(...three) <= 3 && new Set(three).size === 3, 'd3 rolls in 1..3');
  });

  // Show both new dice in one roll.
  await page.fill('#expr', '');
  await page.locator('#expr').pressSequentially('d2 + d3');
  await page.press('#expr', 'Enter');
  await page.waitForSelector('#dice.done');
};
