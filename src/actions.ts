"use server";

import { z } from "zod";
import prisma from "./lib/prisma";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

export async function submitForm(prevState: any, formData: FormData) {
  const data = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    message: formData.get("message") as string,
  };

  const validatedData = formSchema.safeParse(data);

  if (!validatedData.success) {
    return {
      errors: validatedData.error.flatten().fieldErrors,
      message: "Please fix the errors below.",
    };
  }

  try {
    await prisma.submission.create({
      data: validatedData.data,
    });
    return { success: true, message: "Form Submitted Successfully" };
  } catch (error) {
    return { message: "Database error. Please try again." };
  }
}

export async function loginAdmin(formData: FormData) {
  const password = formData.get("password");
  const correctPassword = process.env.ADMIN_PASSWORD;
  if (password === correctPassword) {
    (await cookies()).set("admin-auth", "true", {
      httpOnly: true,
      secure: true,
    });
    revalidatePath("/admin-secret");
    return { success: true };
  }
  return { error: "Incorrect Password" };
}
