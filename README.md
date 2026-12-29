# Code Analyzer

처음 보는 프로젝트의 폴더 구조와 파일 간 참조를 탐색하는 브라우저 도구입니다.

[웹에서 Code Analyzer 열기](https://code.proofbyzero.com/)

## 화면으로 살펴보기

### 1. 프로젝트 구조 탐색

왼쪽에서 **owner** 폴더를 선택하면 중앙에 상위 폴더와 하위 파일이 표시됩니다. 오른쪽에서 각 파일이 맡은 역할을 읽을 수 있습니다.

![PetClinic의 owner 폴더와 파일 목록](docs/screenshots/overview.png)

### 2. 참조 줄로 이동

**ClinicServiceTests.java**에서 **PetType** 노드를 클릭하면 해당 타입을 참조한 줄이 표시됩니다. 이전·다음으로 이동하거나 코드의 색상 번호를 눌러 연결선을 강조할 수 있습니다.

![PetType 노드와 테스트 소스 270행의 참조 강조](docs/screenshots/references.png)

### 3. 메서드 정의 열기

270행의 **getById**를 선택하면 **EntityUtils.java** 43행이 별도 탭에서 열립니다. 원래 탭을 누르면 읽던 위치로 돌아갑니다.

![EntityUtils의 getById 정의와 원래 테스트 파일 탭](docs/screenshots/definition.png)

## 실행

저장소 루트의 index.html을 Edge 또는 Chrome에서 엽니다. 폴더 열기로 로컬 소스를 선택합니다. 예제 보고서를 함께 보려면 examples 디렉터리도 유지하세요.

- 탐색기에서 폴더나 파일을 선택하고 중앙 지도에서 참조 대상을 클릭하면 해당 소스 줄로 이동합니다.
- 우측 고정으로 소스를 열고 강조된 메서드 이름을 클릭하면 정의 또는 후보를 별도 탭에서 확인할 수 있습니다.
- 휠은 확대와 축소, 드래그는 이동, F는 집중 보기입니다.

## 저장과 분석 범위

브라우저의 IndexedDB에 최근 프로젝트의 파일 경로와 미리보기 소스, localStorage에 화면 상태를 저장합니다. 공유 기기에서 작업을 끝낼 때는 저장본 삭제를 사용하세요. 브라우저 저장본은 디스크 변경을 자동 반영하지 않으므로 원본을 다시 열어 갱신합니다.

직접 연 프로젝트의 Java 타입, JS 및 TS 상대 경로, Python import 관계는 정적으로 추정합니다. 소스 파일을 실행하지 않습니다. 최대 10,000개 파일을 표시하며 텍스트 분석 범위는 파일당 512,000바이트, 전체 30,000,000바이트입니다.

## 개발

Node.js 22 이상에서 다음 명령을 실행합니다. 빌드는 외부 패키지를 요구하지 않습니다.

~~~sh
node scripts/build.cjs
~~~

- src/index.html, src/theme.css, src/app.js가 수정할 원본입니다.
- scripts/build.cjs가 원본과 examples/petclinic/data.json을 묶어 루트 index.html을 생성합니다.
- examples/petclinic에는 Spring PetClinic 3be767b의 예제 데이터와 정적 분석 보고서가 있습니다. 보고서의 로컬 실행 명령과 경로는 배포용으로 정리했습니다.
- tests에는 정의 이동, 참조 탐색, 색상 연동 브라우저 검사가 있습니다.

~~~sh
npm install
npx playwright install chromium
npm test
~~~

설치된 Edge를 사용하려면 BROWSER_CHANNEL 환경 변수를 msedge로 지정합니다. TEST_SOURCE에 예제와 같은 PetClinic의 src 디렉터리를 지정하면 로컬 폴더 테스트도 실행합니다.

## 출처

[Spring PetClinic](https://github.com/spring-projects/spring-petclinic/tree/3be767b4d6ebde5e331302c546d31a3e6884737c), [Archify](https://github.com/kimchanj/archify), [Eclipse JDT](https://github.com/eclipse-jdt/eclipse.jdt.core), [Visual Explainer](https://github.com/kimchanj/visual-explainer)를 예제 및 분석 화면에 사용했습니다. 관련 고지는 notices에 있습니다.

