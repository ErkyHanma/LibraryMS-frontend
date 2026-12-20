type BookTone = "blue" | "gold" | "green" | "cream" | "mist";

type Book = {
  x: number;
  y: number;
  w: number;
  h: number;
  tone: BookTone;
};

const toneClass: Record<BookTone, string> = {
  blue: "fill-primary",
  gold: "fill-marigold",
  green: "fill-status-returned",
  cream: "fill-background/90",
  mist: "fill-background/45",
};

const shelfRows: { shelfY?: number; books: Book[] }[] = [
  {
    shelfY: 172,
    books: [
      { x: 168, y: 136, w: 13, h: 36, tone: "gold" },
      { x: 184, y: 126, w: 17, h: 46, tone: "blue" },
      { x: 204, y: 138, w: 12, h: 34, tone: "cream" },
      { x: 219, y: 132, w: 19, h: 40, tone: "green" },
      { x: 241, y: 124, w: 15, h: 48, tone: "blue" },
      { x: 259, y: 140, w: 12, h: 32, tone: "gold" },
      { x: 274, y: 130, w: 21, h: 42, tone: "mist" },
      { x: 298, y: 134, w: 14, h: 38, tone: "blue" },
      { x: 315, y: 126, w: 18, h: 46, tone: "gold" },
      { x: 336, y: 138, w: 13, h: 34, tone: "cream" },
      { x: 352, y: 132, w: 20, h: 40, tone: "green" },
      { x: 375, y: 124, w: 14, h: 48, tone: "blue" },
      { x: 392, y: 136, w: 18, h: 36, tone: "mist" },
      { x: 413, y: 128, w: 14, h: 44, tone: "gold" },
      { x: 430, y: 138, w: 18, h: 34, tone: "blue" },
    ],
  },
  {
    shelfY: 250,
    books: [
      { x: 176, y: 210, w: 16, h: 40, tone: "blue" },
      { x: 195, y: 200, w: 20, h: 50, tone: "cream" },
      { x: 218, y: 212, w: 14, h: 38, tone: "green" },
      { x: 235, y: 196, w: 22, h: 54, tone: "blue" },
      { x: 260, y: 210, w: 14, h: 40, tone: "gold" },
      { x: 277, y: 202, w: 18, h: 48, tone: "cream" },
      { x: 298, y: 214, w: 13, h: 36, tone: "blue" },
      { x: 314, y: 198, w: 22, h: 52, tone: "gold" },
      { x: 339, y: 208, w: 16, h: 42, tone: "green" },
      { x: 358, y: 200, w: 18, h: 50, tone: "blue" },
      { x: 379, y: 214, w: 14, h: 36, tone: "mist" },
      { x: 396, y: 204, w: 20, h: 46, tone: "gold" },
      { x: 419, y: 210, w: 15, h: 40, tone: "blue" },
      { x: 437, y: 198, w: 18, h: 52, tone: "green" },
      { x: 458, y: 214, w: 12, h: 36, tone: "cream" },
    ],
  },
  {
    shelfY: 328,
    books: [
      { x: 148, y: 284, w: 16, h: 44, tone: "blue" },
      { x: 167, y: 278, w: 20, h: 50, tone: "gold" },
      { x: 190, y: 292, w: 14, h: 36, tone: "cream" },
      { x: 207, y: 282, w: 18, h: 46, tone: "green" },
      { x: 228, y: 290, w: 14, h: 38, tone: "blue" },
      { x: 245, y: 276, w: 22, h: 52, tone: "gold" },
      { x: 270, y: 288, w: 14, h: 40, tone: "mist" },
      { x: 287, y: 280, w: 18, h: 48, tone: "blue" },
      { x: 308, y: 292, w: 13, h: 36, tone: "green" },
      { x: 324, y: 282, w: 20, h: 46, tone: "cream" },
      { x: 347, y: 278, w: 16, h: 50, tone: "blue" },
      { x: 366, y: 290, w: 18, h: 38, tone: "gold" },
      { x: 387, y: 280, w: 14, h: 48, tone: "green" },
      { x: 404, y: 286, w: 20, h: 42, tone: "blue" },
      { x: 427, y: 278, w: 18, h: 50, tone: "gold" },
      { x: 448, y: 292, w: 14, h: 36, tone: "mist" },
      { x: 465, y: 288, w: 12, h: 40, tone: "cream" },
    ],
  },
  {
    books: [
      { x: 140, y: 360, w: 16, h: 36, tone: "blue" },
      { x: 159, y: 354, w: 20, h: 42, tone: "gold" },
      { x: 182, y: 366, w: 14, h: 30, tone: "cream" },
      { x: 199, y: 358, w: 18, h: 38, tone: "green" },
      { x: 220, y: 364, w: 14, h: 32, tone: "blue" },
      { x: 237, y: 352, w: 22, h: 44, tone: "gold" },
      { x: 262, y: 360, w: 14, h: 36, tone: "mist" },
      { x: 279, y: 356, w: 18, h: 40, tone: "blue" },
      { x: 300, y: 366, w: 13, h: 30, tone: "green" },
      { x: 316, y: 358, w: 20, h: 38, tone: "cream" },
      { x: 339, y: 354, w: 16, h: 42, tone: "blue" },
      { x: 358, y: 364, w: 18, h: 32, tone: "gold" },
      { x: 379, y: 356, w: 14, h: 40, tone: "green" },
      { x: 396, y: 360, w: 20, h: 36, tone: "blue" },
      { x: 419, y: 354, w: 18, h: 42, tone: "gold" },
      { x: 440, y: 366, w: 14, h: 30, tone: "mist" },
      { x: 457, y: 360, w: 16, h: 36, tone: "blue" },
    ],
  },
];

