import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY_LIVE ?? process.env.STRIPE_SECRET_KEY ?? 'sk_test_build_placeholder_key';

export function assertStripeTestMode() {
  if (process.env.STRIPE_EXPECT_TEST_MODE === 'true' && !stripeSecretKey.startsWith('sk_test_')) {
    throw new Error('Stripe sandbox mode is required. Configure STRIPE_SECRET_KEY with a test-mode key.');
  }
}

export const stripe = new Stripe(
  stripeSecretKey,
  {
    // https://github.com/stripe/stripe-node#configuration
    // https://stripe.com/docs/api/versioning
    // @ts-ignore
    apiVersion: null,
    // Register this as an official Stripe plugin.
    // https://stripe.com/docs/building-plugins#setappinfo
    appInfo: {
      name: 'Next.js Subscription Starter',
      version: '0.0.0',
      url: 'https://github.com/vercel/nextjs-subscription-payments'
    }
  }
);
