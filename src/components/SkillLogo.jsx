import React from "react";

/**
 * Crisp inline SVG logos for every skill in SKILL_CATEGORIES.
 */
export default function SkillLogo({ name, size = 32 }) {
  switch (name) {
    case "C":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
            fill="#00599C"
          />
          <path
            d="M32 4L56 18V46L32 60V4Z"
            fill="#004482"
            fillOpacity="0.45"
          />
          <path
            d="M41.5 39.2C39.6 42.1 36.2 44 32.3 44C25.9 44 21 39.1 21 32C21 24.9 25.9 20 32.3 20C36.3 20 39.7 22 41.6 25L36.2 28.1C35.2 26.5 33.9 25.7 32.2 25.7C28.9 25.7 26.9 28.3 26.9 32C26.9 35.7 28.9 38.3 32.2 38.3C34 38.3 35.3 37.5 36.3 35.9L41.5 39.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Python":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M31.7 8C20.5 8 21.2 12.8 21.2 12.8L21.2 17.8H32V19.4H16.9C16.9 19.4 9.5 18.6 9.5 30.1C9.5 41.6 15.9 41.2 15.9 41.2H19.8V35.8C19.8 35.8 19.6 29.4 26.1 29.4H37.1C37.1 29.4 43.2 29.5 43.2 23.5V13.8C43.2 13.8 44.1 8 31.7 8ZM25.7 11.4C26.8 11.4 27.7 12.3 27.7 13.4C27.7 14.5 26.8 15.4 25.7 15.4C24.6 15.4 23.7 14.5 23.7 13.4C23.7 12.3 24.6 11.4 25.7 11.4Z"
            fill="#3776AB"
          />
          <path
            d="M32.3 56C43.5 56 42.8 51.2 42.8 51.2L42.8 46.2H32V44.6H47.1C47.1 44.6 54.5 45.4 54.5 33.9C54.5 22.4 48.1 22.8 48.1 22.8H44.2V28.2C44.2 28.2 44.4 34.6 37.9 34.6H26.9C26.9 34.6 20.8 34.5 20.8 40.5V50.2C20.8 50.2 19.9 56 32.3 56ZM38.3 52.6C37.2 52.6 36.3 51.7 36.3 50.6C36.3 49.5 37.2 48.6 38.3 48.6C39.4 48.6 40.3 49.5 40.3 50.6C40.3 51.7 39.4 52.6 38.3 52.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "JavaScript":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect x="6" y="6" width="52" height="52" rx="8" fill="#F7DF1E" />
          <path
            d="M27.5 43.2C27.5 46.7 25.5 48.7 22.3 48.7C20 48.7 18.4 47.7 17.5 46.1L20.9 44C21.4 44.9 21.9 45.4 22.9 45.4C23.8 45.4 24.4 44.9 24.4 43.1V31.5H27.5V43.2ZM35.4 48.7C32.2 48.7 30.1 47.2 29.1 45.1L32.4 43.1C33.1 44.3 34 45.1 35.6 45.1C36.9 45.1 37.7 44.5 37.7 43.6C37.7 42.6 36.9 42.2 35.3 41.5L34.4 41.1C31.7 40 29.9 38.5 29.9 35.5C29.9 32.7 32 30.6 35.3 30.6C37.7 30.6 39.4 31.4 40.7 33.5L37.5 35.5C36.9 34.4 36.2 34 35.3 34C34.2 34 33.6 34.6 33.6 35.4C33.6 36.4 34.3 36.8 36 37.5L36.9 37.9C40.1 39.3 41.8 40.7 41.8 43.7C41.8 46.9 39.3 48.7 35.4 48.7Z"
            fill="#111827"
          />
        </svg>
      );

    case "HTML":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M11 8H53L49.2 50.8L32 56L14.8 50.8L11 8Z" fill="#E34F26" />
          <path d="M32 11.5V52.3L45.9 48.4L49.1 11.5H32Z" fill="#EF652A" />
          <path
            d="M32 27.2H22.4L21.9 21.8H32V16.6H16.2L17.6 32.4H32V27.2ZM32 41.1L25.9 39.4L25.5 34.9H20.3L21 43.5L32 46.6V41.1Z"
            fill="#EBEBEB"
          />
          <path
            d="M32 27.2V32.4H39.1L38.4 39.4L32 41.1V46.6L43.1 43.5L44.5 27.2H32ZM32 16.6V21.8H44.9L45.4 16.6H32Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "CSS":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M11 8H53L49.2 50.8L32 56L14.8 50.8L11 8Z" fill="#1572B6" />
          <path d="M32 11.5V52.3L45.9 48.4L49.1 11.5H32Z" fill="#33A9DC" />
          <path
            d="M32 27.2H21.8L22.3 32.4H32V27.2ZM32 16.6H16.2L16.7 21.8H32V16.6ZM32 41.1L25.9 39.4L25.5 34.9H20.3L21 43.5L32 46.6V41.1Z"
            fill="#EBEBEB"
          />
          <path
            d="M32 27.2V32.4H39.1L38.4 39.4L32 41.1V46.6L43.1 43.5L45.4 16.6H32V21.8H40L39.5 27.2H32Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Node.js":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 5L55 18.2V44.8L32 58L9 44.8V18.2L32 5Z"
            fill="#339933"
          />
          <path
            d="M32 14L47 22.6V40L32 48.6L17 40V22.6L32 14Z"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            fill="none"
          />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "Express.js":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect
            x="6"
            y="12"
            width="52"
            height="40"
            rx="10"
            fill="#18181B"
            stroke="#E4E4E7"
            strokeWidth="2.5"
          />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="-1"
          >
            ex
          </text>
        </svg>
      );

    case "Machine Learning":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <circle cx="16" cy="20" r="5" fill="#A855F7" />
          <circle cx="16" cy="44" r="5" fill="#38BDF8" />
          <circle cx="32" cy="14" r="5" fill="#38BDF8" />
          <circle cx="32" cy="32" r="6" fill="#C084FC" />
          <circle cx="32" cy="50" r="5" fill="#A855F7" />
          <circle cx="48" cy="24" r="5" fill="#38BDF8" />
          <circle cx="48" cy="40" r="5" fill="#A855F7" />
          <g stroke="#E9D5FF" strokeWidth="2" strokeOpacity="0.75">
            <line x1="20" y1="20" x2="28" y2="15" />
            <line x1="20" y1="22" x2="27" y2="30" />
            <line x1="20" y1="42" x2="27" y2="34" />
            <line x1="20" y1="44" x2="28" y2="49" />
            <line x1="36" y1="16" x2="44" y2="22" />
            <line x1="37" y1="30" x2="44" y2="25" />
            <line x1="37" y1="34" x2="44" y2="39" />
            <line x1="36" y1="48" x2="44" y2="42" />
          </g>
        </svg>
      );

    case "Generative AI":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="genAiGrad" x1="8" y1="8" x2="56" y2="56">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M28 8L32.5 22.5L47 27L32.5 31.5L28 46L23.5 31.5L9 27L23.5 22.5L28 8Z"
            fill="url(#genAiGrad)"
          />
          <path
            d="M47 36L49.2 42.8L56 45L49.2 47.2L47 54L44.8 47.2L38 45L44.8 42.8L47 36Z"
            fill="#38BDF8"
          />
          <circle cx="48" cy="15" r="3" fill="#EC4899" />
        </svg>
      );

    case "Gemini API":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="geminiGrad" x1="10" y1="10" x2="54" y2="54">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M32 6C32 20.4 43.6 32 58 32C43.6 32 32 43.6 32 58C32 43.6 20.4 32 6 32C20.4 32 32 20.4 32 6Z"
            fill="url(#geminiGrad)"
          />
        </svg>
      );

    case "Prompt Engineering":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect
            x="6"
            y="10"
            width="52"
            height="44"
            rx="10"
            fill="#1E1B4B"
            stroke="#8B5CF6"
            strokeWidth="2.5"
          />
          <path
            d="M17 25L26 32L17 39"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="30"
            y1="39"
            x2="45"
            y2="39"
            stroke="#F472B6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="48" cy="21" r="3" fill="#FBBF24" />
        </svg>
      );

    case "Git":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect
            x="32"
            y="5"
            width="38"
            height="38"
            rx="6"
            transform="rotate(45 32 5)"
            fill="#F05032"
          />
          <line
            x1="25"
            y1="17"
            x2="41"
            y2="33"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <line
            x1="32"
            y1="24"
            x2="32"
            y2="42"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <circle cx="32" cy="24" r="4" fill="#FFFFFF" />
          <circle cx="41" cy="33" r="4" fill="#FFFFFF" />
          <circle cx="32" cy="42" r="4" fill="#FFFFFF" />
        </svg>
      );

    case "GitHub":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M32 7C18.2 7 7 18.2 7 32C7 43.1 14.2 52.4 24.1 55.7C25.3 55.9 25.8 55.2 25.8 54.5C25.8 53.9 25.8 52 25.8 49.9C19.5 51.1 17.9 48.3 17.4 46.9C17.1 46.2 15.9 44 14.9 43.4C14 42.9 12.8 41.8 14.9 41.7C16.8 41.7 18.2 43.5 18.7 44.3C20.9 48 24.5 47 25.9 46.3C26.1 44.7 26.8 43.6 27.5 43C22 42.4 16.2 40.2 16.2 30.7C16.2 28 17.2 25.8 18.7 24C18.5 23.4 17.6 20.8 19 17.4C19 17.4 21.1 16.7 25.8 19.9C27.8 19.4 29.9 19.1 32 19.1C34.1 19.1 36.2 19.4 38.2 19.9C42.9 16.7 45 17.4 45 17.4C46.4 20.8 45.5 23.4 45.3 24C46.9 25.8 47.8 28 47.8 30.7C47.8 40.3 42 42.4 36.5 43C37.4 43.8 38.2 45.3 38.2 47.7C38.2 51.1 38.2 53.8 38.2 54.5C38.2 55.2 38.7 55.9 39.9 55.7C49.8 52.4 57 43 57 32C57 18.2 45.8 7 32 7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "VS Code":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M44.5 7L24.5 25.2L13.5 16.8L8.5 19.4V44.6L13.5 47.2L24.5 38.8L44.5 57L55.5 51.6V12.4L44.5 7ZM44.5 20.4V43.6L30.2 32L44.5 20.4Z"
            fill="#007ACC"
          />
          <path
            d="M44.5 7L55.5 12.4V51.6L44.5 57V7Z"
            fill="#1F9CF0"
            fillOpacity="0.65"
          />
        </svg>
      );

    case "Canva":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="canvaGrad" x1="8" y1="8" x2="56" y2="56">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="26" fill="url(#canvaGrad)" />
          <path
            d="M41.2 38.2C39.2 41.3 35.8 43 32.1 43C26.2 43 22 38.4 22 32.1C22 25.4 26.8 20.5 33.1 20.5C36.8 20.5 39.6 22.1 41.1 24.6L36.5 27.6C35.7 26.1 34.4 25.4 32.8 25.4C29.5 25.4 27.4 28.1 27.4 32C27.4 35.7 29.5 38.2 32.7 38.2C34.5 38.2 35.9 37.3 36.9 35.6L41.2 38.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    default:
      return (
        <span className="text-sm font-bold text-white">{name.slice(0, 2)}</span>
      );
  }
}
