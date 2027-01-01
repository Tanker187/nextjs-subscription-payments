import Logo from '@/components/icons/Logo';
import Card from '@/components/ui/Card';
import SignUp from '@/components/ui/AuthForms/Signup';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import {
  getAuthTypes,
  getRedirectMethod
} from '@/utils/auth-helpers/settings';

export const dynamic = 'force-dynamic';

export default async function SignUpPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/');
  }

  const { allowEmail, allowPassword } = getAuthTypes();

  return (
    <div className="flex justify-center height-screen-helper">
      <div className="flex flex-col justify-between max-w-lg p-3 m-auto w-80">
        <div className="flex justify-center pb-12">
          <Logo width="64px" height="64px" />
        </div>
        <Card title="Create your Nodoubtz account">
          <SignUp
            allowEmail={allowEmail}
            allowPassword={allowPassword}
            redirectPath="/signup"
            redirectMethod={getRedirectMethod()}
          />
        </Card>
      </div>
    </div>
  );
}
