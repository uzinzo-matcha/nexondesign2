# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.
>
> **소스:** Figma 파일 `W23EjPT47H0GfZjVlsvTLt` (node `3:1036`)

## 네이밍 규칙

- Figma 변수의 `/`는 CSS에서 `-`로 변환.
  예: `text/primary` → `--color-text-primary`
- 색상은 모두 `--color-` 프리픽스 적용 (Figma 최상위가 `primary/`, `text/`처럼 분류만 표기되어도 일괄 적용).
- 스페이싱은 Figma `Spacing/spacing-md` → `--spacing-md` (외부 `Spacing/` 카테고리 제거, CSS 프리픽스 `--spacing-`가 그 역할).
- Semantic 토큰은 Primitive를 `var()`로 참조하여 구조 유지.

## 색상 — Primitive (70개)

### Primary

| Figma 변수명 | CSS Property          | 값        |
| ------------ | --------------------- | --------- |
| primary/50   | `--color-primary-50`  | `#e6f1ff` |
| primary/100  | `--color-primary-100` | `#b1d5ff` |
| primary/200  | `--color-primary-200` | `#8bc0ff` |
| primary/300  | `--color-primary-300` | `#55a4ff` |
| primary/400  | `--color-primary-400` | `#3592ff` |
| primary/500  | `--color-primary-500` | `#0277ff` |
| primary/600  | `--color-primary-600` | `#026ce8` |
| primary/700  | `--color-primary-700` | `#0154b5` |
| primary/800  | `--color-primary-800` | `#01418c` |
| primary/900  | `--color-primary-900` | `#01326b` |

### Yellow

| Figma 변수명 | CSS Property         | 값        |
| ------------ | -------------------- | --------- |
| yellow/50    | `--color-yellow-50`  | `#fdf2e9` |
| yellow/100   | `--color-yellow-100` | `#f9d6bc` |
| yellow/200   | `--color-yellow-200` | `#f7c29c` |
| yellow/300   | `--color-yellow-300` | `#f3a66e` |
| yellow/400   | `--color-yellow-400` | `#f19552` |
| yellow/500   | `--color-yellow-500` | `#ed7a27` |
| yellow/600   | `--color-yellow-600` | `#d86f23` |
| yellow/700   | `--color-yellow-700` | `#a8571c` |
| yellow/800   | `--color-yellow-800` | `#824315` |
| yellow/900   | `--color-yellow-900` | `#643310` |

### Blue

| Figma 변수명 | CSS Property       | 값        |
| ------------ | ------------------ | --------- |
| blue/50      | `--color-blue-50`  | `#e6fbfb` |
| blue/100     | `--color-blue-100` | `#b0f4f1` |
| blue/200     | `--color-blue-200` | `#8aeeeb` |
| blue/300     | `--color-blue-300` | `#54e7e2` |
| blue/400     | `--color-blue-400` | `#33e2dc` |
| blue/500     | `--color-blue-500` | `#00dbd3` |
| blue/600     | `--color-blue-600` | `#00c7c0` |
| blue/700     | `--color-blue-700` | `#009b96` |
| blue/800     | `--color-blue-800` | `#007874` |
| blue/900     | `--color-blue-900` | `#005c59` |

### Green

| Figma 변수명 | CSS Property        | 값        |
| ------------ | ------------------- | --------- |
| green/50     | `--color-green-50`  | `#eafbf2` |
| green/100    | `--color-green-100` | `#bef3d6` |
| green/200    | `--color-green-200` | `#9eedc3` |
| green/300    | `--color-green-300` | `#72e4a7` |
| green/400    | `--color-green-400` | `#56df96` |
| green/500    | `--color-green-500` | `#2cd77c` |
| green/600    | `--color-green-600` | `#28c471` |
| green/700    | `--color-green-700` | `#1f9958` |
| green/800    | `--color-green-800` | `#187644` |
| green/900    | `--color-green-900` | `#125a34` |

