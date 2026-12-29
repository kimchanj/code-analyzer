const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch(
    process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {},
  );
  try {
    const page = await browser.newPage({
      hasTouch: true,
      isMobile: true,
      viewport: { width: 820, height: 1180 },
    });
    page.setDefaultTimeout(6000);
    await page.goto(
      process.env.TEST_URL ||
        require("node:url").pathToFileURL(
          require("node:path").resolve(__dirname, "../index.html"),
        ).href,
    );
    await page.waitForSelector("#load:enabled");
    const session = await page.context().newCDPSession(page);
    const touch = (type, ...points) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: points.map(([x, y], id) => ({ x, y, id })),
      });
    const rect = (sel) => page.locator(sel).boundingBox();
    const layout = async () => {
      const l = await rect("aside"),
        r = await rect("article"),
        m = await rect("#stage");
      console.log("panels", l?.width, m.width, r?.width);
      assert(m.width >= 350);
      assert(!l || l.x + l.width <= m.x + 1);
      assert(!r || m.x + m.width <= r.x + 1);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    };
    await layout();
    await page.tap("#left");
    await layout();
    await page.tap("#right");
    await layout();
    await page.tap("#right");
    await layout();
    const scale = async () => parseInt(await page.locator("#fit").innerText());
    let m = await rect("#stage"),
      x = Math.round(m.x + m.width / 2),
      y = Math.round(m.y + m.height / 2);
    let start = await rect("#map");
    await touch("touchStart", [x, y]);
    for (let i = 1; i <= 4; i++)
      await touch("touchMove", [x + 20 * i, y - 15 * i]);
    await touch("touchEnd");
    let end = await rect("#map");
    console.log("pan", end.x - start.x, end.y - start.y);
    assert(
      Math.abs(end.x - start.x - 80) < 3 && Math.abs(end.y - start.y + 60) < 3,
    );
    await touch("touchStart", [x - 60, y], [x + 60, y]);
    await touch("touchMove", [x - 90, y], [x + 90, y]);
    await touch("touchEnd");
    const zoomed = await rect("#map");
    assert.equal(await scale(), 150);
    assert(Math.abs((x - end.x) * 1.5 - (x - zoomed.x)) < 4);
    assert(Math.abs((y - end.y) * 1.5 - (y - zoomed.y)) < 4);
    await touch("touchStart", [x - 90, y], [x + 90, y]);
    await touch("touchMove", [x - 60, y], [x + 60, y]);
    await touch("touchEnd");
    assert.equal(await scale(), 100);
    await page.tap("#fit");
    await page.tap('#map [title$="/PetController.java"]');
    await layout();
    await page.tap('.node[title$="/Owner.java"]');
    assert.equal(await page.locator("#dockCode .hot em").innerText(), "68");
    await page.setViewportSize({ width: 1180, height: 820 });
    await page.tap("#left");
    await layout();
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForFunction(
      () => !document.querySelector("article").offsetWidth,
    );
    await layout();
    console.log("PASS tablet gestures");
  } finally {
    await browser.close();
  }
})();
