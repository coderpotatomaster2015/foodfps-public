/** Client-side guard for the reserved ADMIN display name.
 * Account-level protection must be enforced by the deployed server function.
 */
export function isProtectedImpersonationTarget(username: string): boolean {
  return username.trim().toLowerCase() === "admin";
}
