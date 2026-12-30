import type { CSSProperties, ReactNode } from 'react';
import styles from './Icon.module.css';

/** Strokes marked `data-stroke` are drawn by <DrawIcon>; `data-fill` parts fade in after them. */
const S = (props: { d: string; w?: number }) => <path data-stroke d={props.d} strokeWidth={props.w} />;
const PLANE = 'M0-32C5-32 6-24 6-18V-8L30 8V15L6 8V20L13 27V32L0 28-13 32V27L-6 20V8L-30 15V8L-6-8V-18C-6-24-5-32 0-32Z';

type Definition = { box: string; stroke: number; gradient?: boolean; art: ReactNode };

const icons = {
  /* Service icons: burgundy to blue gradient */
  passport: {
    box: '58 66 354 452',
    stroke: 10.5,
    gradient: true,
    art: (
      <>
        <S d="M255 504H100a35 35 0 0 1-35-35V165a35 35 0 0 1 35-35H320a35 35 0 0 1 35 35V340" />
        <S d="M85 130 288 75Q328 68 329 130" />
        <S d="M210 189a75 75 0 1 0 .1 0Z" />
        <S d="M210 189a31 75 0 1 0 .1 0Z" />
        <S d="M136 263H284M152 213Q210 240 268 213M152 313Q210 286 268 313" />
        <S d="M115 386H230M115 426H212" />
        <S d="M328 357a78 78 0 1 0 .1 0Z" />
        <S d="M290 433 317 462 366 403" />
      </>
    ),
  },
  residence: {
    box: '26 54 422 424',
    stroke: 11.5,
    gradient: true,
    art: (
      <>
        <S w={17} d="M37 278V222L215 74Q237 58 259 74L437 222V278" />
        <S d="M177 193a47 47 0 1 0 .1 0Z" />
        <S d="M308 217a44 44 0 1 0 .1 0Z" />
        <S d="M233 312C200 283 146 280 110 315 62 362 64 430 110 458Q135 474 165 468 166 398 236 398 306 398 308 468 334 474 358 458C404 430 410 366 372 325 342 295 300 295 268 325" />
        <S d="M236 328a36 36 0 1 0 .1 0Z" />
      </>
    ),
  },
  luggage: {
    box: '42 38 402 308',
    stroke: 10,
    gradient: true,
    art: (
      <>
        <S d="M180 98V70a25 25 0 0 1 25-25H255a25 25 0 0 1 25 25V98" />
        <S d="M100 255V150a43 43 0 0 1 43-43H305a43 43 0 0 1 43 43V160M348 192V275a43 41 0 0 1-43 41H145Q115 316 103 294" />
        <S d="M160 109V245M290 109V200M290 240V314" />
        <S d="M133 318a20 21 0 0 0 40 0M280 318a20 21 0 0 0 40 0" />
        <S d="M75 213C40 245 40 272 95 275 190 278 320 235 385 155" w={8} />
        <path data-fill d={PLANE} transform="translate(410 113) rotate(50) scale(1.12)" className={styles.planeFill} />
      </>
    ),
  },
  globe: {
    box: '14 48 436 366',
    stroke: 6,
    gradient: true,
    art: (
      <>
        <S d="M90 322A162 162 0 1 1 382 205M388 260A162 162 0 0 1 115 355" />
        <S d="M230 85V300M230 340V405M70 243H270" />
        <S d="M112 142Q230 205 345 142M135 372Q230 300 325 372" />
        <S d="M222 85C150 140 130 240 155 305M238 85C285 120 305 165 308 200M168 345Q185 385 222 405M295 345Q275 385 238 405" />
        <S d="M65 282C5 315 5 345 65 346 130 345 200 315 280 280" />
        <S d="M378 245C440 225 455 190 425 155" />
        <S d="M408 150C380 112 370 102 370 88a37 35 0 0 1 75 0C445 102 435 115 408 150Z" />
        <S d="M405 80a12 12 0 1 0 .1 0Z" />
        <path data-stroke d={PLANE} transform="translate(325 252) rotate(68) scale(1.25)" strokeWidth={5} />
      </>
    ),
  },
  /* Brand icons: single colour */
  chat: {
    box: '10 34 444 408',
    stroke: 17,
    art: (
      <>
        <S d="M108 352H60a40 40 0 0 1-40-40V85a40 40 0 0 1 40-40H403a40 40 0 0 1 40 40V312a40 40 0 0 1-40 40H185C165 400 130 430 75 430 110 410 112 380 108 352Z" />
        {[135, 230, 327].map((x) => (
          <circle key={x} data-fill cx={x} cy="198" r="19" className={styles.fill} />
        ))}
      </>
    ),
  },
  shield: {
    box: '30 36 420 476',
    stroke: 18,
    art: (
      <>
        <S d="M41 122Q110 110 190 62 240 32 290 62 370 110 440 122C440 290 380 420 240 501 100 420 41 290 41 122Z" />
        <S d="M165 260 233 322 320 182" />
      </>
    ),
  },
  layers: {
    box: '22 42 442 328',
    stroke: 17,
    art: (
      <>
        <S d="M32 140 243 52 453 140 243 228Z" />
        <S d="M32 184 243 272 453 184" />
        <S d="M32 228 243 316 453 228" />
        <S d="M32 272 243 360 453 272" />
      </>
    ),
  },
  key: {
    box: '32 42 412 566',
    stroke: 21,
    art: <S d="M202 594V355A112 112 0 1 1 272 355V440A194 194 0 1 0 44 270C50 390 130 490 202 594Z" />,
  },
  /* Interface icons */
  envelope: { box: '0 0 14 10', stroke: 0.8, art: <path d="M.5.5H13.5V9.5H.5ZM.5.8 7 5.8 13.5.8" /> },
  arrow: { box: '0 0 33 16', stroke: 1.3, art: <path d="M0 8H32M25 1 32 8 25 15" /> },
  pin: { box: '0 0 12 16', stroke: 0, art: <path className={styles.fill} d="M6 1a5 5 0 0 1 5 5C11 9.500 6 15 6 15S1 9.500 1 6A5 5 0 0 1 6 1Zm0 2.700a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400Z" /> },
  clock: { box: '0 0 14 14', stroke: 0, art: <path className={styles.fill} fillRule="evenodd" d="M7 0a7 7 0 1 1 0 14A7 7 0 0 1 7 0Zm-.6 3v4.300l2.800 2.800.9-.9-2.400-2.400V3Z" /> },
  mail: { box: '0 0 14 11', stroke: 0, art: <path className={styles.fill} d="M1.500 0h11A1.500 1.500 0 0 1 14 1.300L7 5.500 0 1.300A1.500 1.500 0 0 1 1.500 0ZM0 2.700l7 4.200 7-4.200v6.800A1.500 1.500 0 0 1 12.500 11h-11A1.500 1.500 0 0 1 0 9.500Z" /> },
  instagram: { box: '0 0 16 16', stroke: 0, art: <path className={styles.fill} fillRule="evenodd" d="M5 .5h6A4.500 4.500 0 0 1 15.500 5v6a4.500 4.500 0 0 1-4.500 4.500H5A4.500 4.500 0 0 1 .5 11V5A4.500 4.500 0 0 1 5 .5Zm3 4.200a3.300 3.300 0 1 0 0 6.600 3.300 3.300 0 0 0 0-6.600Zm4.200-2.100a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" /> },
  facebook: { box: '0 0 16 16', stroke: 0, art: <path className={styles.fill} d="M4 .5h8A3.500 3.500 0 0 1 15.500 4v8a3.500 3.500 0 0 1-3.500 3.500h-1.700V10h1.900l.3-2.100h-2.200V6.600c0-.7.300-1.100 1.200-1.100h1.100V3.600A12 12 0 0 0 11 3.500C9.200 3.500 8.100 4.600 8.100 6.400v1.500H6.200V10h1.900v5.500H4A3.500 3.500 0 0 1 .5 12V4A3.500 3.500 0 0 1 4 .5Z" /> },
  twitter: { box: '0 0 16 16', stroke: 0, art: <path className={styles.fill} d="M15.800 3.100a6 6 0 0 1-1.800.5 3.200 3.200 0 0 0 1.400-1.800 6.300 6.300 0 0 1-2 .8 3.200 3.200 0 0 0-5.500 2.900A9.100 9.100 0 0 1 1.300 2.200a3.200 3.200 0 0 0 1 4.300 3.100 3.100 0 0 1-1.500-.4 3.200 3.200 0 0 0 2.600 3.200 3.200 3.200 0 0 1-1.400.1 3.200 3.200 0 0 0 3 2.200A6.400 6.400 0 0 1 .2 12.900 9.100 9.100 0 0 0 14.200 4.700a6.500 6.500 0 0 0 1.600-1.600Z" /> },
  youtube: { box: '0 0 18 14', stroke: 0, art: <path className={styles.fill} fillRule="evenodd" d="M3.500.5h11A3 3 0 0 1 17.500 3.500v7a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3ZM7.300 4.200v5.600L12 7Z" /> },
} satisfies Record<string, Definition>;

export type IconName = keyof typeof icons;

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const { box, stroke, art, ...rest } = icons[name] as Definition;
  const [x, y, w, h] = box.split(' ').map(Number);
  return (
    <svg viewBox={box} strokeWidth={stroke} aria-hidden="true" className={`${styles.icon} ${rest.gradient ? styles.gradient : ''} ${className}`}>
      {rest.gradient && (
        // Every instance draws the same definition, so sharing the id between instances is harmless.
        <defs>
          <linearGradient id={`icon-${name}`} gradientUnits="userSpaceOnUse" x1={x} y1={y + h * 0.6} x2={x + w} y2={y + h * 0.35}>
            <stop offset="0" stopColor="#8d1a3a" />
            <stop offset=".45" stopColor="#8a3a6e" />
            <stop offset=".78" stopColor="#7d62b4" />
            <stop offset="1" stopColor="#86a6d6" />
          </linearGradient>
        </defs>
      )}
      <g style={rest.gradient ? ({ '--icon-paint': `url(#icon-${name})` } as CSSProperties) : undefined}>{art}</g>
    </svg>
  );
}
