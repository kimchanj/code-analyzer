const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path");
(async () => {
  const browser = await chromium.launch(
    process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {},
  );
  try {
    const open = async (width, height) => {
      const p = await browser.newPage({ viewport: { width, height } });
      p.on("dialog", (d) =>
        d.type() === "confirm" ? d.accept() : d.dismiss(),
      );
      p.setDefaultTimeout(8000);
      await p.goto(
        process.env.TEST_URL ||
          require("node:url").pathToFileURL(
            path.resolve(__dirname, "../index.html"),
          ).href,
      );
      await p.waitForSelector("#load:enabled");
      return p;
    };
    const a = await open(1440, 900);
    await a.click('#map [title$="/PetController.java"]');
    await a.click('.node[title$="/Owner.java"]');
    const [download] = await Promise.all([
      a.waitForEvent("download"),
      a.click("#exportProject"),
    ]);
    const buffer = await fs.readFile(await download.path());
    const b = await open(1024, 768);
    let requests = 0;
    b.on("request", () => requests++);
    await b
      .locator("#bundle")
      .setInputFiles({
        name: "project.json",
        mimeType: "application/json",
        buffer,
      });
    await b.waitForSelector("#restore");
    assert.equal(await b.locator("#project").innerText(), "src");
    assert.match(
      await b.locator("#dock .label").innerText(),
      /PetController.java$/,
    );
    assert.equal(await b.locator("#dockCode .hot em").innerText(), "68");
    assert.equal(requests, 0);
    console.log("PASS offline transfer");
  } finally {
    await browser.close();
  }
})();
