let custom = false,
  root = "src",
  notes = new Map();
let { src, edges, calls, methods, bindings } = JSON.parse(
  new TextDecoder().decode(
    Uint8Array.from(atob("DATA_TOKEN"), (c) => c.charCodeAt(0)),
  ),
);
const $ = (s) => document.getElementById(s),
  name = (p) => p.split("/").pop(),
  parent = (p) => p.split("/").slice(0, -1).join("/"),
  files = Object.keys(src),
  kids = Object.create(null),
  folder = (p) => !Object.hasOwn(src, p),
  under = (p, d) => p === d || p.startsWith(d + "/"),
  base = "src/main/java/org/springframework/samples/petclinic",
  home = base + "/owner",
  mobile = () => innerWidth <= 950;
function indexFiles() {
  for (let f of files)
    for (let p = f; p; p = parent(p)) {
      let a = (kids[parent(p)] ??= []);
      if (!a.includes(p)) a.push(p);
    }
  for (let a of Object.values(kids))
    a.sort((x, y) => folder(y) - folder(x) || x.localeCompare(y));
}
indexFiles();
const desc = {
  checkstyle: "Java 코딩 스타일 검사에 사용하는 규칙과 설정입니다.",
  src: "운영 코드와 테스트를 구분합니다. main/java 아래에서 요청 처리와 도메인 규칙을, main/resources에서 화면과 데이터 초기화를 찾을 수 있습니다.",
  main: "애플리케이션 실행에 필요한 Java 코드와 리소스입니다. 컨트롤러가 반환하는 뷰 이름은 templates 아래의 화면과 대응합니다.",
  java: "Spring Boot 진입점 아래에 기능별 패키지가 있습니다. owner와 vet은 서로 다른 업무를 처리하며 model의 공통 속성을 상속합니다.",
  petclinic:
    "PetClinicApplication에서 시작합니다. owner와 vet은 업무별 경계를 이루고 system은 MVC 설정, model은 공통 영속 속성을 담당합니다.",
  owner:
    "보호자 한 명의 반려동물과 진료 기록을 함께 관리합니다. PetController가 입력을 검사하고 Owner.addPet으로 관계를 바꾼 뒤 OwnerRepository를 통해 저장합니다. 별도 Pet 저장소를 찾기보다 Owner에서 연관관계와 저장 규칙을 확인하세요.",
  model:
    "여러 엔티티에서 반복되는 ID와 이름을 상위 클래스로 모았습니다. Person의 이름 필드를 바꾸면 이를 상속한 Owner와 Vet 모두 영향을 받습니다.",
  vet: "수의사 목록을 화면과 API로 제공합니다. VetController가 VetRepository에서 목록을 조회하고 Vet이 Specialty 집합을 통해 진료 분야를 표현합니다.",
  system:
    "요청의 언어 설정, 캐시, 시작 화면과 오류 재현을 담당합니다. 설정은 프레임워크가 적용하므로 직접 호출 선만으로 모든 영향을 볼 수 없습니다.",
  resources:
    "DB별 SQL, 메시지 번들, 템플릿과 정적 파일입니다. 이 경로는 Java 메서드 분석 대상에서 제외됩니다.",
  test: "운영 코드 변경 시 동작을 확인하는 테스트입니다. 컨트롤러 테스트의 요청, 잘못된 입력, 기대한 화면과 리다이렉트를 함께 읽으세요.",
  templates:
    "Thymeleaf 화면입니다. 컨트롤러가 모델에 넣은 값과 th:object, th:field 같은 속성을 대조하면 요청과 화면 사이의 데이터 계약을 알 수 있습니다.",
  db: "데이터베이스별 테이블 생성과 예시 데이터입니다. schema.sql의 외래 키로 테이블 관계를 확인하고 data.sql에서 초기값을 찾을 수 있습니다.",
  static: "브라우저가 받는 이미지, 스타일시트, 글꼴입니다.",
  messages:
    "메시지 키를 언어별 문구로 변환합니다. 같은 키의 번역을 비교해 입력 오류가 어떻게 표시되는지 확인하세요.",
  Owner:
    "보호자 엔티티입니다. Person의 이름과 BaseEntity의 식별자를 이어받습니다. addPet은 중복 추가를 막고 addVisit은 지정한 반려동물을 찾아 방문을 연결합니다.",
  Pet: "반려동물의 이름, 생년월일, 종류와 진료 기록을 관리합니다. addVisit이 방문 기록을 컬렉션에 추가합니다.",
  PetController:
    "등록과 수정 요청을 받습니다. 등록 시 111행에서 동명 반려동물을 찾고 116행에서 미래 생일을 거릅니다. 125행에서 Owner.addPet을 호출한 뒤 126행에서 saveAndFlush를 호출합니다. 저장 시 중복 이름 제약 위반도 입력 오류로 바꾸고 다른 예외는 다시 던집니다.",
  OwnerController:
    "성으로 보호자를 찾고 결과 수에 따라 화면을 나눕니다. 검색 결과가 없으면 오류, 한 명이면 상세 이동, 여러 명이면 페이지 목록을 반환합니다. 등록과 수정도 이 컨트롤러에서 처리합니다.",
  OwnerRepository:
    "JpaRepository를 상속하는 데이터 접근 인터페이스입니다. 성의 앞부분과 페이지 조건으로 조회합니다. save와 saveAndFlush는 상위 Spring Data 인터페이스에 선언되므로 이 파일에 구현 본문이 없습니다.",
  VisitController:
    "방문 전에 보호자와 반려동물을 준비합니다. 오늘 또는 과거 날짜는 거절하고 검증을 통과하면 108행의 addVisit과 109행의 save로 기록을 연결합니다.",
  Visit:
    "방문일과 진료 설명을 저장합니다. 입력 제약과 컨트롤러의 미래 날짜 검사를 구분해 읽으세요.",
  PetType: "반려동물의 종류를 나타내는 이름 기반 엔티티입니다.",
  PetTypeFormatter:
    "폼에서 받은 종류 이름을 저장소의 PetType 객체로 변환하고 화면에 표시할 이름을 돌려줍니다.",
  PetTypeRepository:
    "종류를 이름순으로 조회하는 JPQL을 선언합니다. 선택 목록과 입력 변환에 쓰입니다.",
  PetValidator:
    "폼에 입력한 이름, 종류와 생년월일을 검사하고 필드별 오류를 등록합니다.",
  BaseEntity:
    "기본 키와 isNew 판정을 공통화합니다. ID가 아직 없으면 신규 객체로 판단합니다.",
  NamedEntity:
    "공통 ID에 이름 속성을 추가하고 문자열 표현으로 이름을 제공합니다.",
  Person: "보호자와 수의사가 공유하는 성과 이름의 매핑 및 검증 규칙입니다.",
  Vet: "수의사의 전문 분야를 관리하고 화면에 제공할 목록을 정렬합니다.",
  VetController:
    "페이지 단위의 HTML 목록과 /vets 응답을 분리합니다. 조회는 저장소에 위임합니다.",
  Vets: "여러 수의사를 하나의 응답으로 묶는 컬렉션 래퍼입니다.",
  VetRepository:
    "전체 또는 페이지별 수의사를 조회합니다. @Cacheable로 동일한 조회의 반복 비용을 줄입니다.",
  Specialty: "수의사의 전문 분야를 이름으로 나타냅니다.",
  CacheConfiguration: "캐시 관리자에 사용할 캐시 구성을 설정합니다.",
  WebConfiguration: "언어 변경 인터셉터와 로케일 해석 방식을 MVC에 등록합니다.",
  CrashController:
    "오류 페이지 동작을 확인하기 위해 /oups에서 예외를 발생시킵니다.",
  WelcomeController: "루트 요청을 시작 화면으로 연결합니다.",
  PetClinicApplication: "SpringApplication.run으로 부트스트랩을 시작합니다.",
  PetClinicRuntimeHints:
    "네이티브 실행에서 필요한 리소스와 리플렉션 대상 타입을 등록합니다.",
  "package-info": "이 패키지에 적용되는 문서와 어노테이션을 정의합니다.",
};

const describe = (p) => {
  if (custom) return notes.get(p) || "파일 구조만 표시합니다.";
  let n = name(p).replace(/\.java$/, "");
  if (p.includes("/checkstyle/")) return desc.checkstyle;
  if (p.startsWith("src/test") && !folder(p))
    return (
      n +
      " · " +
      (src[p]?.filter((l) => l.includes("@Test")).length || 0) +
      "개 @Test 표기. 테스트 설정과 검증 대상은 소스에서 확인하세요."
    );
  return (
    desc[n] ||
    (folder(p)
      ? files.filter((f) => under(f, p)).length +
        "개 파일 · " +
        (p.includes("/test/")
          ? desc.test
          : p.includes("/resources/")
            ? desc.resources
            : desc.java)
      : n.endsWith(".sql")
        ? n === "schema.sql"
          ? "테이블 구조와 키 제약을 정의합니다."
          : "데이터베이스 초기화 스크립트입니다."
        : n.endsWith(".html")
          ? desc.templates
          : n.startsWith("messages")
            ? desc.messages
            : n.endsWith("properties")
              ? "실행 환경에 따른 설정값을 제공합니다."
              : desc.static)
  );
};
let cur = home,
  mode = 0,
  z = 1,
  open = new Set(),
  hist = [],
  rel = [],
  paths = Object.keys(kids).filter(Boolean).concat(files);
