# 도석의 길 — GitHub 업로드용 패키지

`minigame.html` + `assets/` + `atlas/` 세 개만 올리면 게임이 그대로 동작합니다.

```
minigame.html     # 게임 본체 (코드/UI/CSS 포함, atlas·assets를 상대경로로 참조)
assets/           # 사운드·로고·스플래시·아이콘 + 표피 폴백 텍스처(tex)
atlas/            # 표피 스프라이트 8場口 × 20장 + 場口별 시트 + manifest
.nojekyll         # GitHub Pages에서 그대로 서빙하기 위한 빈 파일
README.md
```

## 업로드

1. 저장소 루트에 위 폴더/파일을 그대로 올린다(폴더 통째로 드래그).
2. 이미 `index.html`을 쓰고 있다면 덮어쓰지 말고, 링크만 추가:
   `<a href="minigame.html">도석의 길</a>`
3. Settings → Pages → Branch `main` / root.
4. 접속: `https://<계정>.github.io/<저장소>/minigame.html`

`assets/` 이름이 이미 다른 용도로 쓰이고 있으면 게임을 하위 폴더로 묶어 올리면 됩니다.

```
doseok/
  minigame.html
  assets/
  atlas/
```
이때는 경로가 상대경로라 그대로 동작하고, 링크만 `doseok/minigame.html`로 바꾸면 됩니다.

## 이번에 반영된 것 (표피 아틀라스 편입)

- **표피 = 고정 스프라이트**: `paintShell`이 場口별 `atlas/<場口>/<場口>_01..20.png` 중 하나를 골라 그립니다. 절차 생성 표피는 폴백으로만 남김.
- **실루엣 마스크 일원화**: 스프라이트 알파로 `shape.mask`·`shape.cx/cy`를 재구성. 그래서 開窗(窗口)·절단 斷面·내부 레이어가 전부 같은 경계 안에서 그려집니다(내부가 표피 밖으로 삐져나오지 않음).
- **松花·蟒帶 = 별도 색필터 레이어**: 스프라이트에 그리지 않고 `songhuaField()`가 만든 반투명 필드를 `source-atop`으로 얹습니다. 강도는 `colorVar`(색 확률 축)에서 파생돼 `stone.sgStrength`로 노출되므로, 松花가 진하게 보이는 돌은 실제 開窗 색 확률도 같이 올라가는 구조입니다.
- **좌우반전**: 파일 복제 없이 렌더 시 미러. `ATLAS_MIRROR`에서 場口별로 허용/금지(大馬坎·南齊는 광택 방향 때문에 금지).
- **픽셀 유지**: `imageSmoothingEnabled=false`, 색조 지터 ±3°, 밝기 0.96~1.02만 적용.

## 알려진 한계

- 같은 형태의 4변형은 계열이 동일(형태 단위 차이는 5종).
- 아틀라스는 256px 원본을 표시 크기(192/56)로 직접 축소해서 그립니다. 정수배 축소가 아니라 계단이 살짝 섞입니다.
- `preview.html`(에셋 base64 인라인 사본)은 이 패키지에 넣지 않았습니다. 배포용이 아닙니다.
