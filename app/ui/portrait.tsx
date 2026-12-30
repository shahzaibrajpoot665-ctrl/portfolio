import Image from "next/image";
import photo from "../portrait.png";
export function Portrait() {
  return (
    <div className="art">
      <svg viewBox="0 0 600 640" className="drawing" aria-hidden="true">
        <defs>
          {/* Key the pale backdrop while retaining the bright shirt and reflections in the glasses. */}
          <filter
            id="matte"
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 -5.4 0 4.25"
              result="cutout"
            />
            <feFlood
              x="37%"
              width="27%"
              y="24%"
              height="76%"
              floodColor="white"
              result="face"
            />
            <feFlood
              x="36.7%"
              width="29.2%"
              y="62.4%"
              height="2%"
              floodColor="white"
            />
            <feComposite in2="face" operator="over" result="collar" />
            <feFlood
              x="36%"
              width="30.5%"
              y="63.8%"
              height="36.2%"
              floodColor="white"
            />
            <feComposite in2="collar" operator="over" result="shirt" />
            <feFlood
              x="29%"
              width="42%"
              y="34%"
              height="10%"
              floodColor="white"
            />
            <feComposite in2="shirt" operator="over" />
            <feComposite in2="cutout" operator="over" result="mask" />
            <feComposite in="SourceGraphic" in2="mask" operator="in" />
          </filter>
          <linearGradient id="disk" x2=".18" y2="1">
            <stop stopColor="#c4f972" />
            <stop offset="1" stopColor="#99c24b" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="#a2ac9e" strokeWidth=".8">
          <path opacity=".34" strokeDasharray="5 6" d="M300 0V640M0 311H600" />
          <circle cx="300" cy="311" r="265" opacity=".4" />
          <circle
            cx="300"
            cy="311"
            r="250"
            strokeDasharray="1 6"
            strokeWidth="3"
            opacity=".54"
          />
          <circle cx="300" cy="311" r="226" fill="url(#disk)" stroke="none" />
          <path
            d="M28 75h18m-9-9v18M554 75h18m-9-9v18M28 547h18m-9-9v18M554 547h18m-9-9v18"
            stroke="#d2d6cb"
            strokeWidth="1.3"
          />
          <g fill="#bef264" stroke="none">
            <circle cx="35" cy="311" r="4" />
            <circle cx="565" cy="311" r="4" />
            <circle cx="487.38" cy="123.62" r="5" />
          </g>
        </g>
      </svg>
      <div className="photo">
        <Image
          src={photo}
          alt="Shahzaib Ali in a suit and glasses"
          preload
          fetchPriority="high"
          sizes="(max-width: 740px) 90vw, (max-width: 1550px) 40vw, 650px"
        />
      </div>
      <svg
        className="signature"
        viewBox="0 0 260 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M75 23C97 -6 34 14 18 34C3 53 81 40 65 60C50 79 -8 88 8 73Q21 62 62 58M59 69Q97 -5 90 21Q84 44 61 64Q92 38 77 62Q76 69 88 56Q100 43 104 51Q100 46 88 61Q82 73 104 52Q97 73 114 50Q145 -5 127 33L108 65Q134 39 124 60Q121 66 137 52L148 51L131 68L153 59Q158 49 166 52Q161 48 151 63Q148 70 165 54Q162 70 177 52Q165 77 188 52L202 24L179 66Q203 42 194 61L188 65L203 59M180 42l2-2" />
        <path d="M185 85L232 27Q220 71 226 78M197 66L241 54M228 69Q263 5 252 31Q244 47 230 61Q228 72 245 55Q236 73 258 58M248 47l1-2M32 95Q98 74 200 77Q138 80 88 94" />
      </svg>
    </div>
  );
}