### Grey

| Figma 변수명 | CSS Property       | 값        |
| ------------ | ------------------ | --------- |
| grey/50      | `--color-grey-50`  | `#f9f9f9` |
| grey/100     | `--color-grey-100` | `#f2f2f2` |
| grey/200     | `--color-grey-200` | `#dddddd` |
| grey/300     | `--color-grey-300` | `#bbbbbb` |
| grey/400     | `--color-grey-400` | `#999999` |
| grey/500     | `--color-grey-500` | `#888888` |
| grey/600     | `--color-grey-600` | `#666666` |
| grey/700     | `--color-grey-700` | `#505050` |
| grey/800     | `--color-grey-800` | `#333333` |
| grey/900     | `--color-grey-900` | `#1a1a1a` |

### White (alpha)

| Figma 변수명     | CSS Property        | 값          |
| ---------------- | ------------------- | ----------- |
| white/White 100% | `--color-white-100` | `#ffffff`   |
| white/White 90%  | `--color-white-90`  | `#ffffffe5` |
| white/White 80%  | `--color-white-80`  | `#ffffffcc` |
| white/White 70%  | `--color-white-70`  | `#ffffffb2` |
| white/White 60%  | `--color-white-60`  | `#ffffff99` |
| white/White 50%  | `--color-white-50`  | `#ffffff80` |
| white/White 40%  | `--color-white-40`  | `#ffffff66` |
| white/White 30%  | `--color-white-30`  | `#ffffff4d` |
| white/White 20%  | `--color-white-20`  | `#ffffff33` |
| white/White 10%  | `--color-white-10`  | `#ffffff1a` |

### Black (alpha)

| Figma 변수명     | CSS Property        | 값          |
| ---------------- | ------------------- | ----------- |
| black/Black 100% | `--color-black-100` | `#000000`   |
| black/Black 90%  | `--color-black-90`  | `#000000e5` |
| black/Black 80%  | `--color-black-80`  | `#000000cc` |
| black/Black 70%  | `--color-black-70`  | `#000000b2` |
| black/Black 60%  | `--color-black-60`  | `#00000099` |
| black/Black 50%  | `--color-black-50`  | `#00000080` |
| black/Black 40%  | `--color-black-40`  | `#00000066` |
| black/Black 30%  | `--color-black-30`  | `#0000004d` |
| black/Black 20%  | `--color-black-20`  | `#00000033` |
| black/Black 10%  | `--color-black-10`  | `#0000001a` |

## 색상 — Semantic (24개)

### Text

| Figma 변수명        | CSS Property                  | 참조                     | 용도                |
| ------------------- | ----------------------------- | ------------------------ | ------------------- |
| text/primary        | `--color-text-primary`        | `var(--color-grey-900)`  | 본문 메인           |
| text/secondary      | `--color-text-secondary`      | `var(--color-grey-600)`  | 본문 보조           |
| text/grey           | `--color-text-grey`           | `var(--color-grey-400)`  | 비활성/플레이스홀더 |
| text/inverse        | `--color-text-inverse`        | `var(--color-white-100)` | 반전 텍스트         |
| text/recommend      | `--color-text-recommend`      | `var(--color-blue-500)`  | 추천 강조           |
| text/footer link    | `--color-text-footer-link`    | `var(--color-white-60)`  | 푸터 링크           |
| text/footer caption | `--color-text-footer-caption` | `var(--color-white-50)`  | 푸터 캡션           |

### Background

