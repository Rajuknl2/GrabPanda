import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch, FiZap, FiShield, FiAward } from "react-icons/fi";

interface FoodCategory {
    id: string;
    name: string;
    description: string;
    group: "local" | "fast-food" | "drinks" | "sweets";
    count: string;
    icon: React.ReactNode;
}

const PRIMARY = "#FF5200"; // Main brand accent color
const TEXT_MUTED = "#6B7280";
const LIGHT_BG = "#F4F6F4";

const categories: FoodCategory[] = [
    {
        id: "myanmar",
        name: "Myanmar Food",
        description: "Traditional local favourites",
        group: "local",
        count: "24+ spots",
        icon: ( <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><g fill="none"><path fill="#E39D89" d="m27.9 2.005l-16.64 1.69c-.48.05-.84.48-.8.96c.04.49.46.85.94.82l16.7-.86a.9.9 0 0 0 .85-.96l-.07-.83a.894.894 0 0 0-.98-.82"/><path fill="#FCD53F" d="M12.49 3.334a.5.5 0 0 1 .5.5v14.53a.5.5 0 0 1-1 0V3.835a.5.5 0 0 1 .5-.5"/><path fill="#E39D89" d="m28.09 7.384l-16.71-.37c-.49-.02-.9.36-.92.85c-.02.48.35.9.83.93l16.68 1.2c.5.04.94-.35.96-.85l.04-.83c.02-.5-.38-.92-.88-.93"/><path fill="#FCD53F" d="M14.97 7.125a.5.5 0 0 0-1 0v11.47a.5.5 0 1 0 1 0zm2.03 0a.5.5 0 0 0-1 0v6.35a.5.5 0 1 0 1 0 z"/><path fill="#CA0B4A" d="M21.16 25.3H8.71l-.99 3.55c-.16.58.27 1.15.88 1.15h12.68c.6 0 1.04-.57.88-1.15z"/><path fill="#F8312F" d="M17.72 27.215h-5.58c-5.05 0-9.14-4.1-9.14-9.15v-1.66c0-.38.31-.69.69-.69h22.5c.38 0 .69.31.69.69v1.66c-.01 5.05-4.1 9.15-9.16 9.15"/></g></svg> ),
    },
    {
        id: "asian",
        name: "Asian",
        description: "Flavours from across Asia",
        group: "local",
        count: "18+ spots",
        icon:( <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 64 64"><path id="SVGYmoX71wX" fill="#3e4347" d="M62 55.6c0 .8-.6 1.4-1.4 1.4H3.4c-.8 0-1.4-.6-1.4-1.4V8.4C2 7.6 2.6 7 3.4 7h57.2c.8 0 1.4.6 1.4 1.4z"/><use href="#SVGYmoX71wX"/><path fill="#ff5760" d="M36.1 36.8c0-1.5-1.2-2.7-2.8-2.7H8.9c-1.5 0-2.8 1.2-2.8 2.7v13.3c0 1.5 1.2 2.7 2.8 2.7h24.5c1.5 0 2.8-1.2 2.8-2.7-.1 0-.1-13.3-.1-13.3M23.7 13.9c0-1.5-1.2-2.7-2.8-2.7h-12c-1.5 0-2.8 1.2-2.8 2.7v13.3c0 1.5 1.2 2.7 2.8 2.7H21c1.5 0 2.8-1.2 2.8-2.7c-.1 0-.1-13.3-.1-13.3m6.9-2.8c-1.5 0-2.8 1.2-2.8 2.7v13.3c0 1.5 1.2 2.7 2.8 2.7h24.5c1.5 0 2.8-1.2 2.8-2.7V13.9c0-1.5-1.2-2.7-2.8-2.7H30.6z"/><path fill="#fff" d="M33.5 41.4c0-1.1-.9-2.1-2.1-2.1c1.1 0 2.1-.9 2.1-2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1s-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0-1.1-.9-2.1-2.1-2.1c-1.1 0-2.1.9-2.1 2.1c0 1.1.9 2.1 2.1 2.1c-1.1 0-2.1.9-2.1 2.1c0 1.1.9 2.1 2.1 2.1c0 1.1-.9 2.1-2.1 2.1s-2.1-.9-2.1-2.1c0 1.1.9 2.1 2.1 2.1c1.1 0 2.1-.9 2.1-2.1c0 1.1.9 2.1 2.1 2.1c1.1 0 2.1-.9 2.1-2.1c0-1.1-.9-2.1-2.1-2.1c1.1 0 2.1-.9 2.1-2.1c0-1.1-.9-2.1-2.1-2.1c.9-.1 1.8-1.1 1.8-2.2"/><circle cx="21.1" cy="43.5" r="2.1" fill="#ff5760"/><circle cx="14.9" cy="20.5" r="8" fill="#3e4347"/><circle cx="14.9" cy="20.5" r="6.4" fill="#c94747"/><path fill="#dae3ea" d="M57.1 19.8c0-.4-.6-.6-.7-.9c.1-.4.5-.5.6-.8c.2-.4-.4-.7-.6-1c-.3-.4.3-.9 0-1.3c-.2-.4-.8-.2-1.1-.5s-.1-.9-.5-1.1s-.8.2-1.2.1s-.6-.9-1.1-.7c-.3.2-.5.7-1 .7c-.3 0-.9-.4-1.1 0c-.2.3-.1.9-.5 1c-.4.2-1.1.1-.9.7c.1.4.3.8-.1 1.1c-.3.3-.7.6-.3 1c.2.2.7.5.5.8c-.3.3-.9.6-.5 1.1c.2.2.7.5.5.9c-.2.3-.8.6-.6 1c.1.2.7.5.6.9s-.9.6-.6 1.1c.2.3.7.5.7 1c0 .3-.4.9 0 1.1c.3.2.9.1 1.1.5s.1 1.1.7.9c.4-.1.8-.3 1.1.1c.3.3.6.7 1 .3c.3-.3.5-.6 1-.5s.9.2 1-.4c.1-.5.3-.7.8-.8s.6-.3.5-.8c-.2-.5-.1-.7.3-1.1c.5-.5.3-.7-.2-1.1c-.7-.7.9-1 .3-1.7c-.2-.2-.6-.4-.5-.7c.2-.4.8-.5.8-.9"/><path fill="#839391" d="M50.3 16.7c.2-.4 0-1 .4-1.2c.3-.2.9.2 1.1.1c.4-.2.6-.7 1.1-.7c.4 0 .7.7 1 .7c.4 0 .8-.3 1.2 0c.4.2.2.9.4 1.2c-.3-.3-.3-.7-.6-1c-.2-.1-.8.3-1.1.2c-.4-.1-.6-.7-.9-.7c-.1 0-.6.6-.8.7c-.4.1-.8-.2-1.2-.2c-.3.1-.3.7-.6.9m0 4c.2-.4 0-1 .4-1.2c.3-.2.9.2 1.1.1c.4-.2.6-.8 1.1-.7c.4 0 .7.7 1 .7c.4 0 .8-.3 1.2 0c.4.2.2.9.4 1.2c-.3-.3-.3-.7-.6-1c-.2-.1-.8.3-1.1.2c-.4-.1-.6-.7-.9-.7c-.1 0-.6.6-.8.7c-.4.1-.8-.2-1.2-.2c-.3.1-.3.7-.6.9m0-2c.2-.4 0-1 .4-1.2c.3-.2.9.2 1.1.1c.4-.2.6-.7 1.1-.7c.4 0 .7.7 1 .7c.4 0 .8-.3 1.2 0c.4.2.2.9.4 1.2c-.3-.3-.3-.7-.6-1c-.2-.1-.8.3-1.1.2c-.4-.1-.6-.7-.9-.7c-.1 0-.6.6-.8.7c-.4.1-.8-.2-1.2-.2c-.3.1-.3.7-.6.9"/><path fill="#fc97b2" d="M55.3 24.4s0 .1 0 0m0 .1q0 .15 0 0m-3.7.2c-.9-1.1-.3-3.1 1.3-2.9c1.3.2 1.7 2.4.3 2.2c-.6-.1-1-.9-.3-1.2c.6-.3.7.4.7.8c.8-.6-.4-1.6-1.1-1c-.7.5-.4 1.5.3 1.9c1.9 1 3-2.5.8-3c-2-.5-3.2 2.1-2.1 3.6s3.5 1.1 4.1-.7c-.6.3-.9 1-1.7 1.1c-1.1.1-1.8-.2-2.3-.8"/><g fill="#83bf4f"><path d="M45.4 18c-4.2-1.3-8.7-1.3-13 0c-1.7.6-3-2.4-.9-3.1c4.8-1.5 10-1.5 14.8 0c2.1.7.8 3.7-.9 3.1"/><path d="M45.4 22.6c-4.2-1.3-8.7-1.3-13 0c-1.7.6-3-2.4-.9-3.1c4.8-1.5 10-1.5 14.8 0c2.1.7.8 3.7-.9 3.1"/><path d="M45.4 27.2c-4.2-1.3-8.7-1.3-13 0c-1.7.6-3-2.4-.9-3.1c4.8-1.5 10-1.5 14.8 0c2.1.7.8 3.7-.9 3.1"/></g><path fill="#ff5760" d="M43 34.1c-1.5 0-2.8 1.2-2.8 2.7v13.3c0 1.5 1.2 2.7 2.8 2.7h12.1c1.5 0 2.8-1.2 2.8-2.7V36.8c0-1.5-1.2-2.7-2.8-2.7z"/><path fill="#fbbf67" d="M54.8 37.1c0-1.1-1.3-1.8-1.9-1.9c-.5-.1-1.6.1-1.9.3c-.3-.2-1.4-.5-1.9-.5s-1.8.3-2.1.5c-.3-.2-1.3-.3-1.8-.3c-.7.1-1.9.9-1.9 1.9c-1.1 0-1.9.9-1.9 1.9s.9 1.9 1.9 1.9c0 1.1 1.3 1.8 1.9 1.9c.4.1 1.5-.1 1.8-.3c.3.2 1.5.3 2.1.3c.5 0 1.7-.2 1.9-.3c.3.2 1.4.3 1.9.3c.7-.1 1.9-.9 1.9-1.9c1.1 0 1.9-.9 1.9-1.9s-.8-1.9-1.9-1.9"/><path fill="#89664c" d="M51.6 36.5h1v5h-1zm-6 0h1v5h-1zm3 0h1v5h-1z"/><path fill="#fbbf67" d="M54.8 46.1c0-1.1-1.3-1.8-1.9-1.9c-.5-.1-1.6.1-1.9.3c-.3-.2-1.4-.5-1.9-.5s-1.8.3-2.1.5c-.3-.2-1.3-.3-1.8-.3c-.7.1-1.9.9-1.9 1.9c-1.1 0-1.9.9-1.9 1.9s.9 1.9 1.9 1.9c0 1.1 1.3 1.8 1.9 1.9c.4.1 1.5-.1 1.8-.3c.3.2 1.5.3 2.1.3c.5 0 1.7-.2 1.9-.3c.3.2 1.4.3 1.9.3c.7-.1 1.9-.9 1.9-1.9c1.1 0 1.9-.9 1.9-1.9s-.8-1.9-1.9-1.9"/><path fill="#89664c" d="M51.6 45.5h1v5h-1zm-6 0h1v5h-1zm3 0h1v5h-1z"/></svg> ),
    },
    {
        id: "fast-food",
        name: "Fast Food",
        description: "Quick bites, big flavour",
        group: "fast-food",
        count: "30+ spots",
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 128 128"><path fill="#fcb745" d="M13.91 89.87s-.96 6.28 1.27 11.82c1.86 4.64 6.68 10.75 15.9 15.41s19.81 6.3 35.44 6.62c15.63.33 31.69-3.32 39.4-10.09c7.72-6.78 10.42-12.48 10.2-18.67s-3.51-8.54-3.51-8.54z"/><path fill="#e78b20" d="m18.38 83.56l-4.56 4.56s-1.24 6.1 5.64 12.7c5.21 4.99 14.43 13.66 45.05 13.89c28.66.22 37.67-6.08 43.2-10.53c5.54-4.45 7.62-12.18 7.07-14.35c-.54-2.17-2.24-3.42-2.24-3.42z"/><path fill="#ffd290" d="M20.33 90.07s-1.29 2.19-.87 3.58c.33 1.09.98 5.54 13.89 11.18c6.83 2.99 18.45 5.43 33.54 4.99c17.9-.52 32.24-4.12 39.18-10.64c7.11-6.67 5.75-10.64 5.75-10.64z"/><path fill="#6d544d" d="M16.64 74.87s-4.28 4.36-4.99 6.3c-.67 1.83-.58 4.49.6 6.64c1.59 2.88 3.57 3.18 6.02 4.65c2.65 1.58 6.84 6.51 17.15 8.68s23.88 3.15 31.15 3.15s16.93-.11 25.94-3.15s19.32-9.01 21.71-14.33s.11-8.47.11-8.47l-5.21-3.47z"/><path fill="#9b7169" d="M14.14 69.34s-3.32-.15-4.12 4.88c-.58 3.66 2.06 5.97 2.06 5.97s-1.4 2.01.22 4.56c1.52 2.39 3.15 2.93 6.51 3.47c2.42.39 3.69-.33 6.84 1.41c3.95 2.18 5.64 6.08 11.07 7.27s11.51.11 11.72-.76s-7.6-4.12-21.71-12.05c-4.76-2.67-9.12-6.3-10.31-8.14s-2.28-6.61-2.28-6.61m68.28 26.48c0 1.41 4.67.76 6.84-.43s5.64-4.23 8.79-5.54c3.15-1.3 4.34-.11 8.9-2.28s7.06-7.27 7.06-7.27s2.22-2.74 2.4-4.66c.28-2.93-.01-4.35-2.07-5s-6.55 6.1-7.2 6.86S96.87 85.29 93.07 88s-10.65 7.06-10.65 7.82"/><path fill="#ffe869" d="M18.38 65.65s-5.43.65-6.19 2.93s1.63 5.64 7.92 9.88c5.16 3.47 22.84 11.82 29.85 16.17c8.03 4.99 14.83 11.96 15.96 12.05c1.41.11 11.2-10.29 24.75-19.43c12.88-8.7 21.71-10.85 24.86-17.26c1.69-3.44-2.39-5.43-2.39-5.43L60.82 44.7z"/><path fill="#ffbe01" d="M66.57 100.82c1.62-.18 10.09-8.36 20.08-14.65s24.75-13.03 26.92-16.82s-3.04-6.3-3.04-6.3l-60.79-10.2l-35.6 14s-1.95.65-.65 2.28s3.36 4.34 7.92 7.16c5.54 3.43 19.76 9.12 28.76 14c9.02 4.88 14.45 10.74 16.4 10.53"/><path fill="#f4482b" d="m19.04 68.47l1.89 5.06s13.6 13.71 40.65 14.25c26.92.54 42.01-12.27 42.01-12.27l3.44-8.64z"/><path fill="#a6b732" d="m54.5 76.83l-2.13 3.41s4.55 2.73 5.86 3.2c1.88.67 3.73.43 6.5-.43C67.5 82.16 79 77.58 79 77.58s9.51.14 15.48.25c5.29.1 10.59-1.8 13.36-5s7.07-10.06 7.07-10.06s2.24-.53 3.73-2.24s1.6-3.2 1.6-3.2s-.43-2.88-2.02-3.62c-1.6-.75-72.86-5.11-72.86-5.11l-28.55 2.13L12 60.64l15.87 13.53l22.37 1.28z"/><path fill="#c2dd1f" d="M13.49 51.91c-1.61-.73-3.3-.64-4.05 1.49s-.52 3.07-.52 3.07s-2.19.46-2.46 3.21c-.32 3.3 3.3 4.47 3.3 4.47s.17 1.28 1.6 2.56c1.63 1.46 3.26 1.31 3.26 1.31s4.3 4.23 7.18 5.93s7.03 2.88 11.19 2.77s5.54-2.02 8.63-.96S52.9 81.13 56.2 81.2c5.22.11 16.51-7.99 19.07-7.88s14.17 1.92 20.35 1.92s8.42-1.81 9.8-3.62s3.73-6.39 2.98-6.5s-5.65 3.94-9.16 3.62c-3.52-.32-6.6-2.34-10.97-2.34s-25.67 2.77-27.06 3.41s-7.35 5.22-8.52 5.01s-5.22-3.62-6.6-4.37s-15.91-1.23-18-.85c-1.5.27-3.62.64-3.62.64s.21-3.3-1.6-5.22s-7.78-5.22-7.78-5.22s.74-6.83-1.6-7.89m94.48 5.75s6.5 0 8.31-.11s3.94-.21 3.94-.21s-.62-2.95-1.56-4.52c-1.92-3.22-6.54-4.11-6.54-4.11z"/><path fill="#de8010" d="m12 47.97l-.71 3.14s9.83 17.41 54.01 18.07c25.86.39 40.72-7.46 47.28-13.88c3.93-3.85 4.06-7.59 4.06-7.59z"/><radialGradient id="SVGGLZxLurD" cx="63.467" cy="15.525" r="44.042" gradientTransform="matrix(.0112 .9999 -1.7423 .0196 89.803 -48.242)" gradientUnits="userSpaceOnUse"><stop offset=".517" stop-color="#df8016"/><stop offset=".643" stop-color="#e58c21"/><stop offset="1" stop-color="#f5ac3c"/></radialGradient><path fill="url(#SVGGLZxLurD)" d="M9.76 39.31c-.56 8.7 1.56 11.82 1.56 11.82s14.62 13.24 51.96 13.85c38.27.62 50.71-12.07 52.89-15.77c1.39-2.35 2.5-6.96 1.62-13.68c-1.46-11.1-14.24-32.16-54.69-32S10.58 26.68 9.76 39.31"/><path fill="#fdeac8" d="M48.19 14.36c.31 1.7-7.36 7.36-8.47 1.93c-1.04-5.11 8.18-3.5 8.47-1.93m2.74 10.65c.4 1.05 8.26 2.56 7.42-1.87c-.88-4.61-8.24-.29-7.42 1.87m6.89-12.16c.2 1.51 9.36 3.27 9.17-.99c-.23-5.26-9.4-.76-9.17.99M42.71 28.51c.05.34-2.2 2.11-4.5 2.8c-2.02.61-4.09.35-4.32-2.16c-.22-2.42 1.5-3.3 3.56-3.09c2.37.23 5.16 1.8 5.26 2.45m19.03 7.07c-.38-1.59-8.99-3.8-8.41 1.23c.59 5.01 8.82.46 8.41-1.23m8.06-11.45c-.42-.49-2.39-.4-4.79.23c-1.73.46-3.01 2.41-1.81 4.26c1.4 2.16 3.75 1.25 5.25-.58c1.22-1.48 1.82-3.36 1.35-3.91m9.22-11.69c-.27-.29-2.24-.49-3.85.29c-1.62.78-3.02 2.64-1.52 4.38c1.52 1.75 3.78.74 4.85-1.11c.85-1.49.93-3.12.52-3.56m6.18 15.22c-.26-1.63-7.5-4.53-7.45-.09c.05 4.55 7.68 1.56 7.45.09m10.01-8.04c-.24-1.25-9.45-2.26-7.88 2.39c1.63 4.85 8.17-.87 7.88-2.39M82.53 35.98c.06-1.4-6.95-4.61-7.47-.41s7.39 2.23 7.47.41"/></svg>)
    },
    {
        id: "pizza",
        name: "Pizza",
        description: "Cheesy slices to share",
        group: "fast-food",
        count: "15+ spots",
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="32" viewBox="0 0 512 512"><path fill="#a9652e" fill-rule="evenodd" d="M250.4 3c20.8 0 53.6.7 72.9 5.5c13.4 3.3 41.8 22.1 54.1 27.4c17.3 7.6 42.8 18.6 56.6 29c14.1 10.5 23.2 30.1 32.8 43.2c11.2 15.2 25.8 32.7 32.4 49.9c5.9 15.5 5.7 35.6 6.6 53.6c.7 14.4 3.2 26.1 3.2 43.4c0 16.4 1.4 33-1.6 48.6c-2.4 12.7-20.5 42.7-24.8 54.7c-8.2 22.5-15.9 48.3-28.7 65.8c-11.6 15.9-40.2 31.2-55.6 42.3c-14.2 10.2-25.5 25.4-40.1 31.6c-9.4 4-37.9 4.4-48.5 5.9c-21.1 2.8-43.3 5.3-70.1 5.3c-15.7 0-61.8-15.5-76.3-18.2c-26.3-5-46.8-13.3-66-25c-15.3-9.4-32.3-38-43.6-51.2c-12.8-14.9-30.1-38.4-37.6-54.8c-14-30.6-9.5-42.8-12.8-95.1c-1.1-17-.7-37.7 1.5-56.9c1.4-12.1 3.5-23.7 6.5-33.3c8.4-27.3 15.1-48.8 32.8-71C58.2 85.8 85 65.8 104.8 52.9c16.3-10.7 29.5-27.2 46.4-34.9c31.5-14.4 62-15 99.2-15"/></svg>)
    },
    {
        id: "seafood",
        name: "Seafood",
        description: "Fresh from the ocean",
        group: "local",
        count: "12+ spots",
        icon:(<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><g fill="none"><path fill="#fff" d="M20.13 16.33v.45c0 2.105-1.712 3.348-3.826 3.348H7.696c-2.114 0-3.826-1.243-3.826-3.348v-.44a11.465 11.465 0 0 1 16.26-.01"/><path fill="#ff808c" d="M12 11.52a12.86 12.86 0 0 1 9.35 4.01a.956.956 0 0 0 1.65-.657a11 11 0 1 0-22 0a.956.956 0 0 0 1.65.656A12.86 12.86 0 0 1 12 11.52"/><path fill="#ffbfc5" d="M1.387 15.632a11 11 0 0 1 21.226 0a.96.96 0 0 0 .387-.76a11 11 0 1 0-22 0a.96.96 0 0 0 .387.76"/><path stroke="#191919" stroke-linecap="round" stroke-linejoin="round" d="M12 11.52a12.86 12.86 0 0 1 9.35 4.01a.956.956 0 0 0 1.65-.657a11 11 0 1 0-22 0a.956.956 0 0 0 1.65.656A12.86 12.86 0 0 1 12 11.52m-7.356 2.3l4.513-9.584m2.303 7.292l3.43-7.278m1.885 8.182l2.67-5.67m.685 9.568v.45c0 2.104-1.712 3.348-3.826 3.348H7.696c-2.114 0-3.826-1.243-3.826-3.348v-.44"/></g></svg>),
    },
    {
        id: "vegetarian",
        name: "Vegetarian",
        description: "Fresh, colourful and green",
        group: "local",
        count: "16+ spots",
        icon:(<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 128 128"><path fill="#729A24" d="M83.3 63.5c4.2-2.1 7.6.3 9.9 4.8c5 10.2 23.2 5.9 22.3-7.4c12.3-3.6 14.2-21.7.2-25.6C127.2 8.9 93.4-6 81.1 14.1c-15.4-9-28.9 9-17.1 23c3.1 3.7 10.3 6.6 9.9 12.2c-.4 7.2 5.2 16.3 9.4 14.2"/></svg>),
    },
    {
        id: "desserts",
        name: "Desserts",
        description: "A little something sweet",
        group: "sweets",
        count: "20+ spots",
        icon: ( <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 128 128"><path fill="#FFCCC1" d="M97.9 105.05c.39-.59 11.26 2.12 11.26 2.12s5.84-.94 7.81-3.5s1.55-6.96.96-8.73s-2.33-3.06-2.33-3.06s.79-13.76.2-26.35c-.59-12.58-1.38-18.29-1.38-18.29s3.79-2.9 3.39-8.51s-5.15-7.12-7.69-7.13c-3.57-.01-6.17 2.4-6.17 2.4s.48-7.5-6.25-9.53c-4.25-1.28-6.57 2.56-6.57 2.56s.84-7.6-5.37-9.69c-4.92-1.65-7.29 2.8-7.29 2.8l-18.7-5.81s-3.77-3.41-7.17-.6c-2.8 2.32-2.8 5.69-2.8 5.69s-9.29 8.73-18.34 19.94s-18.9 25.77-20.1 29.31c-.71 2.1-.45 4.93-.45 4.93s7.56 10.74 7.72 14.66s35.07 11.75 35.23 13.16c.17 1.42 44.04 3.63 44.04 3.63"/></svg>),
    },
    {
        id: "drinks",
        name: "Drinks",
        description: "Refresh and recharge",
        group: "drinks",
        count: "25+ spots",
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 128 128"><path fill="#fff" d="M43.78 28.97c-1.4 1.92-.2 7.96-1.91 16.82s-6.39 16.23-5.74 26.79c1.31 21.35 22.16 25.28 22.16 25.28v9.06s-13.9 1.61-14 7.55s10.07 8.26 19.34 8.06s18.53-2.82 18.63-8.16c.11-5.85-14.2-7.75-14.2-7.75s-.1-2.22-.1-4.13s.2-4.63.2-4.63s21.08-3.08 21.95-24.98c.4-10.07-3.93-19.74-4.53-28.3s.1-12.49.1-15.01s-2.13 3.58-22.33 3.85c-18.29.25-17.95-6.67-19.57-4.45"/></svg>)
    },
];

export default function Categories() {
    const [search, setSearch] = useState("");
    const [selectedGroup, setSelectedGroup] = useState<string>("all");
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const filteredCategories = useMemo(() => {
        const query = search.trim().toLowerCase();

        return categories.filter((category) => {
            const matchesSearch =
                category.name.toLowerCase().includes(query) ||
                category.description.toLowerCase().includes(query);
            const matchesGroup =
                selectedGroup === "all" || category.group === selectedGroup;
            return matchesSearch && matchesGroup;
        });
    }, [search, selectedGroup]);

    return (
        <main className="min-vh-100 bg-light pb-5">
            {/* HERO SECTION - Matching Home Design */}
            <section
                id="home"
                className="position-relative overflow-hidden py-4 py-lg-5"
                style={{
                    background: "linear-gradient(180deg, #FFF5ED 0%, #FFFFFF 100%)",
                }}
            >
                <div className="container px-3 px-lg-4">
                    <div className="row align-items-center g-4">
                        {/* Hero Text Content */}
                        <div className="col-lg-6">
                            {/* Subtitle Badge */}
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <span
                                    className="fw-bold text-uppercase"
                                    style={{
                                        color: PRIMARY,
                                        fontSize: "0.85rem",
                                        letterSpacing: "0.5px",
                                    }}
                                >
                                    Explore Categories
                                </span>
                                <div style={{ height: 2, width: 32, background: PRIMARY }} />
                            </div>

                            {/* Main Title */}
                            <h1
                                className="fw-black mb-3"
                                style={{
                                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                                    lineHeight: 1.1,
                                    fontWeight: 800,
                                    color: "#111827",
                                }}
                            >
                                What Are You
                                <br />
                                <span style={{ color: PRIMARY }}>Craving Today?</span>
                            </h1>

                            <p
                                className="mb-4"
                                style={{
                                    color: TEXT_MUTED,
                                    fontSize: "1.05rem",
                                    lineHeight: 1.6,
                                    maxWidth: 480,
                                }}
                            >
                                Browse delicious local favorites, comforting meals, and sweet treats from top restaurants near you.
                            </p>

                            {/* Search Bar Form */}
                            <form
                                className="d-flex align-items-center bg-white p-2 mb-4 shadow-sm"
                                style={{
                                    borderRadius: 14,
                                    border: "1px solid #E5E7EB",
                                    maxWidth: 520,
                                }}
                                onSubmit={(e) => {
                                    e.preventDefault();
                                }}
                            >
                                <FiSearch size={20} className="ms-3 text-muted flex-shrink-0" />
                                <input
                                    className="form-control border-0 shadow-none px-3"
                                    type="text"
                                    placeholder="Search food categories..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ fontSize: "0.95rem" }}
                                />
                                {search && (
                                    <button
                                        type="button"
                                        className="btn btn-sm text-secondary me-2 rounded-pill px-3"
                                        onClick={() => setSearch("")}
                                    >
                                        Clear
                                    </button>
                                )}
                            </form>

                            {/* Features Row */}
                            <div className="d-flex flex-wrap gap-4 pt-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: PRIMARY }}
                                    >
                                        <FiZap size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>Fast Discovery</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Find meals instantly</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: PRIMARY }}
                                    >
                                        <FiShield size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>Top Quality</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Verified partner spots</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: PRIMARY }}
                                    >
                                        <FiAward size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>Diverse Cuisines</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Something for everyone</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Illustration / Hero Image */}
                        <div className="col-lg-6 position-relative text-center">
                            <div className="position-relative d-inline-block">
                                <img
                                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
                                    alt="Delicious Food Spread"
                                    className="img-fluid rounded-4 shadow-lg"
                                    style={{ maxHeight: 420, objectFit: "cover", borderRadius: 24 }}
                                />
                                <div
                                    className="position-absolute bottom-0 end-0 bg-white p-3 shadow-sm rounded-3 d-none d-md-block text-start"
                                    style={{ transform: "translate(10%, 10%)", border: "1px solid #F3F4F6" }}
                                >
                                    <div className="fw-bold text-dark" style={{ fontSize: "0.9rem" }}>Wide Variety</div>
                                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>Fresh & Tasty 🍜</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section & Filters */}
            <div className="container px-3 px-lg-4 mt-5">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                    <div>
                        <span className="text-uppercase small fw-bold" style={{ color: PRIMARY, letterSpacing: "1px" }}>
                            BROWSE BY TYPE
                        </span>
                        <h3 className="fw-bold text-dark m-0">Food Categories</h3>
                        <p className="text-muted small mb-0">Select a category to view available restaurants and menus.</p>
                    </div>

                    {/* Filter Pills */}
                    <div className="d-flex flex-wrap gap-2">
                        {[
                            { id: "all", label: "All Categories" },
                            { id: "local", label: "Local & Traditional" },
                            { id: "fast-food", label: "Fast Food" },
                            { id: "drinks", label: "Drinks" },
                            { id: "sweets", label: "Desserts" },
                        ].map((group) => (
                            <button
                                key={group.id}
                                onClick={() => setSelectedGroup(group.id)}
                                className={`btn btn-sm rounded-pill px-3 py-2 fw-medium transition-all ${
                                    selectedGroup === group.id
                                        ? "text-white shadow-sm"
                                        : "bg-white text-dark border shadow-sm"
                                }`}
                                style={{
                                    background: selectedGroup === group.id ? PRIMARY : "#FFFFFF",
                                    borderColor: selectedGroup === group.id ? PRIMARY : "#E5E7EB"
                                }}
                            >
                                {group.label}
                            </button>
                        ))}
                    </div>
                </div>

                {filteredCategories.length > 0 ? (
                    <div className="row g-4">
                        {filteredCategories.map((category) => {
                            const isHovered = hoveredId === category.id;
                            return (
                                <div className="col-6 col-md-4 col-lg-3" key={category.id}>
                                    <Link
                                        to={`/restaurants?category=${encodeURIComponent(category.name)}`}
                                        className="card h-100 border-0 rounded-4 p-4 text-decoration-none shadow-sm transition-all"
                                        onMouseEnter={() => setHoveredId(category.id)}
                                        onMouseLeave={() => setHoveredId(null)}
                                        style={{
                                            background: "#FFFFFF",
                                            transform: isHovered ? "translateY(-4px)" : "translateY(0)",
                                            boxShadow: isHovered
                                                ? "0 12px 28px rgba(49, 92, 67, 0.15)"
                                                : "0 2px 12px rgba(17, 24, 39, 0.04)",
                                            border: isHovered ? `1px solid ${PRIMARY}` : "1px solid #F3F4F6",
                                            transition: "all 0.2s ease"
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <span className="fs-2">{category.icon}</span>
                                            <span
                                                className="rounded-circle p-2 d-inline-flex align-items-center justify-content-center"
                                                style={{
                                                    background: isHovered ? PRIMARY : "#F9FAFB",
                                                    color: isHovered ? "#FFFFFF" : "#374151",
                                                    transition: "all 0.2s ease",
                                                    width: "36px",
                                                    height: "36px"
                                                }}
                                            >
                                                <FiArrowRight size={16} />
                                            </span>
                                        </div>

                                        <div>
                                            <span className="badge bg-light text-success mb-2 px-2 py-1 rounded-pill small fw-medium">
                                                {category.count}
                                            </span>
                                            <h5 className="fw-bold text-dark mb-1">{category.name}</h5>
                                            <p className="text-muted small mb-0">{category.description}</p>
                                        </div>
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-5">
                        <div className="fs-1 mb-2">🔍</div>
                        <h4 className="fw-bold text-dark">No categories found</h4>
                        <p className="text-muted mb-4">Try adjusting your search or filter.</p>
                        <button
                            className="btn rounded-pill px-4 py-2 text-white fw-semibold"
                            type="button"
                            style={{ background: PRIMARY }}
                            onClick={() => {
                                setSearch("");
                                setSelectedGroup("all");
                            }}
                        >
                            Reset filters
                        </button>
                    </div>
                )}

                {/* Bottom Promo Banner */}
                <div
                    className="mt-5 p-4 p-lg-5 rounded-4 text-white shadow-sm position-relative overflow-hidden"
                    style={{ background: `linear-gradient(135deg, #223f2e 0%, ${PRIMARY} 100%)` }}
                >
                    <div className="row align-items-center">
                        <div className="col-lg-8 mb-3 mb-lg-0">
                            <span className="badge bg-success bg-opacity-25 text-success-emphasis mb-2 px-3 py-1 rounded-pill">
                                READY TO ORDER?
                            </span>
                            <h4 className="fw-bold mb-2">Can't find what you're looking for?</h4>
                            <p className="text-white-50 mb-0">Browse all partner restaurants and filter by rating, delivery time, or special offers.</p>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <Link
                                to="/restaurants"
                                className="btn btn-light rounded-pill px-4 py-2 fw-semibold text-success shadow-sm"
                            >
                                View All Restaurants
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}