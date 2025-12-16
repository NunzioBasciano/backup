export const LOGIN_FORM = {
  SIGN_IN: 'Benvenuto, entra nella nuova piattaforma di Ufficio Piano',
  EMAIL: {
    id: 'email',
    name: 'email',
    type: 'email',
    placeholder: 'Inserisci il tuo indirizzo email',
    required: true,
  },
  PASSWORD: {
    id: 'password',
    name: 'password',
    type: 'password',
    placeholder: 'Inserisci la tua password',
    required: true,
  },
  ENTER: 'Entra',
  RESET_PASSWORD: 'Hai dimenticato la password?',
};

export const RECOVER_PASSWORD_FORM = {
  TITLE: 'Hai dimenticato la password? Risolviamo subito.',
  RECOVERY_PASSWORD: {
    id: 'recoveryPassword',
    name: 'recoveryPassword',
    type: 'text',
    placeholder: 'Enter your email',
    required: true,
  },
  CONFIRM: 'Invia',
  BACK: 'Torna indietro',
};

export const OTP_FORM = {
  OTP_TITLE: 'Controlla la tua mail, hai ricevuto un codice temporaneo!',

  OTP_CODE: {
    id: 'otp',
    ariaRequired: true,
  },
  VERIFY: 'Verifica',
  DIDNT_RECEIVE_OTP: 'Non hai ancora ricevuto il codice?',
  RESEND_OTP: 'Invia di nuovo il codice',
};

export const RESET_PASSWORD_FORM = {
  RESET_TITLE: 'Inserisci la nuova password e mi raccomando che sia robusta!',
  NEW_PASSWORD: {
    id: 'newPassword',
    name: 'newPassword',
    placeholder: 'Enter new password',
    required: true,
  },
  CONFIRM_PASSWORD: {
    id: 'confirmPassword',
    name: 'confirmPassword',
    type: 'password',
    placeholder: 'Confirm new password',
    required: true,
  },
  RESET: 'Resetta',
};
