import { RESET_PASSWORD_FORM } from '@/constants/auth/auth';
import Image from 'next/image';
import HeadingAuth from '@/components/auth/HeadingAuth';
import { Suspense } from 'react';
import SetPasswordForm from '@/components/auth/SetPasswordForm';
export default function SetPasswordPage() {
  return (
    <div className="min-h-screen w-full h-full md:flex md:items-center">
      <div className="bg-[#FFD7BC] h-1/2 md:min-h-screen md:w-1/2 flex items-center justify-center">
        <Image
          className="md:w-[640px]"
          alt={`reset image`}
          width={320}
          height={320}
          src="/auth/reset.svg"
          priority={true}
        />
      </div>
      <div className="h-1/2  md:w-1/2 flex justify-center items-center md:h-screen">
        <div className="flex flex-col items-center">
          <HeadingAuth text={RESET_PASSWORD_FORM.RESET_TITLE} />
          <Suspense>
            <SetPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
