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


## 노트북에서 iPad로 이어 보기

1. 노트북에서 **내보내기**를 누르고 .code-analyzer.json 파일을 저장합니다.
2. AirDrop 또는 직접 선택한 파일 전송 방법으로 iPad의 파일 앱에 전달합니다.
3. iPad에서 같은 웹사이트를 열고 **가져오기**로 파일을 선택합니다. 현재 기기의 최근 프로젝트 저장본이 교체됩니다.

파일은 분석 가능한 텍스트 소스와 파일 경로, 선택 상태를 포함하는 평문입니다. 민감한 프로젝트의 전송과 보관에 주의하세요. 사이트 서버에는 보내지 않습니다. 원본 변경 후에는 폴더를 다시 열고 새 파일을 내보내세요.

## 자동 배포

main에 푸시하면 GitHub Actions가 Node.js 22에서 빌드하고 Chromium 테스트를 실행합니다. 통과한 커밋의 정적 파일과 version.txt만 deploy 브랜치에 게시합니다. 서버의 code-analyzer.timer가 30초 간격으로 변경을 확인하고 main과 일치하는 버전의 배포 링크를 교체합니다. Actions는 HTTPS로 배포 커밋과 index.html 일치 여부를 확인합니다.

공개 저장소의 읽기 접근이 필요합니다. 실패 시 Actions 로그와 서버의 journalctl -u code-analyzer.service를 확인하세요. 재배포는 Actions의 Deploy Code Analyzer에서 main을 선택해 실행합니다. 이전 코드로 복구하려면 해당 변경을 되돌리는 커밋을 main에 푸시합니다.

## iPad 조작

- 중앙 지도를 한 손가락으로 끌어 이동하고 두 손가락을 벌리거나 오므려 확대·축소합니다. 배율 버튼을 누르면 기본 보기로 돌아갑니다.
- 세로 화면에서는 탐색기와 분석 패널을 번갈아 열 수 있습니다. 가로 화면에서는 양쪽을 함께 열고 경계선을 끌어 너비를 조절할 수 있습니다.
- 노드와 참조선은 가볍게 탭하세요. 소스와 파일 목록은 각 영역에서 따로 스크롤합니다.
