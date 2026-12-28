"use server"; // these functions run on the server, never in the browser

import { refresh } from "next/cache";
import { createClient, type FieldErrors } from "@/lib/api";

const fields = ["name", "email", "phone", "company", "status"] as const;

export type FormValues = Partial<Record<(typeof fields)[number], string>>;

export type AddClientState = {
  attempt: number;
  success?: string;
  error?: string;
  fieldErrors: FieldErrors;
  values: FormValues; // what the user typed, so we can show it again
};

export async function addClient(
  previous: AddClientState,
  formData: FormData,
): Promise<AddClientState> {
  const attempt = previous.attempt + 1;

  // Take only the fields we know. An empty box means "not given".
  const values: FormValues = {};
  for (const field of fields) {
    const value = formData.get(field);
    if (typeof value === "string" && value.trim() !== "") {
      values[field] = value.trim();
    }
  }

  try {
    const result = await createClient(values);
    if (!result.ok) {
      const { message: error, fieldErrors } = result;
      return { attempt, error, fieldErrors, values };
    }
    refresh(); // the old list is out of date, so get it again
    const success = `${result.client.name} was added.`;
    return { attempt, success, fieldErrors: {}, values: {} };
  } catch (error) {
    console.error("Adding a client failed", error);
    return {
      attempt,
      error:
        "We can’t confirm that this was saved. Check the list before you try again.",
      fieldErrors: {},
      values,
    };
  }
}
