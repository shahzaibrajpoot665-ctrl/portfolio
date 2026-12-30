import {
  ArrowRight,
  AudioLines,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Headphones,
  Menu,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Volume2,
} from "lucide-react";

function Landscape() {
  return (
    <svg
      viewBox="0 0 420 206"
      preserveAspectRatio="xMidYMid slice"
      className="landscape"
    >
      <rect width="420" height="206" fill="#fbd9b1" />
      <circle cx="271" cy="82" r="59" fill="#fc684a" />
      <path d="M0 80L100 125L211 98L319 142L420 58V206H0" fill="#f49c7f" />
      <path
        d="M55 178L148 128L214 50L234 50L306 130L420 176V206H55"
        fill="#7776ba"
      />
      <path
        d="M172 100L214 50L234 50L276 96L236 81L247 104L227 86L209 115L211 88L184 107L202 81"
        fill="#fff4eb"
      />
      <path d="M0 109Q115 126 219 169Q336 115 420 109V206H0" fill="#555098" />
      <path d="M0 153Q190 209 420 136V206H0" fill="#292352" />
      <path
        d="M323 175V91H331V175M368 166V91H376V166M306 78Q350 91 394 78L388 92Q350 98 311 92M313 103H386V110H313"
        fill="#211c38"
      />
    </svg>
  );
}
function Language() {
  return (
    <>
      <div className="browser lesson">
        <div className="mini-nav">
          <strong>あ　Japanese</strong>
          <span>Lessons　　 Practice　　 Library</span>
          <Search />
        </div>
        <div className="lesson-body">
          <b>Continue learning</b>
          <div className="lesson-cover">
            <Landscape />
            <div>
              LESSON 01<b>Greetings</b>
              <span>Start lesson　→</span>
            </div>
          </div>
          <div className="tiles">
            {["Vocabulary", "Listening", "Reading"].map((t, i) => (
              <div key={t}>
                {i === 0 ? (
                  <BookOpen />
                ) : i === 1 ? (
                  <Headphones />
                ) : (
                  <AudioLines />
                )}
                {t}
                <ChevronRight />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="phone">
        <div className="mini-nav">
          <Menu />
          Practice
          <Volume2 />
        </div>
        <Landscape />
        <b>こんにちは</b>
        <p>Hello</p>
        <div className="round">
          <Play fill="currentColor" />
        </div>
      </div>
    </>
  );
}
function Planner({ kitchen }: { kitchen: boolean }) {
  return (
    <>
      {kitchen ? (
        <svg className="produce" viewBox="0 0 400 210">
          <path
            fill="#537042"
            d="M115 129Q6 125 29 52Q109 47 115 129M305 101Q304 10 380 23Q385 100 305 101"
          />
          <circle cx="96" cy="140" r="59" fill="#bc361b" />
          <circle cx="96" cy="140" r="48" fill="#db4b21" />
          <path
            fill="#405432"
            d="M95 108l8 22 22-10-15 19 17 11-24-3-12 19 1-20-27 5 20-16-21-13 27 6z"
          />
          <circle cx="307" cy="86" r="68" fill="#ee9c28" />
          <circle cx="307" cy="86" r="62" fill="#fff2cd" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + i * 45 + " 307 86)"}
              fill="#fca923"
              d="M310 81L311 30Q331 30 344 45Z"
            />
          ))}
        </svg>
      ) : (
        <div className="phone back-phone">
          <div className="mini-nav">
            <Menu />
            <Plus />
          </div>
          <b>This week</b>
          <div className="dial">Focus</div>
          <p>Study schedule</p>
          <div className="week">
            {["M", "T", "W", "T", "F"].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>
      )}
      <div className="phone planner">
        <div className="mini-nav">
          <Menu />
          <CalendarDays />
        </div>
        <b>{kitchen ? "In the kitchen" : "Today’s plan"}</b>
        <p>{kitchen ? "Morning service" : "Study sessions"}</p>
        <div className="task">
          <Clock3 />
          {kitchen ? "Up next" : "Next session"}
          <strong>{kitchen ? "Pastry prep" : "Mathematics"}</strong>
        </div>
        {(kitchen
          ? ["Cold station", "Sauces", "Desserts"]
          : ["Biology", "Reading", "Revision"]
        ).map((t) => (
          <div className="item" key={t}>
            <Check />
            {t}
            <ChevronRight />
          </div>
        ))}
      </div>
    </>
  );
}
function Browser({ slug }: { slug: string }) {
  const shop = slug === "shopping",
    health = slug === "medical";
  return (
    <div className="browser web">
      <div className="mini-nav">
        <strong>
          {shop
            ? "Form / Store"
            : health
              ? "✚  Care abroad"
              : "Events / Calendar"}
        </strong>
        <span>
          {shop
            ? "Collection　　 Objects"
            : health
              ? "Care　　 Destinations"
              : "Agenda　　 Schedule"}
        </span>
        {shop ? <ShoppingBag /> : <Menu />}
      </div>
      <div className="web-body">
        <div>
          <p>
            {shop
              ? "COLLECTION 01"
              : health
                ? "MEDICAL TRAVEL"
                : "FRIDAY, MAY 08"}
          </p>
          <b>
            {shop ? (
              <>
                Light
                <br />
                studies.
              </>
            ) : health ? (
              <>
                Plan your
                <br />
                care.
              </>
            ) : (
              <>
                Design
                <br />
                Sessions
              </>
            )}
          </b>
          <div className="round">
            <ArrowRight />
          </div>
        </div>
        {shop ? (
          <svg viewBox="0 0 180 188">
            <ellipse cx="91" cy="175" rx="75" ry="6" fill="#0001" />
            <path d="M74 79H106L122 170Q100 180 58 170Z" fill="#9f3416" />
            <path d="M74 79H91L83 174L58 170" fill="#ec602e" />
            <path d="M9 89A81 81 0 0 1 171 89" fill="#ec5525" />
            <ellipse cx="90" cy="89" rx="81" ry="6" fill="#ffbc72" />
          </svg>
        ) : health ? (
          <svg viewBox="0 0 180 188">
            <circle cx="90" cy="94" r="84" fill="#93ddd2" />
            <g stroke="#1b6267" fill="none">
              <ellipse cx="90" cy="94" rx="46" ry="84" />
              <path d="M6 94H174M90 10V178M21 46Q90 80 159 46M21 142Q90 108 159 142" />
            </g>
            <path d="M90 52V136M48 94H132" stroke="#fff" strokeWidth="24" />
          </svg>
        ) : (
          <div className="poster">
            {Array.from({ length: 13 }, (_, i) => (
              <i key={i} style={{ transform: "rotate(" + i * 14 + "deg)" }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export function Mockup({ slug }: { slug: string }) {
  if (slug === "language") return <Language />;
  if (slug === "study" || slug === "kitchen")
    return <Planner kitchen={slug === "kitchen"} />;
  return <Browser slug={slug} />;
}
