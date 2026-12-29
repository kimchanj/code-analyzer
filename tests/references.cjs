const { chromium } = require("playwright"),
  assert = require("assert");
(async () => {
  let b = await chromium.launch({
    ...(process.env.BROWSER_CHANNEL
      ? { channel: process.env.BROWSER_CHANNEL }
      : {}),
  });
  try {
    let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.setDefaultTimeout(3500);
    p.on("pageerror", (e) => console.log(e.message));
    await p.goto(
      require("node:url").pathToFileURL(
        require("node:path").resolve(__dirname, "../index.html"),
      ).href,
    );
    await p.waitForSelector("#load:enabled");
    await p.click('#map [title$="/PetController.java"]');
    await p.click("#right");
    await p.click('.node[title$="/Owner.java"]');
    let check = async () =>
      p.evaluate(() => {
        let box = document.querySelector("#dockCode"),
          h = box.querySelector(".hot"),
          r = h.getBoundingClientRect(),
          v = box.getBoundingClientRect();
        return [
          h.querySelector("em").innerText,
          r.top >= v.top && r.bottom <= v.bottom,
          document.querySelector("#dock .refnav select").selectedOptions[0]
            .text,
          box.scrollTop,
        ];
      });
    let a = await check();
    console.log(a);
    assert(a[1] && a[2] === "Owner.java" && a[3] > 0);
    await p.click('#dock [title="다음 참조"]');
    let n = await check();
    console.log(n);
    assert(n[1] && n[0] !== a[0]);
    await p.click('#dock [title="이전 참조"]');
    assert.deepStrictEqual(await check(), a);
    let pt = await p.evaluate(() => {
      let id = document.querySelector('.node[title$="/PetTypeRepository.java"]')
          .dataset.ref,
        l = document.querySelector('path[data-ref="' + id + '"]');
      for (let i = 70; i > 20; i--) {
        let q = l
          .getPointAtLength((l.getTotalLength() * i) / 100)
          .matrixTransform(l.getScreenCTM());
        if (
          document.elementFromPoint(q.x, q.y)?.dataset.edge === l.dataset.edge
        )
          return [q.x, q.y];
      }
    });
    await p.mouse.click(...pt);
    let f = await check();
    console.log(f);
    assert(f[1] && f[2] === "PetTypeRepository.java");
    assert(
      (await p.locator("#dock .label").innerText()).endsWith(
        "PetController.java",
      ),
    );
    await p.click('.openFile[title$="/Owner.java"]');
    assert(
      (await p.locator("#dock .label").innerText()).endsWith("Owner.java"),
    );
    console.log("PASS");
  } finally {
    await b.close();
  }
})();
