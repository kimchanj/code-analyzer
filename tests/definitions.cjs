const { chromium } = require("playwright"),
  assert = require("assert");
(async () => {
  let b = await chromium.launch({
    ...(process.env.BROWSER_CHANNEL
      ? { channel: process.env.BROWSER_CHANNEL }
      : {}),
  });
  try {
    let p = await b.newPage({ viewport: { width: 1500, height: 900 } });
    p.setDefaultTimeout(3500);
    p.on("pageerror", (e) => console.log(e.message));
    await p.goto(
      require("node:url").pathToFileURL(
        require("node:path").resolve(__dirname, "../index.html"),
      ).href,
    );
    await p.waitForSelector("#load:enabled");
    for (let local of process.env.TEST_SOURCE ? [false, true] : [false]) {
      if (local) {
        await p
          .locator("#picker")
          .setInputFiles(require("path").resolve(process.env.TEST_SOURCE));
        await p.waitForSelector("#restore");
      }
      await p.fill("#find", "ClinicServiceTests.java");
      await p.click("#tree button");
      await p.locator("#info [data-src]").first().click();
      await p.click("#pin");
      for (let [m, l] of [
        ["setType", 73],
        ["getById", 43],
      ]) {
        let token = p
          .locator("#dockCode>div:nth-child(270) .methodLink")
          .filter({ hasText: m });
        await token.hover();
        console.log(
          await token.getAttribute("title"),
          await token.evaluate((e) => getComputedStyle(e).textDecorationLine),
        );
        let y = await p.locator("#dockCode").evaluate((e) => e.scrollTop);
        await token.click();
        console.log(await p.locator("#dockCode .hot").innerText());
        assert.equal(
          await p.locator("#dockCode .hot em").innerText(),
          String(l),
        );
        await p.locator(".fileTabs button").first().click();
        assert.equal(
          await p.locator("#dockCode").evaluate((e) => e.scrollTop),
          y,
        );
      }
      assert.equal(await p.locator(".fileTabs>div").count(), 3);
      await p.reload();
      await p.waitForSelector(".fileTabs");
      assert.equal(await p.locator(".fileTabs>div").count(), 3);
      console.log("PASS", local);
    }
  } finally {
    await b.close();
  }
})();
