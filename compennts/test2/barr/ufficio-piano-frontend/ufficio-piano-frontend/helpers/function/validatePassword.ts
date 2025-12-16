export function validatePassword(password: string): boolean {
  const passwordPattern = /^((?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W]).{8,64})/i;

  return passwordPattern.test(password);
}
