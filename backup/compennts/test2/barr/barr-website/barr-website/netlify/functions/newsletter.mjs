import mailchimp from '@mailchimp/mailchimp_marketing';
import dotenv from 'dotenv';
dotenv.config();

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: process.env.MAILCHIMP_SERVER_PREFIX,
});

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method Not Allowed' }),
      { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const { email } = body;
  if (!email || typeof email !== 'string') {
    return new Response(
      JSON.stringify({ error: 'Invalid email address' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    try {
      const listMembers = await mailchimp.lists.getListMember(
        process.env.MAILCHIMP_AUDIENCE_ID,
        email
      );

      if (listMembers.status === 'subscribed') {
        return new Response(
          JSON.stringify({ error: 'This email is already subscribed' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }  catch (error) {
      if (error.status === 404) {
        const response = await mailchimp.lists.addListMember(
          process.env.MAILCHIMP_AUDIENCE_ID,
          {
            email_address: email,
            status: 'subscribed',
          }
        );

        return new Response(
          JSON.stringify({
            message: 'Subscription successful',
            data: response,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      } else {
        return new Response(
          JSON.stringify({
            error: error.response?.body || 'Unknown error',
          }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const config = {
  path: '/api/newsletter'
};
