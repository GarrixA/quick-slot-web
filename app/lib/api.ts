const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://hospitality.excellusi.com";

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password: string;
  role: string;
  national_id_number: string;
}

export interface RegisterResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: string;
}

export async function registerUser(
  data: RegisterRequest
): Promise<RegisterResponse> {
  try {
    // Try different possible endpoint paths
    const endpoints = [
      `${API_BASE_URL}/auth/register`,
      `${API_BASE_URL}/auth/register`,
      `${API_BASE_URL}/api/register`,
    ];

    let lastError: Error | null = null;

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        let result;
        try {
          result = await response.json();
        } catch (jsonError) {
          // If response is not JSON, return text error
          const textError = await response.text();
          return {
            success: false,
            error: textError || `Server error (${response.status})`,
            data: null,
          };
        }

        if (!response.ok) {
          // Log the full error for debugging
          console.error("Registration error:", result);
          return {
            success: false,
            error:
              result.message ||
              result.error ||
              result.error?.message ||
              (Array.isArray(result.errors)
                ? result.errors.map((e: any) => e.message || e).join(", ")
                : null) ||
              `Registration failed (${response.status})`,
            data: result,
          };
        }

        return {
          success: true,
          message: result.message || "Registration successful",
          data: result.user || result.data,
        };
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        // Try next endpoint
        continue;
      }
    }

    throw lastError || new Error("All endpoints failed");
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please check your connection.",
    };
  }
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  data?: any;
  user?: {
    role?: string;
    email?: string;
    [key: string]: any;
  };
  error?: string;
}

export async function loginUser(
  data: LoginRequest
): Promise<LoginResponse> {
  try {
    // Try different possible endpoint paths
    const endpoints = [
      `${API_BASE_URL}/auth/login`,
      `${API_BASE_URL}/auth/login`,
      `${API_BASE_URL}/api/login`,
    ];

    let lastError: Error | null = null;

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
          return {
            success: false,
            error:
              result.message ||
              result.error ||
              result.error?.message ||
              "Login failed",
            data: result,
          };
        }

        return {
          success: true,
          message: result.message || "Login successful",
          token: result.token || result.data?.token || result.accessToken,
          user: result.user || result.data?.user || result.data,
          data: result,
        };
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        // Try next endpoint
        continue;
      }
    }

    throw lastError || new Error("All endpoints failed");
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please check your connection.",
    };
  }
}

