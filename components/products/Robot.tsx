"use client";
import { useState } from "react";
import s from "./shop.module.css";

export function Robot() {
  const [on, toggle] = useState(false);
  return (
    <div className={s.lab}>
      <svg viewBox="0 0 470 350" aria-hidden="true">
        <defs>
          <pattern
            id="paperGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 20V0H20" fill="none" stroke="#ded8fc" />
          </pattern>
          <radialGradient id="led">
            <stop stopColor="white" />
            <stop offset=".32" stopColor="#fffd80" />
            <stop offset=".7" stopColor="#ffc000" stopOpacity=".6" />
            <stop offset="1" stopColor="#ff9a00" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform="rotate(-6 235 175)">
          <rect
            x="86"
            y="24"
            width="302"
            height="322"
            rx="10"
            fill="#35237b"
            opacity=".25"
          />
          <rect x="84" y="15" width="302" height="322" rx="10" fill="white" />
          <rect
            x="84"
            y="15"
            width="302"
            height="322"
            rx="10"
            fill="url(#paperGrid)"
          />
          <path
            d="M185 15h100"
            stroke="#ffc745"
            strokeWidth="23"
            opacity=".85"
          />
          <g
            stroke="#162148"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M235 85V51M173 205l-36 26-18-36m178 10 36 26 19-36M202 260v31m66-31v31"
              fill="none"
            />
            <circle cx="235" cy="53" r="11" fill="#ff779e" />
            <path
              d="M176 304q0-35 42-20v20Zm76 0v-20q42-15 42 20Z"
              fill="#ffb435"
            />
            <rect
              x="173"
              y="174"
              width="124"
              height="92"
              rx="17"
              fill="#30d8c9"
            />
            <rect
              x="136"
              y="99"
              width="198"
              height="48"
              rx="16"
              fill="#ffb435"
            />
            <rect
              x="155"
              y="78"
              width="160"
              height="101"
              rx="27"
              fill="#9d7bff"
            />
            <rect
              x="171"
              y="94"
              width="128"
              height="68"
              rx="19"
              fill="#172353"
            />
            <path
              d="M222 139q13 13 26 0"
              fill="none"
              stroke="white"
              strokeWidth="4"
            />
            <path
              d="M235 245 210 221a14 14 0 0 1 25-14 14 14 0 0 1 25 14Z"
              fill={on ? "#fff681" : "#ff668f"}
              strokeWidth="4"
            />
          </g>
          {[202, 268].map((x) => (
            <g key={x}>
              <circle
                cx={x}
                cy="120"
                r="10"
                fill={on ? "#fff981" : "#cfc4ff"}
              />
              {on && <circle cx={x} cy="120" r="48" fill="url(#led)" />}
            </g>
          ))}
        </g>
        <path
          d="M56 45l6 22 22 6-22 6-6 22-6-22-22-6 22-6Zm368 182 6 22 22 6-22 6-6 22-6-22-22-6 22-6Z"
          fill="#ffe168"
        />
        <path
          d="m412 75 20-16m-17 33 32-3M39 241l-21-8m23 26-26 7"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
      <button type="button" aria-pressed={on} onClick={() => toggle(!on)}>
        <span>{on ? "ON" : "OFF"}</span>{" "}
        {on ? "Open the circuit" : "Light up the robot"}
      </button>
      <small aria-live="polite">
        {on
          ? "Closed circuit · Current can flow"
          : "Open circuit · The LEDs are off"}
      </small>
    </div>
  );
}
