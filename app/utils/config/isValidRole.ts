import Cookies from "js-cookie";
import { decodeToken } from "./decode";

interface DecodedToken {
  role?: string;
  role_id?: string | number;
  role_name?: string;
}

/**
 * Get the current user's role from the token (normalized to uppercase)
 * Checks multiple possible fields: role, role_id, role_name
 */
export const getUserRole = (): string | null => {
  const token = Cookies.get("access_token");
  if (!token) {
    console.warn("No access token found");
    return null;
  }

  try {
    const decoded: any = decodeToken(token);
    if (!decoded) {
      console.warn("Failed to decode token");
      return null;
    }

    // Check various possible role fields (priority: role > role_name > role_id)
    const role = decoded.role || decoded.role_name || decoded.role_id;
    
    if (typeof role === 'string' && role.trim() !== '') {
      return role.toUpperCase();
    }
    
    if (typeof role === 'number') {
      // Map role_id numbers to role names
      // Adjust these mappings based on your backend role IDs
      // Backend roles: BUSINESS_OWNER, MANAGER, EMPLOYEE, CLIENT, DELIVERY_COMPANY
      const roleIdMap: Record<number, string> = {
        1: 'ADMIN',
        2: 'EMPLOYEE',
        3: 'BUSINESS_OWNER',
        4: 'CLIENT',
        5: 'MANAGER',
        6: 'DELIVERY_COMPANY',
        // Add more mappings as needed
      };
      return roleIdMap[role] || role.toString();
    }

    // If no role found, log for debugging (but don't block functionality)
    console.warn("No role found in token. Decoded token:", decoded);
    return null;
  } catch (error) {
    console.error("Token decode error:", error);
    return null;
  }
};

/**
 * Get the raw role name from token for display purposes
 * Returns the original role name as stored in the token (not normalized)
 */
export const getRawUserRole = (): string | null => {
  const token = Cookies.get("access_token");
  if (!token) return null;

  try {
    const decoded: any = decodeToken(token);
    if (!decoded) return null;

    // Return the original role string (not normalized)
    const role = decoded.role || decoded.role_name;
    
    if (typeof role === 'string') {
      return role; // Return as-is for display
    }
    
    if (typeof role === 'number') {
      // Map role_id to display name
      const roleIdMap: Record<number, string> = {
        1: 'Admin',
        2: 'Employee',
        3: 'Business Owner',
        4: 'Client',
        5: 'Manager',
        6: 'Delivery Company',
      };
      return roleIdMap[role] || `Role ${role}`;
    }

    return null;
  } catch (error) {
    console.error("Token decode error:", error);
    return null;
  }
};

/**
 * Check if user is Admin
 * Admin cannot: add inventory, add sales, add user, verify user
 */
export const isAdmin = (): boolean => {
  const role = getUserRole();
  if (!role) return false;
  
  const roleUpper = role.toUpperCase();
  // Check for admin role ONLY (exact match or role ID)
  // Use exact match to avoid false positives
  return (
    roleUpper === "ADMIN" ||
    role === "1" ||
    roleUpper === "ADMINISTRATOR"
  );
};

/**
 * Check if user is Manager
 * Manager is a separate role from Admin
 * Managers CAN add inventory and sales (unlike admins)
 */
export const isManager = (): boolean => {
  const role = getUserRole();
  if (!role) return false;
  
  const roleUpper = role.toUpperCase();
  // Check for manager role (exact match or role ID)
  // Use exact match to avoid false positives
  return (
    roleUpper === "MANAGER" ||
    role === "4"
  );
};

/**
 * Check if user has admin-level restrictions
 * Note: This is used for some restrictions, but NOT for adding inventory/sales
 * Managers can add inventory and sales, only Admins cannot
 */
export const hasAdminRestrictions = (): boolean => {
  return isAdmin() || isManager();
};

/**
 * Check if user is Employee (invited user)
 * Employee has access to: sales, inventory, expenses, dashboard
 * Employee cannot access: Business Insights
 * Employee cannot: add user, verify user
 * Employee should NOT be asked for business information
 */
