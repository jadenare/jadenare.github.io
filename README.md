# 도석의 길 (賭石之路)

비취 원석 賭石 시뮬레이션 · 스마트폰 전용 픽셀아트 게임 (데모버전)
**본 시뮬레이션은 교육용으로 개발되었으며 실제와는 차이가 다소 있습니다.**

## 파일
```
doseok-ui-gil.html   게임 본체 (CSS·JS·데이터 단일 파일 내장)
assets/splash.jpg    로딩화면 배경 (HTML에서 상대 경로로 연결)
```

## 이미 쓰고 있는 index.html 에서 링크로 열기
`index.html`은 그대로 두고, 아래 한 줄을 원하는 위치에 넣으면 됩니다.

```html
<a href="./doseok-ui-gil.html">도석의 길 열기</a>
```

버튼 형태 예시:

```html
<a href="./doseok-ui-gil.html"
   style="display:inline-block;padding:14px 22px;border-radius:12px;
          background:#1f4d3b;color:#f6efd8;text-decoration:none;font-family:sans-serif;
          font-size:15px;letter-spacing:.04em">도석의 길 열기</a>
```

- 두 파일이 **같은 폴더(저장소 루트)** 에 있으면 상대 링크·배경 이미지 모두 정상 동작합니다.
- `assets/splash.jpg` 폴더도 함께 업로드해야 로딩화면 배경이 나옵니다.
- GitHub Pages 설정(Settings → Pages → Deploy from a branch, `/ (root)`)은 그대로 쓰면 됩니다.
- 파일명은 자유롭게 바꿔도 됩니다. 바꿀 경우 위 링크의 파일명만 같이 수정하세요.

## 게임 요약
- 초기 자본 100,000원 · 5라운드 · 금액 단위 1,000원
- 場口 8곳, 種 8단계, 색 10종, 크랙·면뭉침·샌드아이·표피 하자
- 개창 5%부터 감정서 발급, 種 70% 확정 + 30% 개창률 보완
- 상승요인 2종 +15%, 3종 +32% 중첩 보너스
- 감정 완료 원석은 「도석 히스토리」에 4열로 기록(상세 보기·삭제)
