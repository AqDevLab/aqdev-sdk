/**
 * Validate whether a string has a basic email format.
 *
 * This checks syntax only. It does not verify whether
 * the mailbox exists or can receive messages.
 */
export function validateEmail(input: string): boolean {
  const email = input.trim();

  if (!email || email.length > 254) {
    return false;
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
}
