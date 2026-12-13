# Portfolio

Git 학습 참가자가 클론해 실행할 수 있는, 서버 API가 없는 React/Vite/TypeScript 정적 포트폴리오입니다.

## Docker Compose 실행

클론한 저장소 루트에서 Docker Compose로 실행합니다.

```bash
docker compose up -d --build
```

브라우저에서 [http://localhost:4001/](http://localhost:4001/)을 엽니다.

종료하려면 저장소 루트에서 다음 명령을 실행합니다.

```bash
docker compose down
```

## 로컬 개발

Node.js 22를 사용합니다. 저장소를 클론한 뒤 저장소 루트에서 아래 명령을 실행합니다.

```bash
npm ci
npm run dev
```

개발 서버는 보통 [http://localhost:5173/](http://localhost:5173/)에서 실행됩니다.

TypeScript 검사와 번들 생성을 확인하려면 다음 명령을 실행합니다.

```bash
npm run build
```

## 기여

일반 UI로 문제를 재현합니다. 재현 단계와 기대 동작, 실제 동작을 포함해 이슈를 등록합니다. 이후 저장소를 포크하고 브랜치를 만듭니다. 수정 후 같은 절차로 문제가 해결됐는지 확인하고, 해당 이슈를 참조하는 PR을 제출합니다.

인트로 영상과 웹폰트는 외부 서비스에서 불러옵니다.

## 과제

과제 내용 추가입니다.