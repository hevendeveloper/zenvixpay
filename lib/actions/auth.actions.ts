"use server";

import { hash, compare } from "bcryptjs";
import { Role } from "@prisma/client";
import { prisma } from "../db";

export async function createUser({
  email,
  password,
  firstName,
  lastName,
  role,
  company
}: {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  role: Role;
  company?: {
    name: string;
    website?: string;
    phone?: string;
  };
}) {
  if (role === Role.PARTNER && !company?.name) {
    throw new Error("Company name is required for partner accounts.");
  }

  const hashedPassword = await hash(password, 10);

  return prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: role || Role.PARTNER,
      ...(role === Role.PARTNER && company
        ? {
            company: {
              create: {
                name: company.name,
                website: company.website,
                phone: company.phone
              }
            }
          }
        : {})
    }
  });
}

export async function authenticateUser({
  email,
  password
}: {
  email: string;
  password: string;
}): Promise<{
  error?: string;
  field?: "email" | "password";
  user: { id: string; email: string; role: Role } | null;
}> {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return { user: null, error: "User not found", field: "email" };
  }
  const isValid = await compare(password, user.password);
  if (!isValid) {
    return { user: null, error: "Invalid password", field: "password" };
  }

  if (!user.isActive) {
    return { user: null, error: "Account is not active", field: "email" };
  }

  return { user: { id: user.id, email: user.email, role: user.role } };
}

export async function isAdmin(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user?.role === Role.ADMIN;
}

export async function isPartner(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user?.role === Role.PARTNER;
}