const starPath =
  "M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8 Z";

const archPath = "M128 456 V230 A182 182 0 0 1 492 230 V456 Z";

const HeroIllustration = () => {
  return (
    <svg
      role="img"
      aria-labelledby="hero-illustration-title"
      viewBox="0 0 560 520"
      width="560"
      height="520"
      className="h-auto w-full overflow-visible"
    >
      <title id="hero-illustration-title">
        An illustrated library reading nook: an arched bookshelf filled with
        books, a warm lamp shining over an open book, a stack of books with a
        small plant, a mug of tea, and a floating library pass.
      </title>

      <defs>
        <clipPath id="hero-arch-clip">
          <path d={archPath} />
        </clipPath>
        <pattern
          id="hero-illustration-dots"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="2" className="fill-ink/30" />
        </pattern>
      </defs>

      {/* Warm sun and patterned accents behind the arch */}
      <circle cx="438" cy="128" r="98" className="fill-marigold" />

      <path
        d={starPath}
        transform="translate(36 58) scale(1.1)"
        className="fill-marigold"
      />
      <path
        d={starPath}
        transform="translate(530 52) scale(0.85)"
        className="fill-primary/70"
      />
      <path
        d={starPath}
        transform="translate(534 356) scale(0.65)"
        className="fill-marigold"
      />
      <circle cx="24" cy="182" r="3" className="fill-primary/40" />
      <circle cx="538" cy="236" r="2.5" className="fill-ink/30" />

      {/* Arched bookshelf */}
      <path d={archPath} className="fill-ink" />
      <path
        d="M146 444 V232 A164 164 0 0 1 474 232 V444"
        fill="none"
        className="stroke-background/15"
        strokeWidth="2"
      />

      <g clipPath="url(#hero-arch-clip)">
        {/* Crescent moon and stars */}
        <circle cx="310" cy="84" r="17" className="fill-marigold" />
        <circle cx="317" cy="78" r="15" className="fill-ink" />
        <path
          d={starPath}
          transform="translate(268 80) scale(0.85)"
          className="fill-background/85"
        />
        <path
          d={starPath}
          transform="translate(346 66) scale(0.65)"
          className="fill-marigold"
        />
        <path
          d={starPath}
          transform="translate(334 108) scale(0.5)"
          className="fill-background/70"
        />
        <circle cx="286" cy="110" r="1.8" className="fill-background/60" />
        <circle cx="250" cy="64" r="1.5" className="fill-background/40" />
        <circle cx="372" cy="96" r="2" className="fill-background/50" />

        {/* Shelves and book spines (no cover art) */}
        {shelfRows.map((row, rowIndex) => (
          <g key={rowIndex}>
            {row.books.map((book, bookIndex) => {
              const tone = toneClass[book.tone];
              return (
                <g key={`${book.x}-${book.y}`}>
                  <rect
                    x={book.x}
                    y={book.y}
                    width={book.w}
                    height={book.h}
                    rx="2"
                    className={tone}
                  />
                  <rect
                    x={book.x + 2}
                    y={book.y + 4}
                    width="1.5"
                    height={book.h - 8}
                    rx="0.75"
                    className="fill-background/25"
                  />
                  {(bookIndex + rowIndex) % 3 === 0 && (
                    <rect
                      x={book.x}
                      y={book.y + 8}
                      width={book.w}
                      height="2"
                      className="fill-background/35"
                    />
                  )}
                </g>
              );
            })}

            {/* A leaning book on the second shelf */}
            {rowIndex === 1 && (
              <g transform="rotate(-11 156 250)">
                <rect
                  x="150"
                  y="204"
                  width="15"
                  height="46"
                  rx="2"
                  className="fill-marigold"
                />
                <rect
                  x="152"
                  y="208"
                  width="1.5"
                  height="38"
                  rx="0.75"
                  className="fill-background/25"
                />
              </g>
            )}

            {row.shelfY && (
              <rect
                x="140"
                y={row.shelfY}
                width="340"
                height="5"
                rx="2.5"
                className="fill-background/25"
              />
            )}
          </g>
        ))}
      </g>

      {/* Lamp light falling across the books and desk */}
      <path
        d="M390 235 L435 251 L476 398 L246 398 Z"
        className="fill-marigold/15"
      />
      <path
        d="M400 242 L426 250 L448 396 L296 396 Z"
        className="fill-marigold/10"
      />

      {/* Desk */}
      <ellipse cx="286" cy="498" rx="212" ry="11" className="fill-ink/15" />
      <rect
        x="70"
        y="418"
        width="432"
        height="74"
        rx="24"
        className="fill-marigold"
      />
      <rect
        x="90"
        y="442"
        width="392"
        height="2"
        rx="1"
        className="fill-ink/10"
      />
      <rect
        x="258"
        y="454"
        width="56"
        height="6"
        rx="3"
        className="fill-ink/40"
      />
      <rect
        x="44"
        y="390"
        width="484"
        height="42"
        rx="21"
        className="fill-background stroke-ink/10"
        strokeWidth="1.5"
      />

      {/* Reading lamp */}
      <ellipse cx="478" cy="398" rx="22" ry="6" className="fill-ink" />
      <path
        d="M478 396 V272 Q478 212 428 198"
        fill="none"
        className="stroke-ink"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M478 396 V272 Q478 212 428 198"
        fill="none"
        className="stroke-marigold"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g transform="translate(420 222) rotate(20)">
        <path
          d="M-38 -18 Q0 -30 38 -18 L24 22 Q0 30 -24 22 Z"
          className="fill-primary stroke-marigold"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M-24 22 Q0 30 24 22"
          fill="none"
          className="stroke-marigold"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ellipse cx="0" cy="26" rx="11" ry="6" className="fill-background" />
      </g>

      {/* Stack of books with a small plant */}
      <ellipse cx="154" cy="404" rx="80" ry="7" className="fill-ink/15" />

      {/* Bottom book */}
      <rect x="78" y="362" width="122" height="40" rx="9" className="fill-primary" />
      <rect
        x="194"
        y="368"
        width="34"
        height="28"
        rx="4"
        className="fill-background stroke-ink/15"
        strokeWidth="1"
      />
      <path
        d="M200 376 H222 M200 384 H222 M200 392 H222"
        fill="none"
        className="stroke-ink/20"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="92"
        y="368"
        width="88"
        height="3.5"
        rx="1.75"
        className="fill-background/45"
      />
      <rect
        x="110"
        y="381"
        width="42"
        height="7"
        rx="3.5"
        className="fill-background/80"
      />
      <circle cx="178" cy="384.5" r="3" className="fill-background/55" />

      {/* Middle book */}
      <rect x="92" y="332" width="112" height="32" rx="8" className="fill-status-returned" />
      <rect
        x="200"
        y="337"
        width="26"
        height="22"
        rx="4"
        className="fill-background stroke-ink/15"
        strokeWidth="1"
      />
      <path
        d="M205 344 H220 M205 351 H220"
        fill="none"
        className="stroke-ink/20"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="104"
        y="338"
        width="74"
        height="3"
        rx="1.5"
        className="fill-background/40"
      />
      <rect
        x="122"
        y="347"
        width="34"
        height="6"
        rx="3"
        className="fill-background/80"
      />

      {/* Top book */}
      <rect x="106" y="304" width="94" height="30" rx="8" className="fill-marigold" />
      <rect
        x="196"
        y="309"
        width="24"
        height="20"
        rx="4"
        className="fill-background stroke-ink/15"
        strokeWidth="1"
      />
      <path
        d="M201 316 H214 M201 322 H214"
        fill="none"
        className="stroke-ink/20"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="116"
        y="310"
        width="62"
        height="3"
        rx="1.5"
        className="fill-ink/25"
      />
      <rect
        x="134"
        y="317"
        width="34"
        height="6"
        rx="3"
        className="fill-ink/50"
      />
      <path d="M174 334 H184 V360 L179 355 L174 360 Z" className="fill-ink" />

      {/* Plant on the stack */}
      <path
        d="M155 279 C150 264 136 250 124 246 C124 262 136 274 155 279 Z"
        className="fill-status-returned"
      />
      <path
        d="M155 279 C160 262 174 248 188 244 C188 260 174 274 155 279 Z"
        className="fill-status-returned"
      />
      <path
        d="M155 279 C148 258 152 238 160 224 C170 242 166 262 155 279 Z"
        className="fill-status-returned"
      />
      <path
        d="M154 274 C149 263 138 253 129 249 M156 274 C161 261 172 251 183 247 M156 274 C152 257 156 241 160 231"
        fill="none"
        className="stroke-background/35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="134" y="278" width="42" height="9" rx="4.5" className="fill-primary" />
      <path d="M139 287 H171 L167 305 H143 Z" className="fill-primary" />
      <path
        d="M145 292 H165"
        fill="none"
        className="stroke-background/25"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Open book */}
      <ellipse cx="314" cy="403" rx="92" ry="8" className="fill-ink/15" />
      <path
        d="M224 384 Q268 362 314 380 Q360 362 404 384 L408 402 Q362 388 314 404 Q266 388 222 402 Z"
        className="fill-primary"
      />
      <path
        d="M228 378 Q270 358 314 376 L314 398 Q270 382 226 396 Z"
        className="fill-background"
      />
      <path
        d="M314 376 Q358 358 400 378 L402 396 Q358 382 314 398 Z"
        className="fill-background"
      />
      <path
        d="M314 376 V398"
        fill="none"
        className="stroke-ink/15"
        strokeWidth="2"
      />
      <path
        d="M244 379 Q268 370 300 378 M242 386 Q268 377 298 385 M242 392 Q264 384 288 390 M330 378 Q352 370 384 379 M330 385 Q354 377 384 385 M330 392 Q350 385 372 391"
        fill="none"
        className="stroke-ink/35"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M334 396 H344 V424 L339 418 L334 424 Z" className="fill-ink" />

      {/* Mug of tea */}
      <ellipse cx="444" cy="402" rx="27" ry="6" className="fill-ink/15" />
      <path
        d="M436 350 C430 342 442 336 436 326 M448 348 C442 340 454 332 448 320"
        fill="none"
        className="stroke-marigold"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M460 370 Q480 368 480 384 Q480 396 460 396"
        fill="none"
        className="stroke-ink"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M424 358 H460 L457 396 Q456 402 450 402 H434 Q428 402 427 396 Z"
        className="fill-background stroke-ink"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M429 376 H457"
        fill="none"
        className="stroke-marigold"
        strokeWidth="3"
      />
      <ellipse
        cx="442"
        cy="358"
        rx="18"
        ry="4.5"
        className="fill-background stroke-ink"
        strokeWidth="2"
      />

     
    </svg>
  );
};

export default HeroIllustration;
