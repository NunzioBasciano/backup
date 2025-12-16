export const VALIDATION_ERROR = {
  MODAL_ADMIN: {
    firstname: 'Il nome deve essere lungo almeno 3 caratteri',
    lastname: 'Il cognome deve essere lungo almeno 3 caratteri',
    email: 'Inserisci una mail valida',
  },
  MODAL_OPERATOR: {
    municipality_id: "L'inserimento del Comune di riferimento è obbligatoria",
  },
  MODAL_COOPERATIVE: {
    company_name: 'Il campo è obbligatorio',
    email: ' Inserisci una mail valida',
  },
  FORM_SET_PASSWORD: {
    invalid_link: 'Invalid link',
  },
  FORM_RECOVERY: {
    insert_valid_mail: 'Inserisci una mail valida',
    invalid_mail: 'Mail non valida',
    password_unsafe:
      'La password deve contenere almeno 8 caratteri, una maiuscola, una minuscola, un numero e un carattere speciale.',
    password_do_not_match: 'Le password non corrispondono',
  },
};