const icon = (p) =>
    folder(p)
      ? '<strong class="ico">▰</strong>'
      : p.endsWith(".java")
        ? '<strong class="ico java">J</strong>'
        : '<strong class="ico">◇</strong>',
  id = (p) => paths.indexOf(p),
  act = (p) => 'data-p="' + id(p) + '"',
  esc = (s) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"),
  count = (p) => {
    if (!totals.has(p)) totals.set(p, files.filter((x) => under(x, p)).length);
    return totals.get(p);
  },
  totals = new Map();
function tree() {
  let q = $("find").value.toLowerCase();
  function row(p, d) {
    return (
      "<button " +
      act(p) +
      ' title="' +
      p +
      '" class="' +
      (p === cur ? "on" : "") +
      '" style="padding-left:' +
      (6 + d * 11) +
      'px"><i>' +
      (folder(p) ? (open.has(p) ? "⌄" : "›") : "") +
      "</i>" +
      icon(p) +
      "<span>" +
      name(p) +
      "</span></button>" +
      (!q && open.has(p)
        ? (kids[p] || []).map((x) => row(x, d + 1)).join("")
        : "")
    );
  }
  $("tree").innerHTML = q
    ? paths
        .filter((x) => name(x).toLowerCase().includes(q))
        .map((p) => row(p, 0))
        .join("") || "검색 결과 없음"
    : row(root, 0);
}
function relations() {
  let m = new Map();
  for (let e of edges) {
    let i = under(e[0], cur),
      j = under(e[1], cur);
    if (i === j) continue;
    let p = i ? e[1] : e[0],
      k = (i ? "→" : "←") + p;
    if (!m.has(k)) m.set(k, { p, out: i, items: [] });
    m.get(k).items.push(e);
  }
  return [...m.values()].sort((a, b) => b.items.length - a.items.length);
}
const hue = (i) => (192 + i * 137.508) % 360,
  tone = (i) => "hsl(" + hue(i) + " 87% 74%)";
const targetsFor = (p) => [
  ...new Set(edges.filter((e) => e[0] === p).map((e) => e[1])),
];
let focusRefs = [];
function markRefs(list, reveal = false) {
  focusRefs = list;
  const map = $("map");
  for (const el of map.querySelectorAll("[data-ref]")) {
    const yes = list.includes(paths[+el.dataset.ref]);
    el.classList.toggle("lit", yes);
    el.classList.toggle("faded", !!list.length && !yes);
  }
  if (reveal) {
    const nodes = [...map.querySelectorAll(".node.lit")];
    if (!nodes.length) return;
    const stage = $("stage"),
      v = stage.getBoundingClientRect(),
      a = nodes[0].getBoundingClientRect(),
      b = nodes.at(-1).getBoundingClientRect();
    if (a.top < v.top + 34 || b.bottom > v.bottom - 8)
      stage.scrollTop +=
        (b.bottom - a.top > v.height - 50
          ? a.top + 30
          : (a.top + b.bottom) / 2) -
        (v.top + v.height / 2);
    if (a.left < v.left || a.right > v.right)
      stage.scrollLeft += a.right - v.right + 18;
  }
}

const sampleSources = src,
  verified = new Map();
for (const x of bindings) {
  const k = x.file + ":" + x.line;
  if (!verified.has(k)) verified.set(k, []);
  verified.get(k).push(x);
}
let tabs = [],
  definitions = null,
  matching = new Map();
