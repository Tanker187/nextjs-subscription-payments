import Link from 'next/link';

import Logo from '@/components/icons/Logo';
import GitHub from '@/components/icons/GitHub';

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1920px] px-6 bg-zinc-900">
      <div className="grid grid-cols-1 gap-8 py-12 text-white transition-colors duration-150 border-b lg:grid-cols-12 border-zinc-600 bg-zinc-900">
        <div className="col-span-1 lg:col-span-3">
          <Link
            href="/"
            className="flex items-center flex-initial font-bold"
          >
            <span className="mr-2 border rounded-full border-zinc-700">
              <Logo />
            </span>
            <span>Nodoubtz</span>
          </Link>
        </div>
        <div className="col-span-1 lg:col-span-3">
          <ul className="flex flex-col flex-initial md:flex-1">
            <li className="py-2">
              <Link href="/" className="text-white transition duration-150 ease-in-out hover:text-zinc-200">
                Pricing
              </Link>
            </li>
            <li className="py-2">
              <Link href="/signup" className="text-white transition duration-150 ease-in-out hover:text-zinc-200">
                Create account
              </Link>
            </li>
            <li className="py-2">
              <Link href="/signin" className="text-white transition duration-150 ease-in-out hover:text-zinc-200">
                Sign in
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex items-start col-span-1 text-white lg:col-span-6 lg:justify-end">
          <a
            aria-label="Nodoubtz GitHub repository"
            href="https://github.com/Tanker187/nextjs-subscription-payments"
            target="_blank"
            rel="noreferrer"
          >
            <GitHub />
          </a>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between py-8 md:flex-row bg-zinc-900">
        <span>© {new Date().getFullYear()} Nodoubtz. All rights reserved.</span>
      </div>
    </footer>
  );
}
