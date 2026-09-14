"use server"

import { auth } from "@/auth"
import { object } from "zod"
import { usernameValidator } from "@/lib/validation/username"
import { UsernameFormState } from "../types/UsernameFormState"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@/generated/prisma/client"
import { redirect } from "next/navigation"

const usernameSchema = object({
  username: usernameValidator,
});

export const saveUsername = async (previousState: UsernameFormState, formData: FormData): Promise<UsernameFormState> => {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth")
  }

  // validate form data
  const validatedFields = usernameSchema.safeParse({
    username: formData.get("username")
  })

  if (!validatedFields.success) {
    return {
      username: formData.get("username") as string,
      error: "INVALID_INPUT",
      message: "3-20 characters, letters, numbers, underscores and cannot start or end with an underscore"
    }
  }

  try {
    await prisma.user.update({
      where: {
        id: session.user.id
      },
      data: {
        username: validatedFields.data.username
      }
    })
  } catch (error) {
    console.error("error updating username", error);   

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      switch (error.code) {
        case "P2002":
          return {
            username: validatedFields.data.username,
            error: "USERNAME_ALREADY_TAKEN",
            message: "Username already taken",
          }
        case "P2025":
          return {
            username: validatedFields.data.username,
            error: "USERNAME_NOT_FOUND",
            message: "Username not found",
          }
      }
    }

    // TODO: handle this error gracefully
    throw error;
  }

  redirect("/dashboard")
}