function matchesSample(p, k) {
  if (!matching.has(p))
    matching.set(
      p,
      !!src[p] &&
        !!sampleSources[k] &&
        src[p].length === sampleSources[k].length &&
        src[p].every((s, i) => s === sampleSources[k][i]),
    );
  return matching.get(p);
}
function indexDefinitions() {
  definitions = new Map();
  for (const p of files) {
    if (!src[p] || !/\.(java|kt|[cm]?[jt]sx?|py)$/.test(p)) continue;
    src[p].forEach((line, i) => {
      const match =
        line.match(
          /^\s*(?:(?:public|static|private|protected|abstract|final|override|export|default|async|synchronized|native|internal|open)\s+)*(?:(?:<[^;{}]+>\s+)?[\w$.\[\]]+(?:<[^;{}]+>)?\s+)?([A-Za-z_$][\w$]*)\s*\([^;{}]*(?:$|\{|;|:)/,
        ) ||
        line.match(
          /^\s*(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:function|\()/,
        );
      if (
        !match ||
        /^\s*(return|throw|new|if|while|switch|for|catch|assert|yield)\b/.test(
          line,
        ) ||
        /^(if|while|for|switch|catch|super|this|return)$/.test(match[1])
      )
        return;
      if (/^\s*[\w$]+\s*\(.*\)\s*;/.test(line)) return;
      let n = match[1];
      if (!definitions.has(n)) definitions.set(n, []);
      definitions.get(n).push({ p, l: i + 1 });
    });
  }
}
function linkMethods(box, p) {
  if (!src[p] || !/\.(java|kt|[cm]?[jt]sx?|py)$/.test(p)) return;
  if (!definitions) indexDefinitions();
  let sample = p.match(/(?:^|\/)(src\/(?:main|test)\/java\/.*)$/)?.[1],
    prefix = sample ? p.slice(0, -sample.length) : "";
  const types = new Map(),
    imports = new Set(edges.filter((e) => e[0] === p).map((e) => e[1]));
  const links = [];
  let inComment = false;
  src[p].forEach((line, i) => {
    if (!line.includes("(") && !line.includes("/*") && !inComment) {
      for (const m of line.matchAll(/\b([A-Z]\w*)\s+(\w+)\b/g))
        types.set(m[2], m[1]);
      return;
    }
    let clean = line.replace(
      /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*|\/\*.*?\*\//g,
      (s) => " ".repeat(s.length),
    );
    if (inComment) {
      let stop = clean.indexOf("*/");
      if (stop < 0) return;
      clean = " ".repeat(stop + 2) + clean.slice(stop + 2);
      inComment = false;
    }
    if (clean.includes("/*")) {
      clean = clean.split("/*")[0];
      inComment = true;
    }
    for (const m of clean.matchAll(/\b([A-Z]\w*)\s+(\w+)\b/g))
      types.set(m[2], m[1]);
    let row = box.children[i],
      txt = row.lastChild,
      offset = 0,
      parts = document.createDocumentFragment();
    for (const m of clean.matchAll(/\b([A-Za-z_$][\w$]*)\s*(?=\()/g)) {
      const n = m[1],
        before = clean.slice(0, m.index),
        obj = before.match(/([\w$]+)\s*\.\s*$/)?.[1];
      if (/@\s*$/.test(before)) continue;
      let exact = (verified.get(sample + ":" + (i + 1)) || []).find(
        (x) =>
          x.target.name.split("(")[0] === n &&
          x.column - 1 <= m.index &&
          x.endColumn > m.index &&
          matchesSample(p, sample) &&
          matchesSample(prefix + x.target.file, x.target.file),
      );
      let options = exact
        ? [{ p: prefix + exact.target.file, l: exact.target.line }]
        : (definitions.get(n) || []).filter(
            (x) => !(x.p === p && x.l === i + 1),
          );
      if (!exact) {
        if (
          (definitions.get(n) || []).some((x) => x.p === p && x.l === i + 1) &&
          !obj
        )
          continue;
        let type = types.get(obj) || obj;
        let preferred = options.filter((x) =>
          obj && obj !== "this" ? name(x.p).split(".")[0] === type : x.p === p,
        );
        options = preferred.length
          ? preferred
          : options.filter((x) => imports.has(x.p));
        if (!options.length) continue;
      }
      const pos = links.push({ options, n }) - 1;
      const tok = document.createElement("span");
      tok.className = "methodLink";
      tok.dataset.method = pos;
      tok.textContent = n;
      tok.tabIndex = 0;
      tok.setAttribute("role", "link");
      tok.title =
        (exact ? "정의" : "정의 후보") +
        " · " +
        options.map((x) => name(x.p) + " L" + x.l).join(" / ");
      tok.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          tok.click();
        }
      };
      parts.append(line.slice(offset, m.index), tok);
      offset = m.index + n.length;
    }
    if (offset) {
      parts.append(line.slice(offset));
      txt.replaceWith(parts);
    }
  });
  box.methodLinks = links;
}
function trackTab(v) {
  if (!v) return;
  v.key ??= "source";
  let i = tabs.findIndex((x) => x.key === v.key);
  if (i < 0) tabs.push(v);
  else tabs[i] = v;
}
function openDefinition(x, n) {
  if ($("modal").open) {
    preview.top = $("code").scrollTop;
    preview.left = $("code").scrollLeft;
    $("modal").close();
  }
  rememberCode();
  trackTab(preview);
  pinned = true;
  document.body.classList.remove("hideR");
  if (mobile()) document.body.classList.add("hideL");
  preview = { ...x, key: "def:" + x.p + ":" + x.l, method: n };
  dock(true);
}
function methodClick(box, token) {
  let { options, n } = box.methodLinks[token.dataset.method];
  if (options.length === 1) return openDefinition(options[0], n);
  const dlg = $("chooseDef"),
    list = dlg.querySelector("div");
  list.replaceChildren();
  for (const opt of options) {
    let b = document.createElement("button");
    b.className = "item";
    b.textContent = opt.p + " · L" + opt.l;
    b.onclick = () => {
      dlg.close();
      openDefinition(opt, n);
    };
    list.append(b);
  }
  dlg.showModal();
}
function renderTabs(el) {
  trackTab(preview);
  const strip = document.createElement("div");
  strip.className = "fileTabs";
  el.append(strip);
  for (const v of tabs) {
    let group = document.createElement("div"),
      b = document.createElement("button"),
      close = document.createElement("button");
    group.className = v === preview ? "current" : "";
    b.textContent = name(v.p) + (v.method ? " · " + v.method : "");
    b.title = v.p + " · L" + v.l;
    b.onclick = () => {
      rememberCode();
      preview = v;
      dock(true);
    };
    close.textContent = "×";
    close.title = "탭 닫기";
    close.onclick = () => {
      rememberCode();
      let i = tabs.indexOf(v);
      tabs.splice(i, 1);
      if (v === preview) preview = tabs[Math.max(0, i - 1)] || null;
      dock(!!preview);
    };
    group.append(b, close);
    strip.append(group);
  }
  strip
    .querySelector(".current")
    ?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

let pinned = false,
  preview = null,
  wrap = true;
function rememberCode() {
  const box = $("dockCode");
  if (box?.clientHeight && box.sourceView) {
    box.sourceView.top = box.scrollTop;
    box.sourceView.left = box.scrollLeft;
  }
}
function restoreCode() {
  const box = $("dockCode");
  if (!box?.clientHeight || !box.sourceView) return;
  const view = box.sourceView;
  if (Number.isFinite(view.top)) {
    box.scrollTop = view.top;
    box.scrollLeft = view.left || 0;
  } else {
    const hit = box.querySelector(".hot");
    if (hit)
      box.scrollTop +=
        hit.getBoundingClientRect().top - box.getBoundingClientRect().top - 90;
  }
  rememberCode();
}
function go(p, remember = true, collapse = false, keepTree = false) {
  rememberCode();
  if (!p) return;
  if (remember && cur !== p) hist.push(cur);
  focusRefs = [];
  cur = p;
  mode = folder(p) ? 0 : 1;
  z = 1;
  for (let x = p; x; x = parent(x)) if (folder(x)) open.add(x);
  if (collapse) open.delete(p);
  $("find").value = "";
  tree();
  $("tree").querySelector(".on")?.scrollIntoView({ block: "nearest" });
  rel = relations();
  draw();
  $("info").classList.remove("reading");
  panel();
  if (pinned) {
    preview = folder(p) ? null : { p, l: 1 };
    dock(!!preview);
  }
  if (mobile() && !keepTree) document.body.classList.add("hideL", "hideR");
}
function draw() {
  const keys = targetsFor(cur);
  function attr(i) {
    return i < 0 ? "" : ' data-ref="' + id(keys[i]) + '" ';
  }
  let L = [],
    R = [],
    c = cur,
    folderView = !mode,
    group = folder(c) ? c : parent(c);
  if (folderView) {
    L = kids[parent(c)].filter((x) => folder(x) && x !== c);
    if (parent(c)) L.unshift(parent(c));
    R = kids[c] || [];
  } else {
    L = rel.filter((x) => !x.out).map((x) => x.p);
    R = rel.filter((x) => x.out).map((x) => x.p);
    if (!L.length && !R.length && parent(c)) L = [parent(c)];
  }
  let W = 704,
    H = Math.max(445, Math.max(L.length, R.length) * 70 + 74),
    y = H / 2 - 29,
    boxes = "",
    lines = "",
    stage = $("stage");
  function node(p, x, t, sub, sel = false, i = -1) {
    boxes +=
      "<button " +
      attr(i) +
      ' title="' +
      p +
      '" ' +
      act(p) +
      ' class="node ' +
      (sel ? "active" : "") +
      '" style="' +
      (i < 0 ? "" : "--tone:" + tone(i) + ";") +
      "left:" +
      x +
      "px;top:" +
      t +
      'px;width:194px;height:58px"><b>' +
      (i < 0 ? icon(p) : "● " + (i + 1)) +
      " " +
      name(p).replace(/\.java$/, "") +
      "</b><small>" +
      sub +
      "</small></button>";
  }
  node(
    c,
    255,
    y,
    folder(c) ? "선택한 폴더 · " + count(c) + "개 파일" : "선택한 파일",
    true,
  );
  function wire(x, t, X, T, col, arrow, i) {
    let mid = (x + X) / 2;
    if (i >= 0) {
      col = tone(i);
      lines +=
        '<defs><marker id="arrow' +
        i +
        '" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="' +
        col +
        '"/></marker></defs>';
    }
    lines +=
      "<path " +
      (arrow ? 'data-edge="' + rel.indexOf(arrow) + '" ' : "") +
      attr(i) +
      ' d="M' +
      x +
      " " +
      t +
      " C" +
      mid +
      " " +
      t +
      " " +
      mid +
      " " +
      T +
      " " +
      X +
      " " +
      T +
      '" stroke="' +
      col +
      '" fill="none" stroke-width="1.6" ' +
      (arrow
        ? 'marker-end="url(#' + (i < 0 ? "arr" : "arrow" + i) + ')"'
        : 'stroke-dasharray="4 4"') +
      "/>";
  }
  for (let [arr, left] of [
    [L, true],
    [R, false],
  ])
    arr.forEach((p, i) => {
      let t = H / 2 - (arr.length - 1) * 35 + i * 70 - 29,
        x = left ? 12 : 498,
        r = rel.find((a) => a.p === p && a.out !== left),
        isParent = p === parent(c),
        sib = folderView && left && !isParent;
      let sub =
        folderView || !r
          ? isParent
            ? "상위 폴더"
            : folder(p)
              ? (sib ? "같은 깊이 · " : "") + count(p) + "개 파일"
              : describe(p)
          : (left ? "참조해 옴" : "참조 대상") +
            " · 근거 " +
            r.items.length +
            "건";
      const idx = left || folderView ? -1 : keys.indexOf(p);
      node(p, x, t, sub, false, idx);
      if (r && !folderView) {
        let px = left ? 211 : 452;
        boxes +=
          "<button " +
          attr(idx) +
          ' style="' +
          (idx < 0 ? "" : "color:" + tone(idx) + ";") +
          "position:absolute;left:" +
          px +
          "px;top:" +
          (t + 17) +
          'px;background:#233954;padding:2px 6px;font-size:12px" data-rel="' +
          rel.indexOf(r) +
          '" title="관계 근거 보기">' +
          r.items.length +
          " ↗</button>";
      }
      if (!sib)
        wire(
          left ? 206 : 449,
          left ? t + 29 : y + 29,
          left ? 255 : 498,
          left ? y + 29 : t + 29,
          folderView || !r ? "#647793" : left ? "#94bfff" : "#5fe1bf",
          !folderView && r,
          idx,
        );
      else if (parent(c)) {
        let top = H / 2 - (arr.length - 1) * 35;
        lines +=
          '<path d="M12 ' +
          top +
          " H5 V" +
          (t + 29) +
          ' H12" fill="none" stroke="#647793" stroke-dasharray="4 4"/>';
      }
    });
  let scale =
    Math.max(
      0.72,
      Math.min(1.25, (stage.clientWidth - 6) / W, (stage.clientHeight - 8) / H),
    ) * z;
  $("map").style.cssText = "width:" + W + "px;height:" + H + "px;zoom:" + scale;
  $("map").innerHTML =
    '<svg width="' +
    W +
    '" height="' +
    H +
    '"><defs><marker id="arr" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#b9d8ef"/></marker></defs>' +
    lines +
    "</svg>" +
    boxes;
  const svg = $("map").querySelector("svg");
  for (const line of svg.querySelectorAll("path[data-edge]")) {
    const hit = document.createElementNS(svg.namespaceURI, "path");
    hit.setAttribute("d", line.getAttribute("d"));
    hit.classList.add("wireHit");
    hit.dataset.edge = line.dataset.edge;
    svg.prepend(hit);
  }
  for (const node of $("map").querySelectorAll(".node[data-ref]")) {
    const jump = document.createElement("button");
    jump.className = "openFile";
    jump.dataset.openFile = node.dataset.ref;
    jump.title = "대상 파일 열기 · " + node.title;
    jump.textContent = "↗";
    jump.style.left = parseFloat(node.style.left) + 165 + "px";
    jump.style.top = parseFloat(node.style.top) + 4 + "px";
    $("map").append(jump);
  }
  markRefs(focusRefs);
  stage.style.padding = "0";
  stage.style.padding =
    stage.clientHeight / 2 + "px " + stage.clientWidth / 2 + "px";
  stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
  stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
  $("legend").textContent = folderView
    ? "┄  상위 및 같은 깊이 폴더　 /　 선택　 /　 하위 항목"
    : rel.length
      ? "왼쪽 · 들어오는 참조　 /　 오른쪽 · 참조 줄 보기　↗ 파일 열기"
      : "파일 간 참조 근거 없음 · 상위 폴더 표시";
  $("structure").className = mode ? "" : "selected";
  $("deps").className = mode ? "selected" : "";
  $("fit").textContent = Math.round(z * 100) + "%";
  $("crumb").innerHTML = c
    .split("/")
    .map(
      (v, i) =>
        "<button " +
        act(
          c
            .split("/")
            .slice(0, i + 1)
            .join("/"),
        ) +
        ">" +
        v +
        "</button>",
    )
    .join(" › ");
  $("crumb").scrollLeft = 9999;
}
function line(p, l, t) {
  return (
    '<button class="item" data-src="' +
    id(p) +
    '" data-line="' +
    l +
    '"><b>L' +
    l +
    "</b>　" +
    esc(t) +
    "</button>"
  );
}
function panel() {
  let p = cur,
    sub = kids[p] || [],
    cc = calls.filter((x) => under(x.file, p)),
    inside = edges.filter((e) => under(e[0], p) && under(e[1], p)),
    html =
      '<div class="row"><button id="prev" ' +
      (!hist.length ? "disabled" : "") +
      '>← 이전</button><small class="push">' +
      (folder(p)
        ? count(p) + "개 파일"
        : src[p]
          ? src[p].length + "행"
          : "리소스") +
      '</small><button id="closeR">×</button></div><h2>' +
      icon(p) +
      " " +
      name(p) +
      "</h2><p>" +
      describe(p) +
      "</p>";
  if (!folder(p))
    html += src[p]
      ? line(p, 1, "전체 소스 열기 ↗")
      : custom
        ? "미리보기 제외"
        : '<a href="' + url(p, 1) + '">GitHub 원본 ↗</a>';
  html +=
    '<div class="row" style="position:static"><button id="jump">관계 ' +
    rel.length +
    "개 ↓</button><small>" +
    (custom ? "정적 참조 추정" : "운영 코드 호출 " + cc.length + "곳") +
    "</small></div>";
  if (sub.length)
    html +=
      "<h3>폴더와 파일 · " +
      sub.length +
      "</h3>" +
      sub
        .map(
          (x) =>
            '<button class="item" ' +
            act(x) +
            ">" +
            icon(x) +
            " <b>" +
            name(x) +
            "</b><small>" +
            describe(x) +
            "</small></button>",
        )
        .join("");
  html +=
    '<h3 id="relations">파일 간 의존 관계</h3><small>선택 범위를 기준으로 화살표가 참조 대상을 가리킵니다. 타입 참조와 메서드 호출은 별도 근거입니다.</small>';
  function evidence(e) {
    return (
      line(e[0], e[2], name(e[0]) + " · " + e[3] + " → " + name(e[1])) +
      (e[4] ? line(e[1], e[4], "↳ " + name(e[1]) + " 선언부") : "")
    );
  }
  html += rel
    .map(
      (r, i) =>
        "<details " +
        (i === 0 && !folder(p) ? "open" : "") +
        "><summary>" +
        (r.out ? "→ " : "← ") +
        name(r.p) +
        " · " +
        r.items.length +
        '건</summary><button class="item" ' +
        act(r.p) +
        ">" +
        r.p.split("/").slice(-2).join("/") +
        " 열기 ↗</button>" +
        r.items.map(evidence).join("") +
        "</details>",
    )
    .join("");
  if (inside.length)
    html +=
      "<details><summary>폴더 내부 연결 근거 · " +
      inside.length +
      "</summary>" +
      inside.map(evidence).join("") +
      "</details>";
  if (!inside.length && !rel.length)
    html +=
      "<p>분석한 Java 파일 간 직접 참조가 없습니다. 설정 및 템플릿 연결은 포함하지 않습니다.</p>";
  if (custom && !folder(p) && src[p]) {
    let hits = src[p].flatMap((s, i) =>
      /^\s*(?:@(?:Get|Post|Put|Delete|Request|Patch)Mapping|(?:export\s+)?(?:async\s+)?(?:function|def|class|interface)\s|(?:public|protected|private)\s+.*\()/.test(
        s,
      )
        ? [line(p, i + 1, s.trim().slice(0, 130))]
        : [],
    );
    if (hits.length)
      html += "<h3>주요 선언과 요청 경로</h3>" + hits.slice(0, 80).join("");
  }
  if (!custom && !folder(p)) {
    let funcs = methods.filter((x) => x.file === p);
    html +=
      "<h3>메서드와 호출 근거</h3>" +
      funcs
        .map((m) => {
          let a = cc.filter((x) => x.line >= m.line && x.line <= m.endLine);
          return (
            "<details><summary>" +
            m.name +
            " · 복잡도 " +
            m.complexity +
            "</summary>" +
            line(p, m.line, "선언부") +
            a
              .map((x) => line(p, x.line, x.k + " · " + x.c + "." + x.n + "()"))
              .join("") +
            "</details>"
          );
        })
        .join("");
  }
  $("info").innerHTML = custom
    ? html
        .replace(
          "타입 참조와 메서드 호출은 별도 근거입니다.",
          "파일명 및 import 구문 기반 추정입니다.",
        )
        .replace("분석한 Java", "분석한") +
      "<p>모듈 별칭, 동적 로딩, 외부 라이브러리 및 런타임 호출은 해석하지 않습니다.</p>"
    : html +
      "<p>Archify 타입 참조와 Eclipse JDT의 운영 코드 정적 호출입니다. 프록시의 실행 구현과 SQL은 확인하지 않았습니다.</p>";
  $("info").scrollTop = 0;
  $("prev").onclick = () => go(hist.pop(), false);
  $("closeR").onclick = () => $("right").click();
  $("jump").onclick = () => {
    mode = 1;
    draw();
    $("relations").scrollIntoView({ block: "center" });
  };
}
function url(p, l) {
  return (
    "https://github.com/spring-projects/spring-petclinic/blob/3be767b4d6ebde5e331302c546d31a3e6884737c/" +
    p +
    "#L" +
    l
  );
}
function jumpRef(r) {
  if (!r) return;
  const first = r.items.reduce((a, b) => (a[2] <= b[2] ? a : b));
  preview = { p: first[0], target: first[1], l: first[2] };
  pinned = true;
  document.body.classList.remove("hideR");
  if (mobile()) document.body.classList.add("hideL");
  dock(true);
  if (r.out && !folder(cur)) markRefs([r.p], true);
}
document.addEventListener("click", (e) => {
  const edge = e.target.closest("[data-edge]");
  if (edge) {
    jumpRef(rel[+edge.dataset.edge]);
    return;
  }
  const target = e.target.closest(".node[data-ref]");
  if (target) {
    jumpRef(rel.find((r) => r.out && r.p === paths[target.dataset.ref]));
    return;
  }
  const openTarget = e.target.closest("[data-open-file]");
  if (openTarget) {
    go(paths[openTarget.dataset.openFile]);
    if (pinned) document.body.classList.remove("hideR");
    return;
  }
  let b = e.target.closest("button");
  if (!b) return;
  let d = b.dataset;
  if (d.rel !== undefined) {
    if (mobile()) body.classList.add("hideL");
    if (d.ref !== undefined) {
      jumpRef(rel[+d.rel]);
      return;
    }
    document.body.classList.remove("hideR");
    if (pinned) {
      const r = rel[+d.rel],
        e = r.items[0];
      preview = { p: e[0], l: e[2], target: e[1] };
      dock(true);
      return;
    }
    let det = $("info").querySelectorAll("details")[+d.rel];
    det.open = true;
    det.scrollIntoView({ block: "center" });
    return;
  }
  if (d.p !== undefined) {
    let p = paths[d.p];
    if (folder(p) && b.closest("#tree")) {
      go(p, true, !$("find").value && open.has(p), true);
      return;
    }
    go(p);
    if (mobile() && !folder(p)) document.body.classList.remove("hideR");
  }
  if (d.src !== undefined) {
    let p = paths[d.src],
      l = +d.line;
    preview = { p, l };
    if (pinned) {
      dock(true);
      return;
    }
    $("github").hidden = custom;
    $("filename").textContent = name(p) + " · L" + l;
    $("github").href = url(p, l);
    $("modal").showModal();
    displayCode($("code"), p, l);
  }
});
function displayCode(box, p, l) {
  const view = preview,
    links = edges.filter((e) => e[0] === p),
    targets = targetsFor(p);
  if (!targets.includes(view.target)) delete view.target;
  let lines = new Map();
  for (let e of links) {
    if (view.target && view.target !== e[1]) continue;
    let set = lines.get(e[2]) || new Set();
    set.add(name(e[1]) + " · " + e[3]);
    lines.set(e[2], set);
  }

  const byLine = new Map(),
    seq = new Map();
  for (let e of links.slice().sort((a, b) => a[2] - b[2])) {
    let idx = targets.indexOf(e[1]),
      group = byLine.get(e[2]) || new Map();
    if (!group.has(idx)) {
      let no = (seq.get(idx) || 0) + 1;
      seq.set(idx, no);
      group.set(idx, no);
    }
    byLine.set(e[2], group);
  }
  const nums = [...lines.keys()].sort((a, b) => a - b);
  if (l === 1 && !lines.has(1)) l = nums[0] || 0;
  view.l = l;
  box.innerHTML =
    src[p]
      ?.map(
        (s, i) =>
          '<div class="' +
          (lines.has(i + 1) ? "ref " : "") +
          (i + 1 === l ? "hot" : "") +
          '"><em>' +
          (i + 1) +
          "</em>" +
          esc(s) +
          "</div>",
      )
      .join("") || "이 파일은 소스 미리보기를 제공하지 않습니다.";
  for (let [n, refs] of lines)
    if (box.children[n - 1]) box.children[n - 1].title = [...refs].join(" / ");

  for (let n of nums) {
    const row = box.children[n - 1];
    if (!row) continue;
    const items = [...byLine.get(n)].filter(
      ([i]) => !view.target || targets[i] === view.target,
    );
    const stops = [];
    for (let [j, [i, no]] of items.entries()) {
      let badge = document.createElement("span");
      badge.dataset.target = i;
      badge.className = "refmark";
      badge.textContent = i + 1 + "·" + no;
      badge.title = name(targets[i]) + " · " + no + "번째 참조 줄";
      badge.style.setProperty("--tone", tone(i));
      row.insertBefore(badge, row.lastChild);
      stops.push(
        "hsla(" +
          hue(i) +
          " 85% 60% / " +
          (no % 2 ? 0.16 : 0.24) +
          ") " +
          (j * 100) / items.length +
          "% " +
          ((j + 1) * 100) / items.length +
          "%",
      );
    }
    row.style.setProperty("--tone", tone(items[0][0]));
    row.style.setProperty(
      "--paint",
      "linear-gradient(90deg," + stops.join(",") + ")",
    );
  }
  box.parentElement.querySelector(".refkey")?.remove();
  box.parentElement.querySelector(".refnav")?.remove();
  const nav = document.createElement("div");
  nav.className = "refnav";
  if (nums.length) {
    box.before(nav);
    const choice = document.createElement("select");
    choice.title = "참조 대상 필터";
    choice.add(new Option("전체 참조", ""));
    for (let t of targets) choice.add(new Option(name(t), t));
    choice.value = view.target || "";
    choice.onchange = () => {
      view.single = null;
      view.target = choice.value;
      delete view.top;
      delete view.left;
      displayCode(box, p, 1);
      if (cur === p) markRefs(focusRefs, true);
    };
    const legend = document.createElement("div");
    legend.className = "refkey";
    box.before(legend);
    targets.forEach((t, i) => {
      const b = document.createElement("button"),
        num = document.createElement("b");
      b.style.setProperty("--tone", tone(i));
      num.textContent = "● " + (i + 1);
      b.append(num, name(t) + " (" + seq.get(i) + ")");
      b.title = t + " · 클릭하여 필터 전환";
      b.setAttribute("aria-pressed", view.target === t);
      b.onclick = () => {
        choice.value = view.target === t ? "" : t;
        choice.onchange();
      };
      legend.append(b);
    });
    const count = document.createElement("span");
    nav.append(choice, count);
    for (let [text, dir] of [
      ["↑", -1],
      ["↓", 1],
    ]) {
      let b = document.createElement("button");
      b.textContent = dir < 0 ? "↑ 이전" : "↓ 다음";
      b.title = dir < 0 ? "이전 참조" : "다음 참조";
      b.disabled = nums.length < 2;
      b.onclick = () => {
        let next =
          dir > 0
            ? nums.find((n) => n > l) || nums[0]
            : nums
                .slice()
                .reverse()
                .find((n) => n < l) || nums.at(-1);
        box.querySelector(".hot")?.classList.remove("hot");
        l = view.l = next;
        box.children[l - 1].classList.add("hot");
        view.single = null;
        focusLine(true);
      };
      nav.append(b);
    }
  }
  function syncRefs(reveal) {
    const items = [...(byLine.get(l)?.keys() || [])]
      .map((i) => targets[i])
      .filter((t) => !view.target || view.target === t);
    const list =
      view.single && items.includes(view.single) ? [view.single] : items;
    if (reveal && list.length && (cur !== p || !mode)) {
      rememberCode();
      const wasPinned = pinned;
      pinned = false;
      go(p, true, false, true);
      pinned = wasPinned;
      preview = view;
      if (wasPinned) dock(true);
    }
    if (cur === p && mode) markRefs(list, reveal);
  }
  linkMethods(box, p);
  box.onclick = (e) => {
    const token = e.target.closest(".methodLink");
    if (token) {
      e.stopPropagation();
      methodClick(box, token);
      return;
    }
    const row = e.target.closest(".ref");
    if (!row || !box.contains(row) || window.getSelection()?.toString()) return;
    const idx = e.target.closest(".refmark")?.dataset.target;
    view.single = idx === undefined ? null : targets[+idx];
    box.querySelector(".hot")?.classList.remove("hot");
    row.classList.add("hot");
    l = view.l = Number(row.querySelector("em").textContent);
    focusLine(true, true);
  };
  function focusLine(reveal = false, stay = false) {
    let n = nums.indexOf(l),
      text = (l ? "L" + l + " / " : "") + (src[p]?.length || 0) + "행";
    if (nums.length)
      nav.querySelector("span").textContent =
        (n >= 0 ? n + 1 + " / " : "") + nums.length + "줄";
    if (box.id === "code") $("filename").textContent = name(p) + " · " + text;
    else if (src[p]) $("dock").querySelector("small").textContent = text;
    let a = box.parentElement.querySelector("a");
    if (a && !custom) a.href = url(p, l || 1);
    syncRefs(reveal);
    if (stay) return;
    let hit = box.querySelector(".hot");
    box.scrollLeft = 0;
    box.scrollTop = hit
      ? hit.getBoundingClientRect().top -
        box.getBoundingClientRect().top +
        box.scrollTop -
        90
      : 0;
  }
  focusLine();
}
function dock(read) {
  rememberCode();
  let info = $("info");
  $("dock")?.remove();
  info.classList.toggle("reading", read);
  info.scrollTop = 0;
  if (!pinned) return;
  let el = document.createElement("div");
  el.id = "dock";
  info.prepend(el);
  el.innerHTML =
    '<div class="tabs"><button id="toInfo">분석</button><button id="toCode">소스</button><button id="unpin" class="push">고정 해제</button><button id="hideDock" aria-label="오른쪽 패널 숨기기">×</button></div>';
  $("toCode").disabled = !preview;
  $(read ? "toCode" : "toInfo").className = "chosen";
  $("toInfo").onclick = () => dock(false);
  $("toCode").onclick = () => dock(true);
  $("unpin").onclick = () => {
    pinned = false;
    dock(false);
  };
  $("hideDock").onclick = () => $("right").click();
  if (!read) return;
  renderTabs(el);
  let { p, l } = preview;
  el.insertAdjacentHTML(
    "beforeend",
    '<div class="label"></div><div class="tabs"><small></small><button class="push" id="wrap">줄바꿈</button></div><pre id="dockCode"></pre>',
  );
  el.querySelector(".label").textContent = p;
  el.querySelector("small").textContent = src[p]
    ? "L" + l + " / " + src[p].length + "행"
    : "미리보기 제외";
  if (!custom) {
    let a = document.createElement("a");
    a.href = url(p, l);
    a.target = "_blank";
    a.textContent = "GitHub ↗";
    $("wrap").after(a);
  }
  function toggle() {
    $("dockCode").classList.toggle("wrap", wrap);
    $("wrap").classList.toggle("chosen", wrap);
  }
  $("wrap").onclick = () => {
    wrap = !wrap;
    toggle();
  };
  toggle();
  displayCode($("dockCode"), p, l);
  const box = $("dockCode");
  box.sourceView = preview;
  box.addEventListener("scroll", rememberCode);
  restoreCode();
}
$("pin").onclick = () => {
  $("modal").close();
  pinned = true;
  document.body.classList.remove("hideR");
  if (mobile()) document.body.classList.add("hideL");
  dock(true);
};

$("find").oninput = tree;
$("structure").onclick = () =>
  folder(cur) ? ((mode = 0), draw()) : go(parent(cur));
$("deps").onclick = () => {
  mode = 1;
  draw();
};
for (let [k, v] of [
  ["minus", -0.15],
  ["plus", 0.15],
  ["fit", 0],
])
  $(k).onclick = () => {
    z = v ? Math.min(2.5, Math.max(0.45, z + v)) : 1;
    draw();
  };
for (let [k, v] of [
  ["left", "L"],
  ["right", "R"],
])
  $(k).onclick = () => {
    if (mobile()) document.body.classList.add(v === "L" ? "hideR" : "hideL");
    document.body.classList.toggle("hide" + v);
    draw();
  };
$("full").onclick = () => {
  let h =
    !body.classList.contains("hideL") || !body.classList.contains("hideR");
  document.body.classList.toggle("hideL", h);
  document.body.classList.toggle("hideR", mobile() || h);
  draw();
};
onkeydown = (e) => {
  if (e.target.tagName === "INPUT" || $("modal").open) return;
  if (e.key === "f") $("full").click();
  if (e.key === "/") {
    e.preventDefault();
    if (document.body.classList.contains("hideL")) $("left").click();
    $("find").focus();
  }
};
let s = $("stage");
s.addEventListener(
  "wheel",
  (e) => {
    if (!e.deltaY) return;
    e.preventDefault();
    const m = $("map"),
      r = m.getBoundingClientRect(),
      next = Math.max(
        0.45,
        Math.min(
          2.5,
          z *
            Math.exp(
              -Math.sign(e.deltaY) *
                Math.min(
                  0.14,
                  Math.abs(e.deltaY) * (e.deltaMode ? 0.035 : 0.0014),
                ),
            ),
        ),
      );
    if (next === z) return;
    const ratio = next / z;
    m.style.zoom = Number(m.style.zoom) * ratio;
    z = next;
    s.scrollLeft += (e.clientX - r.left) * (ratio - 1);
    s.scrollTop += (e.clientY - r.top) * (ratio - 1);
    $("fit").textContent = Math.round(z * 100) + "%";
  },
  { passive: false },
);
// Only claim a tap after movement so node buttons remain accessible.
const contacts = new Map();
let gesture,
  moved = false,
  blockClick = false;
function snapshot() {
  const [a, b] = contacts.values();
  if (!a) return null;
  const rect = $("map").getBoundingClientRect();
  return {
    x: b ? (a.x + b.x) / 2 : a.x,
    y: b ? (a.y + b.y) / 2 : a.y,
    span: b ? Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) : 0,
    left: rect.left,
    top: rect.top,
    scale: parseFloat($("map").style.zoom),
    zoom: z,
  };
}
s.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 || contacts.size >= 2) return;
  if (!contacts.size) {
    moved = false;
    blockClick = false;
  }
  contacts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (contacts.size === 2) moved = true;
  gesture = snapshot();
});
s.addEventListener("pointermove", (e) => {
  if (!contacts.has(e.pointerId)) return;
  contacts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const [a, b] = contacts.values();
  const x = b ? (a.x + b.x) / 2 : a.x,
    y = b ? (a.y + b.y) / 2 : a.y;
  if (!moved && Math.hypot(x - gesture.x, y - gesture.y) < 6) return;
  moved = true;
  if (!s.hasPointerCapture(e.pointerId)) s.setPointerCapture(e.pointerId);
  const m = $("map");
  if (b) {
    z = Math.max(
      0.45,
      Math.min(
        2.5,
        (gesture.zoom * Math.hypot(a.x - b.x, a.y - b.y)) / gesture.span,
      ),
    );
    m.style.zoom = (gesture.scale * z) / gesture.zoom;
    $("fit").textContent = Math.round(z * 100) + "%";
  }
  // Keep the same map point beneath the moving pinch midpoint.
  const rect = m.getBoundingClientRect();
  s.scrollLeft +=
    rect.left + ((gesture.x - gesture.left) * z) / gesture.zoom - x;
  s.scrollTop += rect.top + ((gesture.y - gesture.top) * z) / gesture.zoom - y;
});
function release(e) {
  if (e.type === "lostpointercapture" && e.target !== s) return;
  if (!contacts.delete(e.pointerId)) return;
  blockClick = moved;
  gesture = snapshot();
  if (!contacts.size && moved) schedule();
}
for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
  s.addEventListener(event, release);
