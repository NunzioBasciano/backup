'use client';
import { LOGIN_FORM, RECOVER_PASSWORD_FORM } from '@/constants/auth/auth';
import { validateEmail } from '@/helpers/function/validateEmail';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Button, Input } from 'antd';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ArrowLeftImage from '../../../public/arrow_left_alt.svg';
import Image from 'next/image';
import HeadingAuth from '@/components/auth/HeadingAuth';
import CustomButton from '@/components/logged/CustomButton';
import { getSession, signIn } from 'next-auth/react';
import { useAppContext } from '@/context';
import { DefaultSession, Session } from 'next-auth';
import { VALIDATION_ERROR } from '@/constants/auth/validationError';
import { postForgotPassword } from '@/helpers/auth/forgotPassword';
import { UserProps } from '@/types/user';
interface Sessionup extends DefaultSession {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    requiresOtp?: boolean;
    user_data: UserProps;
  };
}
export default function LoginPage() {
  const session = getSession();
  const { setUserMail } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [formLogin, setFormLogin] = useState({
    email: '',
    password: '',
  });
  const [formRecovery, setFormRecovery] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isReset, setIsReset] = useState(false);
  const router = useRouter();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormLogin({
      ...formLogin,
      [event.target.name]: event.target.value,
    });
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    if (validateEmail(formLogin.email)) {
      setUserMail(formLogin.email);
      const result = await signIn('credentials', {
        redirect: false,
        email: formLogin.email,
        password: formLogin.password,
      });
      if (!result?.ok && result?.error) {
        setErrorMessage(result.error);
      }
      if (result?.ok) {
        const session: Sessionup | null = await getSession();
        if (!session) {
          setErrorMessage('Session not found');
          setIsLoading(false);
          return;
        }
        if (session.user?.requiresOtp) {
          router.push('/otp');
        } else {
          if (session.user?.user_data.level_id === 1) {
            router.push('/');
          } else {
            router.push('/projects');
          }
        }
      }
    } else {
      setErrorMessage(VALIDATION_ERROR.FORM_RECOVERY.insert_valid_mail);
    }
    setIsLoading(false);
  };

  const handleRecoveryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage('');
    setFormRecovery(event.target.value);
  };

  const handleRecovery = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (validateEmail(formRecovery)) {
        await postForgotPassword(formRecovery, setErrorMessage, router);
        router.push('/setPassword');
      } else {
        setErrorMessage(VALIDATION_ERROR.FORM_RECOVERY.invalid_mail);
      }
    } catch (error) {
      throw error;
    }
  };

  const inputStyle =
    'min-w-[260px]!important h-[38px] mb-[10px] border border-gray200 rounded-[0px] py-[7px] px-[11px] text-[16px] font-inter font-normal leading-[24px] tracking-0 ';

  return (
    <div className="min-h-screen w-full h-full md:flex md:items-center">
      <div
        className={`${isReset ? 'bg-[#DAE8C0]' : 'bg-[#DEEFFF]'}  h-1/2 md:min-h-screen md:w-1/2 flex items-center justify-center`}
      >
        {!isReset ? (
          <Image
            className="md:w-[640px]"
            alt={`login image`}
            width={320}
            height={320}
            src="/auth/login.svg"
            priority={true}
          />
        ) : (
          <Image
            className="md:w-[640px]"
            alt={`recovery image`}
            width={320}
            height={320}
            src="/auth/recovery.svg"
            priority={true}
          />
        )}
      </div>
      <div className="h-1/2  md:w-1/2 flex justify-center items-center md:h-screen">
        {!isReset ? (
          <div className="flex flex-col items-center">
            <HeadingAuth text={LOGIN_FORM.SIGN_IN} />
            <form className="max-w-[260px]" action="" onSubmit={handleSubmit}>
              <Input
                className={inputStyle}
                id={LOGIN_FORM.EMAIL.id}
                name={LOGIN_FORM.EMAIL.name}
                type="text"
                placeholder={LOGIN_FORM.EMAIL.placeholder}
                size="large"
                value={formLogin.email}
                onChange={handleChange}
                required={LOGIN_FORM.EMAIL.required}
              />
              <Input.Password
                className={inputStyle + 'custom-password-input'}
                id={LOGIN_FORM.PASSWORD.id}
                name={LOGIN_FORM.PASSWORD.name}
                placeholder={LOGIN_FORM.PASSWORD.placeholder}
                size="large"
                value={formLogin.password}
                onChange={handleChange}
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                required={LOGIN_FORM.PASSWORD.required}
              />

              {errorMessage !== '' && (
                <span className="block font-inter font-normal text-red400 text-[12px] leading-[100%] tracking-[0] mb-[10px]">
                  {errorMessage}
                </span>
              )}
              <CustomButton
                loading={isLoading}
                background="#271485"
                textColor="#F7F8FB"
                textButton={LOGIN_FORM.ENTER}
                htmlType="submit"
                isBlock={true}
                disabled={isLoading}
              />
            </form>
            <Button
              className="underline font-inter text-[12px] font-normal leading-[100%] tracking-[0%] text-gray_50"
              style={{
                color: '#bfbfbf',
                marginTop: '30px',
                padding: '0px',
              }}
              onClick={() => {
                setIsReset(true);
                setErrorMessage('');
              }}
              type="link"
            >
              {LOGIN_FORM.RESET_PASSWORD}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <Button
              className="font-inter text-[12px] font-normal leading-[100%] tracking-[0%] text-gray_5 mb-[30px]"
              type="text"
              size="large"
              block
              onClick={() => setIsReset(false)}
            >
              <ArrowLeftImage className="w-[9.63px] h-[7.07px] fill-[gray_50]" />

              {RECOVER_PASSWORD_FORM.BACK}
            </Button>
            <HeadingAuth text={RECOVER_PASSWORD_FORM.TITLE} />
            <form className="max-w-[260px]" action="" onSubmit={handleRecovery}>
              <Input
                className={inputStyle}
                id={RECOVER_PASSWORD_FORM.RECOVERY_PASSWORD.id}
                name={RECOVER_PASSWORD_FORM.RECOVERY_PASSWORD.name}
                type={RECOVER_PASSWORD_FORM.RECOVERY_PASSWORD.type}
                placeholder={
                  RECOVER_PASSWORD_FORM.RECOVERY_PASSWORD.placeholder
                }
                size="large"
                value={formRecovery}
                onChange={handleRecoveryChange}
                required={RECOVER_PASSWORD_FORM.RECOVERY_PASSWORD.required}
              />
              {errorMessage !== '' && (
                <span className="font-inter font-normal text-red400 text-[12px] leading-[100%] tracking-[0]  mb-[10px]">
                  {errorMessage}
                </span>
              )}
              <CustomButton
                background="#271485"
                textColor="#F7F8FB"
                textButton={RECOVER_PASSWORD_FORM.CONFIRM}
                htmlType="submit"
                isBlock={true}
                disabled={isLoading}
                loading={isLoading}
              />
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