| Figma 변수명             | CSS Property                       | 참조                       | 용도                                     |
| ------------------------ | ---------------------------------- | -------------------------- | ---------------------------------------- |
| background/white         | `--color-background-white`         | `var(--color-white-100)`   | 기본 흰 배경                             |
| background/grey          | `--color-background-grey`          | `var(--color-grey-50)`     | 회색 배경                                |
| background/active        | `--color-background-active`        | `var(--color-primary-500)` | 활성 상태                                |
| background/pressed       | `--color-background-pressed`       | `var(--color-primary-700)` | 눌림 상태                                |
| background/recommend     | `--color-background-recommend`     | `var(--color-blue-500)`    | 추천 배경                                |
| background/pick          | `--color-background-pick`          | `var(--color-yellow-500)`  | 픽 배경                                  |
| background/update        | `--color-background-update`        | `var(--color-green-500)`   | 업데이트 배경                            |
| background/primary btn   | `--color-background-primary-btn`   | `var(--color-grey-900)`    | Primary 버튼                             |
| background/secondary btn | `--color-background-secondary-btn` | `var(--color-grey-700)`    | Secondary 버튼                           |
| background/footer        | `--color-background-footer`        | `var(--color-grey-800)`    | 푸터 배경                                |
| background/divider       | `--color-background-divider`       | `var(--color-white-20)`    | 구분선                                   |
| background/pagenation    | `--color-background-pagenation`    | `var(--color-white-10)`    | 페이지네이션 배경 (Figma 원본 철자 보존) |

### Border

| Figma 변수명     | CSS Property               | 참조                       | 용도        |
| ---------------- | -------------------------- | -------------------------- | ----------- |
| border/primary   | `--color-border-primary`   | `var(--color-grey-900)`    | 주 보더     |
| border/secondary | `--color-border-secondary` | `var(--color-grey-300)`    | 보조 보더   |
| border/focus     | `--color-border-focus`     | `var(--color-primary-600)` | 포커스 보더 |

### Icon

| Figma 변수명    | CSS Property              | 참조                    | 용도        |
| --------------- | ------------------------- | ----------------------- | ----------- |
| icon/grey       | `--color-icon-grey`       | `var(--color-grey-800)` | 기본 아이콘 |
| icon/light-grey | `--color-icon-light-grey` | `var(--color-grey-300)` | 옅은 아이콘 |

## 스페이싱 (10개)

| Figma 변수명         | CSS Property     | 값     |
| -------------------- | ---------------- | ------ |
| Spacing/spacing-none | `--spacing-none` | `0`    |
| Spacing/spacing-3xs  | `--spacing-3xs`  | `2px`  |
| Spacing/spacing-xxs  | `--spacing-xxs`  | `4px`  |
| Spacing/spacing-xs   | `--spacing-xs`   | `8px`  |
| Spacing/spacing-sm   | `--spacing-sm`   | `12px` |
| Spacing/spacing-md   | `--spacing-md`   | `16px` |
| Spacing/spacing-lg   | `--spacing-lg`   | `20px` |
| Spacing/spacing-xl   | `--spacing-xl`   | `24px` |
| Spacing/spacing-2xl  | `--spacing-2xl`  | `32px` |
| Spacing/spacing-3xl  | `--spacing-3xl`  | `40px` |

## 이 추출에서 제외된 Figma 변수 (참고)

다음은 본 추출 범위(colors/spacing) 밖이라 포함하지 않음. 필요 시 별도 토큰 파일을 추가해야 함.

- Radius (7개): `radius-none`/`xxs`/`xs`/`sm`/`md`/`lg`/`xl`
- Typography primitive (19개): font-size 10 / line-height 6 / font-weight 2 / font-family 1
- Typography composite (11개): `Type/H1Headline` ~ `Type/C2Caption`
- Shadow (2개): `shadow/sm`, `shadow/lg`

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--color-*)` 사용.
2. Figma가 스페이싱 숫자 반환 → 이 테이블에서 `var(--spacing-*)` 매핑.
3. 가능하면 Semantic 토큰을 우선 사용. Primitive 직접 사용은 새로운 패턴이 필요한 경우에만.
4. 테이블에 없는 값 → 새 변수를 임의로 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그 후 사용자에게 보고.