s.addEventListener(
  "click",
  (e) => {
    if (blockClick && e.detail) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },
  true,
);
s.addEventListener("gesturestart", (e) => e.preventDefault(), {
  passive: false,
});
window.addEventListener("blur", () => contacts.clear());
let ready = false,
  key = "sample",
  timer,
  clearing = false;
function position() {
  return [
    s.scrollLeft - (s.scrollWidth - s.clientWidth) / 2,
    s.scrollTop - (s.scrollHeight - s.clientHeight) / 2,
  ];
}
function pan([x, y]) {
  s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2 + x;
  s.scrollTop = (s.scrollHeight - s.clientHeight) / 2 + y;
}
new ResizeObserver(() => {
  let pos = position();
  draw();
  pan(pos);
}).observe(s.parentElement);
go(home);

$("load").onclick = () => $("picker").click();
$("picker").onchange = async function () {
  let batch = [...this.files];
  this.value = "";
  await analyzeFiles(batch);
};
async function analyzeFiles(batch, imported) {
  if (!batch.length) return;
  let btn = $("load");
  btn.disabled = true;
  btn.querySelector("span").textContent = "분석 중…";
  try {
    let next = Object.create(null),
      refs = [],
      memo = new Map(),
      bytes = 0,
      parsed = 0,
      total = 0,
      types = new Map(),
      dirs = new Map();
    for (let file of batch) {
      let p = file.webkitRelativePath;
      if (
        !p ||
        p
          .split("/")
          .some((x) => ["__proto__", "constructor", "prototype"].includes(x)) ||
        /["<>&\x00-\x1f]/.test(p) ||
        /(^|\/)(\.git|node_modules|\.venv|venv|__pycache__|\.gradle|\.idea|\.next|build|dist|target|out|coverage|\.env[^/]*|\.ssh|\.aws|\.npmrc|\.pypirc)(\/|$)|\.(pem|key|p12|jks)$/i.test(
          p,
        )
      )
        continue;
      if (++total > 10000)
        throw Error("파일이 1만 개를 넘습니다. 분석할 하위 폴더를 선택하세요.");
      next[p] = null;
      if (
        /\.(java|[cm]?[jt]sx?|py|kt|go|rs|cs|c|cpp|h|html|vue|css|scss|md|json|xml|sql|txt|ya?ml|properties)$/i.test(
          p,
        ) &&
        file.size <= 512000 &&
        bytes + file.size <= 30000000
      ) {
        let text = await file.text();
        bytes += file.size;
        parsed++;
        next[p] = text.split(/\r?\n/);
        if (p.endsWith(".java")) {
          let key = name(p).slice(0, -5);
          if (!types.has(key)) types.set(key, []);
          types.get(key).push(p);
        }
        let labels = [
            ...new Set(
              text.match(
                /@(RestController|Controller|Service|Repository|Component|Entity|Configuration|SpringBootApplication|Test)\b/g,
              ) || [],
            ),
          ],
          names = [
            ...text.matchAll(
              /\b(?:class|interface|enum|record|function|def|struct|trait)\s+([a-zA-Z_$][\w$]*)/g,
            ),
          ].map((m) => m[1]);
        let roles = {
          "@RestController": "HTTP 요청을 받아 응답 본문을 반환합니다.",
          "@Controller": "웹 요청을 처리합니다.",
          "@Service": "서비스 계층의 업무 처리를 담당합니다.",
          "@Repository": "데이터 접근 컴포넌트입니다.",
          "@Entity": "영속 엔티티로 매핑됩니다.",
          "@Configuration": "빈 구성과 설정을 정의합니다.",
          "@SpringBootApplication": "Spring Boot 시작 설정입니다.",
          "@Test": "테스트 메서드를 포함합니다.",
        };
        memo.set(
          p,
          [
            labels.join(" "),
            ...labels.map((x) => roles[x]),
            names.length ? "선언 " + names.slice(0, 6).join(", ") : "",
            next[p].length + "행",
          ]
            .filter(Boolean)
            .join(" · "),
        );
      }
      for (let d = parent(p); d; d = parent(d)) {
        if (!dirs.has(d)) dirs.set(d, new Map());
        let m = dirs.get(d),
          ext = name(p).split(".").pop().slice(0, 20);
        m.set(ext, 1 + (m.get(ext) || 0));
      }
    }
    let names = Object.keys(next);
    if (!names.length) throw Error("표시할 파일이 없습니다.");
    let jpkg = (p) =>
      next[p]
        ?.find((l) => /^\s*package\s/.test(l))
        ?.trim()
        .split(/\s+/)[1]
        ?.replace(";", "") || "";
    for (let p of names) {
      let lines = next[p];
      if (!lines) continue;
      let add = (to, i, kind) => {
        if (to && to !== p && Object.hasOwn(next, to))
          refs.push([p, to, i + 1, kind]);
      };
      if (p.endsWith(".java")) {
        let pkg = jpkg(p),
          imports = lines.filter((l) => /^\s*import /.test(l)).join(" ");
        lines.forEach((l, i) => {
          if (/^\s*(\/\/|\/\*|\*|package )/.test(l)) return;
          for (let key of new Set(l.match(/\b[A-Z][\w$]*\b/g) || [])) {
            let options = types
              .get(key)
              ?.filter(
                (t) =>
                  jpkg(t) === pkg ||
                  imports.includes(jpkg(t) + "." + key) ||
                  imports.includes(jpkg(t) + ".*"),
              );
            if (options?.length === 1) add(options[0], i, "Java 타입 추정");
          }
        });
      } else if (/\.[cm]?[jt]sx?$|\.vue$/.test(p))
        lines.forEach((l, i) => {
          for (let m of l.matchAll(
            /(?:from\s*|import\s*(?:\(\s*)?|require\s*\(\s*)['"](\.[^'"]+)['"]/g,
          )) {
            let seg = parent(p).split("/");
            for (let s of m[1].split("/"))
              if (s === "..") seg.pop();
              else if (s !== ".") seg.push(s);
            let q = seg.join("/"),
              ext = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".vue", ".json"];
            add(
              [
                q,
                ...ext.map((e) => q + e),
                ...ext.map((e) => q + "/index" + e),
              ].find((t) => Object.hasOwn(next, t)),
              i,
              "상대 경로 import",
            );
          }
        });
      else if (p.endsWith(".py"))
        lines.forEach((l, i) => {
          let m = l.match(/^\s*(?:from|import)\s+([\w.]+)/);
          if (!m) return;
          let q = "/" + m[1].replace(/^\.+/, "").replaceAll(".", "/"),
            opts = names.filter(
              (t) => t.endsWith(q + ".py") || t.endsWith(q + "/__init__.py"),
            );
          if (opts.length === 1) add(opts[0], i, "Python import 추정");
        });
    }
    for (let [d, m] of dirs)
      memo.set(
        d,
        "파일 구성 · " +
          [...m]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([k, n]) => k + " " + n + "개")
            .join(" / "),
      );
    saveView();
    const record = {
      next,
      refs,
      memo,
      parsed,
      excluded: batch.length - names.length,
      time: Date.now(),
    };
    try {
      await cache("write", record);
    } catch {
      record.failed = true;
    }
    mount(record, false, imported);
  } catch (e) {
    alert(e.message);
  } finally {
    btn.disabled = false;
    btn.querySelector("span").textContent = "폴더 열기";
  }
}

const layout = document.querySelector("main"),
  body = document.body;
const storageKey = "code-analyzer.layout.v1";
let prefs = {};
try {
  prefs =
    JSON.parse(
      localStorage.getItem(storageKey) ||
        localStorage.getItem("petclinic.atlas.layout.v1"),
    ) || {};
} catch {}
function saveLayout() {
  for (const k of ["L", "R"])
    prefs["hide" + k] = body.classList.contains("hide" + k);
  try {
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch {}
}
function mapReserve() {
  return innerWidth < 700
    ? 18
    : innerWidth <= 950
      ? Math.round(innerWidth * 0.48)
      : Math.min(480, Math.round(innerWidth * 0.44));
}
function applyWidths() {
  let room = innerWidth - mapReserve();
  let l = prefs.L || Math.min(320, Math.max(225, innerWidth * 0.19)),
    r = prefs.R || Math.min(460, Math.max(325, innerWidth * 0.27));
  if (innerWidth < 700) {
    l = Math.min(l, room);
    r = Math.min(r, room);
  } else if (mobile()) {
    l = Math.min(prefs.L || Math.round(innerWidth * 0.34), room);
    r = Math.min(prefs.R || Math.round(innerWidth * 0.46), room);
  } else if (
    !body.classList.contains("hideL") &&
    !body.classList.contains("hideR") &&
    l + r > room
  ) {
    l = Math.max(175, Math.min(room - 245, (l * room) / (l + r)));
    r = room - l;
  } else {
    l = Math.min(room, l);
    r = Math.min(room, r);
  }
  layout.style.setProperty("--l", l + "px");
  layout.style.setProperty("--r", r + "px");
}
function updateToggle() {
  for (const [k, id, label] of [
    ["L", "left", "폴더 트리"],
    ["R", "right", "분석 패널"],
  ]) {
    let shown = !body.classList.contains("hide" + k),
      b = $(id);
    b.title = label + (shown ? " 숨기기" : " 표시");
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-expanded", shown);
  }
  applyWidths();
  saveLayout();
}
for (let k of ["hideL", "hideR"])
  if (typeof prefs[k] === "boolean") body.classList.toggle(k, prefs[k]);
if (mobile() && !body.classList.contains("hideL")) body.classList.add("hideR");
let wasHidden = body.classList.contains("hideR");
new MutationObserver(() => {
  updateToggle();
  let hidden = body.classList.contains("hideR");
  if (wasHidden && !hidden) restoreCode();
  wasHidden = hidden;
}).observe(body, { attributes: true, attributeFilter: ["class"] });
updateToggle();
for (let k of ["fold", "expand"])
  $(k).onclick = () => {
    open = k === "fold" ? new Set() : new Set(Object.keys(kids));
    $("find").value = "";
    tree();
    $("tree").parentElement.scrollTop = 0;
  };
for (let key of ["L", "R"]) {
  const bar = $("bar" + key),
    left = key === "L",
    prop = left ? "--l" : "--r",
    panelEl = left ? document.querySelector("aside") : $("info");
  function size(w) {
    let other = left ? $("info") : document.querySelector("aside"),
      max = innerWidth - mapReserve() - (mobile() ? 0 : other.offsetWidth);
    prefs[key] = Math.min(max, Math.max(left ? 175 : 245, w));
    applyWidths();
  }
  bar.title = "드래그로 너비 조절 · 더블클릭으로 초기화";
  bar.onpointerdown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    bar.setPointerCapture(e.pointerId);
    bar.classList.add("drag");
    body.classList.add("dragging");
  };
  bar.onpointermove = (e) => {
    if (bar.hasPointerCapture(e.pointerId))
      size(left ? e.clientX : innerWidth - e.clientX);
  };
  bar.onlostpointercapture = () => {
    bar.classList.remove("drag");
    body.classList.remove("dragging");
  };
  bar.ondblclick = () => {
    delete prefs[key];
    applyWidths();
    saveLayout();
  };
  bar.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      size(
        panelEl.offsetWidth + ((e.key === "ArrowRight") === left ? 16 : -16),
      );
    }
  };
}
addEventListener("resize", () => {
  if (mobile() && !body.classList.contains("hideL"))
    body.classList.add("hideR");
  applyWidths();
});
addEventListener("pagehide", saveLayout);

