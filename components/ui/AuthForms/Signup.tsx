'use client';

import Button from '@/components/ui/Button';
import React from 'react';
import Link from 'next/link';
import { signUp } from '@/utils/auth-helpers/server';
import { handleRequest } from '@/utils/auth-helpers/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface SignUpProps {
  allowEmail: boolean;
  allowPassword: boolean;
  redirectMethod: string;
  redirectPath?: string;
}

export default function SignUp({
  allowEmail,
  allowPassword,
  redirectMethod,
  redirectPath = '/signin/signup'
}: SignUpProps) {
  const router = redirectMethod === 'client' ? useRouter() : null;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true);
    await handleRequest(e, signUp, router);
    setIsSubmitting(false);
  };

  return (
    <div className="my-8">
      {allowPassword ? (
        <form
          noValidate={true}
          className="mb-4"
          onSubmit={(e) => handleSubmit(e)}
        >
          <input type="hidden" name="redirectPath" value={redirectPath} />
          <div className="grid gap-2">
            <div className="grid gap-1">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                placeholder="name@example.com"
                type="email"
                name="email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                required
                className="w-full p-3 rounded-md bg-zinc-800"
              />
              <label htmlFor="password">Password</label>
              <input
                id="password"
                placeholder="Password"
                type="password"
                name="password"
                autoComplete="new-password"
                required
                className="w-full p-3 rounded-md bg-zinc-800"
              />
            </div>
            <Button
              variant="slim"
              type="submit"
              className="mt-1"
              loading={isSubmitting}
            >
              Sign up
            </Button>
          </div>
        </form>
      ) : (
        <p className="mb-4 text-sm text-zinc-300">
          Password sign-up is currently disabled. Use an available sign-in method or contact support.
        </p>
      )}
      <p>Already have an account?</p>
      <p>
        <Link href="/signin/password_signin" className="font-light text-sm">
          Sign in with email and password
        </Link>
      </p>
      {allowEmail && (
        <p>
          <Link href="/signin/email_signin" className="font-light text-sm">
            Sign in via magic link
          </Link>
        </p>
      )}
    </div>
  );
}
