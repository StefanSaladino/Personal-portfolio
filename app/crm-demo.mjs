// Deliberately simplified, local-only illustration of organization + role authorization.
export function accessExample(sameOrganization, rolePermitted) {
  if (!sameOrganization) return { allowed: false, reason: "Record belongs to another organization." };
  if (!rolePermitted) return { allowed: false, reason: "The selected role does not permit this action." };
  return { allowed: true, reason: "Organization and role checks both pass." };
}
