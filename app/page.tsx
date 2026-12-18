import Pricing from '@/components/ui/Pricing/Pricing';
import { createClient } from '@/utils/supabase/server';
import {
  getProducts,
  getSubscription,
  getUser
} from '@/utils/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function PricingPage() {
  let user = null;
  let products: any[] | null = [];
  let subscription = null;

  try {
    const supabase = await createClient();
    [user, products, subscription] = await Promise.all([
      getUser(supabase),
      getProducts(supabase),
      getSubscription(supabase)
    ]);
  } catch (err) {
    console.error('PricingPage SSR data load fallback:', err);
  }

  return (
    <Pricing
      user={user}
      products={products ?? []}
      subscription={subscription}
    />
  );
}
