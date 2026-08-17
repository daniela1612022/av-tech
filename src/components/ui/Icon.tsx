import type { ReactElement, SVGProps } from "react";

export type IconName =
  | "code"
  | "brain"
  | "chat"
  | "workflow"
  | "arrow-right"
  | "menu"
  | "close"
  | "bolt"
  | "shield"
  | "layers"
  | "compass"
  | "quote"
  | "chevron-down"
  | "truck"
  | "heart"
  | "bank"
  | "cart"
  | "factory"
  | "book"
  | "message"
  | "eye";

type ReactSVGPath = ReactElement<SVGProps<SVGPathElement>>;

const paths: Record<IconName, ReactSVGPath> = {
  code: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 15"
    />
  ),
  brain: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.75 3.75a3 3 0 0 0-3 3v.75A2.25 2.25 0 0 0 4.5 9.75v.75a2.25 2.25 0 0 0 0 4.5v.75a2.25 2.25 0 0 0 2.25 2.25v.75a3 3 0 0 0 6 0v-15a3 3 0 0 0-3-3Zm4.5 0a3 3 0 0 1 3 3v.75A2.25 2.25 0 0 1 19.5 9.75v.75a2.25 2.25 0 0 1 0 4.5v.75a2.25 2.25 0 0 1-2.25 2.25v.75a3 3 0 0 1-6 0"
    />
  ),
  chat: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 10.5h7.5m-7.5 3h4.5m3.75-9H6a2.25 2.25 0 0 0-2.25 2.25v9A2.25 2.25 0 0 0 6 18h3l3 3 3-3h3a2.25 2.25 0 0 0 2.25-2.25v-9A2.25 2.25 0 0 0 18 4.5Z"
    />
  ),
  workflow: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 6.75h4.5v4.5h-4.5v-4.5Zm0 9h4.5v3h-4.5v-3ZM15.75 6h4.5v4.5h-4.5V6Zm0 8.25h4.5v4.5h-4.5v-4.5ZM8.25 9h4.5m-4.5 9h4.5m3-13.5v4.5m0 4.5v3"
    />
  ),
  "arrow-right": (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
    />
  ),
  menu: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  ),
  close: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />,
  bolt: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.25 3 4.5 13.5h5.25L9 21l6.75-10.5H10.5L11.25 3Z"
    />
  ),
  shield: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3 4.5 6v6c0 4.5 3.15 7.5 7.5 9 4.35-1.5 7.5-4.5 7.5-9V6L12 3Zm-2.75 8.25 2 2 4-4.5"
    />
  ),
  layers: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m12 3 8.25 4.5L12 12 3.75 7.5 12 3Zm-8.25 8.25L12 15.75l8.25-4.5M3.75 15.75 12 20.25l8.25-4.5"
    />
  ),
  compass: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.75-12.75-4.5 2.25-2.25 4.5 4.5-2.25 2.25-4.5Z"
    />
  ),
  quote: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.75 6.75h-3a2.25 2.25 0 0 0-2.25 2.25v3a2.25 2.25 0 0 0 2.25 2.25H8.1c.2 2.1-.6 3.6-2.6 4.5m10.75-12h-3a2.25 2.25 0 0 0-2.25 2.25v3a2.25 2.25 0 0 0 2.25 2.25h1.6c.2 2.1-.6 3.6-2.6 4.5"
    />
  ),
  "chevron-down": (
    <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
  ),
  truck: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75h9v9h-9v-9Zm9 3h4.5l2.25 3v3h-6.75v-6ZM5.25 18a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0Zm9 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0Z"
    />
  ),
  heart: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 20.25c-.31 0-.61-.117-.84-.33C7.9 16.86 4.5 13.5 4.5 9.9 4.5 7.2 6.54 5 9 5c1.4 0 2.6.66 3 1.8.4-1.14 1.6-1.8 3-1.8 2.46 0 4.5 2.2 4.5 4.9 0 3.6-3.4 6.96-6.66 10.02-.23.213-.53.33-.84.33Z"
    />
  ),
  bank: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 21h16.5M4.5 21V10.5M9 21V10.5M15 21V10.5M19.5 21V10.5M2.25 10.5 12 4.5l9.75 6H2.25Z"
    />
  ),
  cart: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 4.5h2.1l1.386 8.32A2.25 2.25 0 0 0 9.462 14.7h6.3a2.25 2.25 0 0 0 2.226-1.905l1.062-6.795H6.51M9.75 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm8.25 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
    />
  ),
  factory: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 21V9.75l4.5 3V9.75l4.5 3V9.75l4.5 3V5.25L21 8.25V21H3.75Zm3-4.5h.008v.008H6.75V16.5Zm3.75 0h.008v.008H10.5V16.5Zm3.75 0h.008v.008h-.008V16.5Z"
    />
  ),
  book: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 5.25c2.5-.9 5-.9 7.5 0 2.5-.9 5-.9 7.5 0v13.5c-2.5-.9-5-.9-7.5 0-2.5-.9-5-.9-7.5 0V5.25ZM12 5.25v13.5"
    />
  ),
  message: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 11.5a8.38 8.38 0 0 1-4.5 7.5 8.5 8.5 0 0 1-4 1 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5h.5a8.48 8.48 0 0 1 8 8v.5Z"
    />
  ),
  eye: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12S6 5.25 12 5.25 21.75 12 21.75 12 18 18.75 12 18.75 2.25 12 2.25 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  ),
};

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