export const isEmployee = (): boolean => {
  const role = getUserRole();
  if (!role) return false;
  
  const roleUpper = role.toUpperCase();
  // Check for employee role (case-insensitive)
  // Also check for "INVITED" as some systems might use that term
  return (
    roleUpper === "EMPLOYEE" ||
    roleUpper === "INVITED" ||
    role === "2" ||
    roleUpper.includes("EMPLOYEE") ||
    roleUpper.includes("INVITED")
  );
};

/**
 * Check if user is Business Owner
 * Business owners have full access
 * Checks for BUSINESS_OWNER role in token
 */
export const isBusinessOwner = (): boolean => {
  const role = getUserRole();
  if (!role) {
    // If role cannot be determined, check token directly
    const token = Cookies.get("access_token");
    if (!token) return false;
    
    try {
      const decoded: DecodedToken = decodeToken(token);
      const decodedRole = (decoded.role || "").toUpperCase();
      return decodedRole === "BUSINESS_OWNER";
    } catch (error) {
      console.error("Token decode error:", error);
      return false;
    }
  }
  
  const roleUpper = role.toUpperCase();
  // Check for business owner role
  return (
    roleUpper === "BUSINESS_OWNER" ||
    role === "3"
  );
};

/**
 * Check if user is Client
 * Clients can book appointments and manage bookings
 */
export const isClient = (): boolean => {
  const role = getUserRole();
  if (!role) return false;
  
  const roleUpper = role.toUpperCase();
  return (
    roleUpper === "CLIENT" ||
    role === "4"
  );
};

/**
 * Check if user can add inventory
 * Admin and Employees cannot add inventory
 * Managers and Business Owners can add inventory
 * Default to true if role cannot be determined (for first-time users)
 */
export const canAddInventory = (): boolean => {
  const role = getUserRole();
  // If role cannot be determined, default to allowing (assume business owner)
  if (!role) return true;
  // Block admins and employees from adding inventory
  return !isAdmin() && !isEmployee();
};

/**
 * Check if user can add sales
 * Admin cannot add sales
 * Managers, Business Owners, and Employees can add sales
 * Default to true if role cannot be determined (for first-time users)
 */
export const canAddSales = (): boolean => {
  const role = getUserRole();
  // If role cannot be determined, default to allowing (assume business owner)
  if (!role) return true;
  // Block only admins from adding sales (employees can add sales)
  return !isAdmin();
};

/**
 * Check if user can add expenses
 * Admin and Employees cannot add expenses
 * Managers and Business Owners can add expenses
 * Default to true if role cannot be determined (for first-time users)
 */
export const canAddExpenses = (): boolean => {
  const role = getUserRole();
  // If role cannot be determined, default to allowing (assume business owner)
  if (!role) return true;
  // Block admins and employees from adding expenses
  return !isAdmin() && !isEmployee();
};

/**
 * Check if user can add users
 * Managers and Business Owners can add users
 */
export const canAddUser = (): boolean => {
  return isManager() || isBusinessOwner();
};

/**
 * Check if user can verify users
 * Only Admin can verify users
 */
export const canVerifyUser = (): boolean => {
  return isAdmin();
};

/**
 * Check if user can access Business Insights
 * Employees cannot access Business Insights
 */
export const canAccessBusinessInsights = (): boolean => {
  return !isEmployee();
};

/**
 * Check if user needs to complete business profile
 * Employees (invited users) should NOT be asked for business information
 */
export const needsBusinessProfile = (): boolean => {
  // Employees don't need to provide business information
  return !isEmployee();
};

/**
 * Check if user can access a specific module
 */
export const canAccessModule = (module: 'inventory' | 'sales' | 'expenses' | 'dashboard' | 'business-insights'): boolean => {
  switch (module) {
    case 'inventory':
    case 'sales':
    case 'expenses':
    case 'dashboard':
      // All authenticated users can access these (admin can view but not add)
      return true;
    case 'business-insights':
      return canAccessBusinessInsights();
    default:
      return false;
  }
};