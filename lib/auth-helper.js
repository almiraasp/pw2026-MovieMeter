import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  return session.user;
}

export async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireAdmin() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "admin") {
    redirect("/");
  }

  return user;
}

export async function verifyApiAuth(requiredRole = null) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      user: null,
      error: "Unauthorized: Silakan login terlebih dahulu",
      status: 401,
    };
  }

  if (requiredRole && user.role !== requiredRole) {
    return {
      user: null,
      error: "Forbidden: Akses ditolak",
      status: 403,
    };
  }

  return {
    user,
    error: null,
    status: 200,
  };
}
