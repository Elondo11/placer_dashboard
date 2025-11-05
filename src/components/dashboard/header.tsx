import Link from 'next/link';
import { Building2 } from 'lucide-react';

const Logo = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-primary"
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
      fill="currentColor"
    />
    <path
      d="M12 12C13.1 12 14 11.1 14 10C14 8.9 13.1 8 12 8C10.9 8 10 8.9 10 10C10 11.1 10.9 12 12 12ZM12 14C9.79 14 8 15.79 8 18H16C16 15.79 14.21 14 12 14Z"
      fill="currentColor"
    />
    <path
      d="M9 10C9 11.66 10.34 13 12 13C13.66 13 15 11.66 15 10C15 8.34 13.66 7 12 7C10.34 7 9 8.34 9 10ZM11 10C11 9.45 11.45 9 12 9C12.55 9 13 9.45 13 10C13 10.55 12.55 11 12 11C11.45 11 11 10.55 11 10Z"
      fill="white"
    />
    <path
      d="M12 13C10.34 13 9 11.66 9 10H7C7 12.76 9.24 15 12 15C14.76 15 17 12.76 17 10H15C15 11.66 13.66 13 12 13Z"
      fill="white"
    />
  </svg>
);


export function Header() {
  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center">
             <svg
                width="28"
                height="28"
                viewBox="0 0 38 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mr-2"
              >
                <path
                  d="M19.0002 0.400024C9.84021 0.400024 2.50024 7.74002 2.50024 16.9C2.50024 28.08 19.0002 40.4 19.0002 40.4C19.0002 40.4 35.5002 28.08 35.5002 16.9C35.5002 7.74002 28.1602 0.400024 19.0002 0.400024Z"
                  fill="#7B68EE"
                ></path>
                <path
                  d="M26.25 15.25C26.25 13.25 24.75 11.75 22.75 11.75C20.75 11.75 19.25 13.25 19.25 15.25C19.25 17.25 20.75 18.75 22.75 18.75C24.75 18.75 26.25 17.25 26.25 15.25Z"
                  fill="white"
                ></path>
                <path
                  d="M15.25 15.25C15.25 13.25 13.75 11.75 11.75 11.75C9.75 11.75 8.25 13.25 8.25 15.25C8.25 17.25 9.75 18.75 11.75 18.75C13.75 18.75 15.25 17.25 15.25 15.25Z"
                  fill="white"
                ></path>
                <path
                  d="M21.25 8.375C21.25 7.625 20.625 7 19.875 7H18.125C17.375 7 16.75 7.625 16.75 8.375V9.125C16.75 9.875 17.375 10.5 18.125 10.5H19.875C20.625 10.5 21.25 9.875 21.25 9.125V8.375Z"
                  fill="white"
                ></path>
                <path
                  d="M22.75 21.25C22.75 20.5 22.125 19.875 21.375 19.875H16.625C15.875 19.875 15.25 20.5 15.25 21.25V21.625C15.25 22.125 15.625 22.625 16.125 22.75C17.125 23 18 23.625 18.75 24.375H19.25C20 23.625 20.875 23 21.875 22.75C22.375 22.625 22.75 22.125 22.75 21.625V21.25Z"
                  fill="white"
                ></path>
              </svg>
            <h1 className="text-lg font-bold">Placer.ai Insights Dashboard</h1>
          </Link>
        </div>
      </div>
    </header>
  );
}
