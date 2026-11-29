// Seeded mistake: login code with no test that covers it.
export function checkPassword(user, given) {
  return user.passwordHash === given;
}
