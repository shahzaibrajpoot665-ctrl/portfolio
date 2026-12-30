"use client";
import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  PanelsTopLeft,
  Smartphone,
  Server,
  Database,
  Braces,
  ArrowUpRight,
} from "lucide-react";
import { profile, skills } from "../data";
export function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="clock">{time} PKT</span>;
}
export function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 2600);
      return () => clearTimeout(timer);
    }
  }, [status]);
  return (
    <button
      className="copy"
      aria-label="Copy email address"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setStatus("Copied");
        } catch {
          setStatus("Select the address to copy manually");
        }
      }}
    >
      {status === "Copied" ? <Check /> : <Copy size={18} />}
      <span role="status">{status}</span>
    </button>
  );
}
export function Print() {
  return (
    <button className="pill primary" onClick={() => window.print()}>
      Print / Save PDF <ArrowUpRight size={18} />
    </button>
  );
}
const icons = [PanelsTopLeft, Smartphone, Server, Database, Braces];
export function Expertise() {
  const [active, setActive] = useState(0);
  const current = skills[active];
  const Icon = icons[active];
  return (
    <>
      <div className="ecosystem">
        <div>
          {skills.map((s, i) => {
            const Glyph = icons[i];
            return (
              <button
                key={s.title}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-controls="tools"
              >
                <Glyph size={22} />
                {s.title}
                <ArrowUpRight />
              </button>
            );
          })}
        </div>
        <div className="tools" id="tools" aria-live="polite">
          <div key={current.title}>
            <Icon size={44} strokeWidth={1.3} />
            <p>{current.text}</p>
            <ul>
              {current.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="all-skills">
        {skills.map((s) => (
          <div key={s.title}>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
            <ul>
              {s.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
