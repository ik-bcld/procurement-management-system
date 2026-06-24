// Role-based access control middleware

const ROLES = {
  ADMIN: 'ADMIN',
  PROCUREMENT_OFFICER: 'PROCUREMENT_OFFICER',
  FINANCE: 'FINANCE',
  WAREHOUSE: 'WAREHOUSE',
  REQUESTOR: 'REQUESTOR',
  APPROVER: 'APPROVER'
};

// TODO: Implement RBAC middleware
export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // Check if req.user.role is in allowedRoles
    next();
  };
};

export { ROLES };
