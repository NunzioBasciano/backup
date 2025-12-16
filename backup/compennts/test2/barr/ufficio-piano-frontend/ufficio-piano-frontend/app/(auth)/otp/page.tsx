'use client';
import { OTP_FORM, RECOVER_PASSWORD_FORM } from '@/constants/auth/auth';
import { Button, Input } from 'antd';
import { useState } from 'react';
import Image from 'next/image';
import HeadingAuth from '@/components/auth/HeadingAuth';
import CustomButton from '@/components/logged/CustomButton';
import { signIn, useSession } from 'next-auth/react';
import { useAppContext } from '@/context';
import { useRouter } from 'next/navigation';
import { postResendOtp } from '@/helpers/auth/resendOtp';

export default function OtpPage() {
  const { userMailContext } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [code, setCode] = useState('');
  const { data: session, update } = useSession();
  const router = useRouter();
  // Function to handle input changes in the OTP form
  const handleOtpChange = (value: string) => {
    setErrorMessage('');
    setCode(value);
  };
  // Function to handle form submission for OTP
  const handleOtpSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    const result = await signIn('credentials', {
      redirect: false,
      email: userMailContext,
      code,
      remember_device: true,
    });
    if (!result?.ok && result?.error) {
      setErrorMessage(result.error);
    }
    if (result?.ok) {
      router.push('/');
    }
    setIsLoading(false);
  };

  const resendOtp = async () => {
    setCode('');
    setErrorMessage('');
    const res = await postResendOtp(setErrorMessage, userMailContext);
    alert(res);
  };
  return (
    <div className="min-h-screen w-full h-full md:flex md:items-center">
      <div
        className={`  bg-[#DEEFFF] h-1/2 md:min-h-screen md:w-1/2 flex items-center justify-center`}
      >
        <Image
          className="md:w-[640px]"
          alt={`otp image`}
          width={320}
          height={320}
          src="/auth/otp.svg"
          priority={true}
        />
      </div>
      <div className="h-1/2  md:w-1/2 flex justify-center items-center md:h-screen">
        <div className="flex flex-col items-center">
          <HeadingAuth text={OTP_FORM.OTP_TITLE} />
          <form className="max-w-[260px] " action="" onSubmit={handleOtpSubmit}>
            <Input.OTP
              style={{ width: '100%', borderRadius: '0px' }}
              id={OTP_FORM.OTP_CODE.id}
              value={code}
              onChange={(otp) => handleOtpChange(otp)}
              aria-required={OTP_FORM.OTP_CODE.ariaRequired}
            />
            {errorMessage !== '' && (
              <div className="font-inter font-normal text-red400 text-[12px] leading-[100%] tracking-[0] mb-[10px]">
                {errorMessage}
              </div>
            )}
            <CustomButton
              loading={isLoading}
              background="#271485"
              textColor="#F7F8FB"
              textButton={OTP_FORM.VERIFY}
              htmlType="submit"
              isBlock={true}
              disabled={code.length < 6 ? true : undefined}
            />
          </form>
          <div className="flex flex-col gap-[6px]">
            <span className="mt-[30px] text-gray_100">
              {OTP_FORM.DIDNT_RECEIVE_OTP}
            </span>
            <Button
              style={{
                color: '#bfbfbf',
                padding: '0px',
              }}
              className="hover:underline"
              type="link"
              htmlType="submit"
              onClick={resendOtp}
            >
              {OTP_FORM.RESEND_OTP}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