const viewKey = () => "code-analyzer.view.v3." + key;
function saveView() {
  if (!ready || clearing) return;
  rememberCode();
  let state = {
    source: {
      pinned,
      wrap,
      tabs: pinned ? tabs : [],
      reading: !!$("dockCode"),
      file: pinned ? preview : null,
    },
    cur,
    mode,
    z,
    open: [...open],
    pos: position(),
    treeTop: document.querySelector("aside").scrollTop,
    infoTop: $("info").scrollTop,
  };
  try {
    localStorage.setItem(viewKey(), JSON.stringify(state));
  } catch {
    document.querySelector("footer").textContent =
      "브라우저 저장 공간을 확인하세요. 탐색 상태 저장 실패";
  }
  return state;
}
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(saveView, 120);
}
for (let event of ["click", "scroll", "wheel", "pointerup", "keyup"])
  document.addEventListener(event, schedule, true);
addEventListener("pagehide", saveView);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) saveView();
});
function resume(fallback, incoming) {
  tabs = [];
  definitions = null;
  matching.clear();
  pinned = false;
  preview = null;
  wrap = true;
  let v;
  try {
    v = JSON.parse(
      localStorage.getItem(viewKey()) ||
        localStorage.getItem("atlas.view.v3." + key),
    );
  } catch {}
  if (incoming) v = incoming;
  let target = v && paths.includes(v.cur) ? v.cur : fallback;
  go(target, false, false, true);
  if (v && target === v.cur) {
    open = new Set(v.open.filter((x) => kids[x]));
    tree();
    mode = v.mode;
    z = v.z;
    draw();
    pan(v.pos);
    if (v.source?.pinned) {
      pinned = true;
      wrap = v.source.wrap !== false;
      tabs = (v.source.tabs || []).filter((x) => src[x.p]);
      const file = v.source.file;
      const valid = file && Object.hasOwn(src, file.p);
      preview = valid ? file : folder(cur) ? null : { p: cur, l: 1 };
      if (preview)
        preview.l = Math.max(
          1,
          Math.min(preview.l || 1, src[preview.p]?.length || 1),
        );
      dock(!!preview && v.source.reading);
    }
    document.querySelector("aside").scrollTop = v.treeTop;
    $("info").scrollTop = v.infoTop;
  }
  ready = true;
}
// Reuse the existing IndexedDB store for local upgrades. Never import unrelated paths.
function cache(action, data) {
  const projectKey =
    location.protocol === "file:"
      ? "code-analyzer.local.v1"
      : location.pathname;
  return new Promise((resolve, reject) => {
    let request = indexedDB.open("atlas.project.v1", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("recent");
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      let db = request.result,
        tx = db.transaction(
          "recent",
          action === "read" ? "readonly" : "readwrite",
        ),
        st = tx.objectStore("recent");
      let op =
        action === "read"
          ? st.get(projectKey)
          : action === "write"
            ? st.put(data, projectKey)
            : st.put(null, projectKey);
      let result;
      op.onsuccess = () => {
        result = op.result;
        if (
          action !== "read" ||
          result !== undefined ||
          location.protocol !== "file:"
        )
          return;
        const legacy = location.pathname.replace(
          "/code-analyzer/index.html",
          "/archify-petclinic/atlas.html",
        );
        if (legacy !== location.pathname) {
          let old = st.get(legacy);
          old.onsuccess = () => {
            result = old.result;
          };
        }
      };
      tx.oncomplete = () => {
        db.close();
        resolve(result);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
async function clearRecent() {
  if (
    !confirm(
      "브라우저에 저장한 프로젝트 복사본과 현재 탐색 기록을 지울까요? 원본 폴더는 유지됩니다.",
    )
  )
    return;
  clearing = true;
  try {
    await cache("delete");
    localStorage.removeItem(viewKey());
    location.reload();
  } catch {
    clearing = false;
    alert("저장본 삭제에 실패했습니다.");
  }
}
function mount(
  { next, refs, memo, parsed, excluded, time, failed },
  cached,
  imported,
) {
  ready = false;
  let names = Object.keys(next);
  custom = true;
  totals.clear();
  root = names[0].split("/")[0];
  src = next;
  files.splice(0, files.length, ...names);
  edges = refs;
  calls = [];
  methods = [];
  notes = memo;
  hist = [];
  open.clear();
  for (let k in kids) delete kids[k];
  indexFiles();
  paths = Object.keys(kids).filter(Boolean).concat(files);
  $("project").textContent = root;
  document.title = root + " · Code Analyzer";
  document.querySelector("header small").textContent = "로컬 정적 분석";
  document.querySelectorAll("header a").forEach((x) => (x.hidden = true));
  document.querySelector("aside .cap").textContent = "EXPLORER / " + root;
  document.querySelector("footer").textContent =
    "로컬 분석 · " +
    names.length +
    "개 파일 · 텍스트 " +
    parsed +
    "개 · 참조 추정 " +
    refs.length +
    "건 · 제외 " +
    excluded +
    "개";
  if (!$("restore")) {
    let reset = document.createElement("button");
    reset.id = "restore";
    reset.textContent = "저장본 삭제";
    reset.title = "최근 프로젝트 저장본을 지우고 예제로 돌아가기";
    reset.onclick = clearRecent;
    document.querySelector("header").append(reset);
  }

  key = "local." + root;
  $("project").title = root;
  let tag = document.querySelector("header small");
  tag.textContent = failed ? "저장 실패" : cached ? "저장본" : "로컬";
  tag.title =
    new Date(time).toLocaleString() +
    " · 폴더 열기로 최신 소스를 다시 읽습니다.";
  document.querySelector("footer").textContent =
    (failed
      ? "저장 실패 · "
      : cached
        ? "저장본 · " +
          new Date(time).toLocaleString() +
          " · 폴더 열기로 갱신  |  "
        : "") + document.querySelector("footer").textContent;
  resume(root, transferView(imported, names));
}
async function boot() {
  $("load").disabled = true;
  try {
    let record = await cache("read");
    if (record) mount(record, true);
    else resume(home);
  } catch {
    resume(home);
    document.querySelector("footer").textContent =
      "브라우저에서 최근 프로젝트 저장소를 열지 못했습니다.";
  } finally {
    $("load").disabled = false;
  }
}
boot();

function transferView(v, names) {
  const safe = new Set(names);
  for (const p of names) {
    let d = parent(p);
    while (d) {
      safe.add(d);
      d = parent(d);
    }
  }
  const num = (x) =>
    Number.isFinite(x) ? Math.max(-1e7, Math.min(x, 1e7)) : 0;
  const tab = (x) =>
    x && names.includes(x.p)
      ? {
          p: x.p,
          l: Math.max(1, Math.trunc(num(x.l))),
          top: num(x.top),
          left: num(x.left),
          target: safe.has(x.target) ? x.target : null,
          key: x.key === "source" ? "source" : "def:" + x.p + ":" + num(x.l),
        }
      : null;
  if (!safe.has(v?.cur)) return null;
  return {
    cur: v.cur,
    mode: v.mode === 1 ? 1 : 0,
    z: Math.min(2.5, Math.max(0.45, num(v.z))),
    open: Array.isArray(v.open) ? v.open.filter((x) => safe.has(x)) : [],
    pos: [num(v.pos?.[0]), num(v.pos?.[1])],
    treeTop: num(v.treeTop),
    infoTop: num(v.infoTop),
    source: {
      pinned: !!v.source?.pinned,
      reading: !!v.source?.reading,
      wrap: v.source?.wrap !== false,
      file: tab(v.source?.file),
      tabs: Array.isArray(v.source?.tabs)
        ? v.source.tabs.slice(0, 50).map(tab).filter(Boolean)
        : [],
    },
  };
}
$("exportProject").onclick = () => {
  if (!ready) return;
  if (
    !confirm(
      "파일 경로와 미리보기 소스, 탐색 상태가 암호화되지 않은 JSON 파일에 담깁니다. 민감한 내용이 없는지 확인하고 신뢰하는 기기에만 전달하세요. 내보낼까요?",
    )
  )
    return;
  const view = saveView();
  const blob = new Blob(
    [
      JSON.stringify({
        format: "code-analyzer/1",
        view,
        files: files.map((p) => [p, src[p]?.join("\n") ?? null]),
      }),
    ],
    { type: "application/json" },
  );
  if (blob.size > 100000000)
    return alert("파일이 너무 큽니다. 하위 폴더를 선택하세요.");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = root + ".code-analyzer.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
};
$("importProject").onclick = () => $("bundle").click();
$("bundle").onchange = async function () {
  const f = this.files[0];
  this.value = "";
  if (!f) return;
  try {
    const error = () => {
      throw Error("올바른 Code Analyzer 파일이 아닙니다.");
    };
    if (f.size > 100000000) error();
    const doc = JSON.parse(await f.text());
    if (
      doc?.format !== "code-analyzer/1" ||
      !Array.isArray(doc.files) ||
      !doc.files.length ||
      doc.files.length > 10000
    )
      error();
    const seen = new Set(),
      encoder = new TextEncoder();
    let project;
    const batch = doc.files.map((row) => {
      if (!Array.isArray(row)) error();
      const [p, s] = row;
      if (
        typeof p !== "string" ||
        p.length > 4096 ||
        seen.has(p) ||
        /["<>&\\\x00-\x1f]/.test(p) ||
        (s !== null && typeof s !== "string")
      )
        error();
      const parts = p.split("/");
      if (
        parts.length < 2 ||
        parts.length > 100 ||
        parts.some(
          (x) =>
            !x ||
            [".", "..", "constructor", "prototype", "__proto__"].includes(x),
        )
      )
        error();
      project ??= parts[0];
      if (project !== parts[0]) error();
      seen.add(p);
      return {
        webkitRelativePath: p,
        size: s === null ? Infinity : encoder.encode(s).length,
        text: async () => s,
      };
    });
    for (const p of seen) {
      let d = parent(p);
      while (d) {
        if (seen.has(d)) error();
        d = parent(d);
      }
    }
    if (
      !confirm(
        project +
          " · " +
          batch.length +
          "개 파일을 가져오면 이 기기의 최근 프로젝트 저장본이 교체됩니다. 계속할까요?",
      )
    )
      return;
    await analyzeFiles(batch, doc.view);
  } catch (e) {
    alert(e.message);
  }
};
