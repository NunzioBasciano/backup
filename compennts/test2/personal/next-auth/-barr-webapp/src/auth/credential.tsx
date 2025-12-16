import axiosAuth from "@/lib/axiosAuth";
import { cookies } from 'next/headers';

export const ClassicCredential = {
  name: 'credentials',
  credentials: {
    email: {
      label: 'Email',
      type: 'text',
    },
    password: {
      label: 'Password',
      type: 'password',
    },
  },

  authorize: async (credentials: any) => {
    const { email, password } = credentials as any;
    
    try {
      const res = await axiosAuth.post(
        `/auth/login`,
        {
          email,
          password,
        }
      );
      
      if (res.status === 200) {
        return res.data;
      } else {
        return null;
      }
      
    } catch (error: any) {
      const message = error?.response?.data?.response;
      throw new Error(message);
    }
    
  },
}

export const OtpCredential = {
  name: 'credentials',
  credentials: {
    email: {
      label: 'Email',
      type: 'text',
    },
    password: {
      label: 'Password',
      type: 'password',
    },
    code: { label: 'OTP Code', type: 'text' },
    remember_device: { label: 'Remember Device', type: 'text' },
  },

  authorize: async (credentials: any) => {
    const { email, password, code, remember_device } = credentials as any;
    const cookieStore = await cookies();
    if (code) {
      try {
        const rememberDeviceBool = remember_device === 'true';

        const res = await axiosAuth.post(`/auth/login`, {
          code,
          email,
          remember_device: rememberDeviceBool,
        });
        const user = res.data;
        const setCookieHeader = res.headers['set-cookie'];
        const deviceToken = setCookieHeader?.find((cookie: string) =>
          cookie.startsWith('device_token='),
        );
        
        cookieStore.set({
          name: 'device_token',
          value: String(deviceToken),
          httpOnly: true,
          path: '/',
          maxAge: 30 * 24 * 60 * 60,
        });
        if (user) {
          return user;
        } else {
          return null;
        }
      } catch (error: any) {
        const message = error?.response?.data?.response || 'Errore sconosciuto';
        throw new Error(message);
      }
    } else {
      try {
        const res = await axiosAuth.post(
          `/auth/login`,
          {
            email,
            password,
          },
          {
            headers: {
              Cookie: cookieStore.get('device_token')?.value,
            },
          },
        );
        const user = res.data;
        if (res.status === 202) {
          return {
            ...user,
            email,
            requiresOtp: true,
          };
        } else if (res.status === 200) {
          return user;
        }
      } catch (error: any) {
        const message =
          error?.response?.data?.response || 'Errore sconosciuto';
        throw new Error(message);
      }
    }
    
  },
}