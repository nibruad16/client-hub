"use client"; // a form reacts to typing and clicking, so it needs the browser

import { useActionState } from "react";
import { addClient, type AddClientState } from "./actions";

const start: AddClientState = { attempt: 0, fieldErrors: {}, values: {} };

const inputLook =
  "mt-1 block w-full rounded-md border border-line bg-card px-3 py-2.5 aria-invalid:border-danger";

const textFields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email (optional)", type: "email" },
  { name: "phone", label: "Phone (optional)", type: "tel" },
  { name: "company", label: "Company (optional)", type: "text" },
] as const;

export function AddClientForm() {
  // state = the last answer, pending = true while it saves
  const [state, formAction, pending] = useActionState(addClient, start);

  return (
    <section
      id="add-client"
      className="scroll-mt-6 rounded-lg border border-line bg-card p-5"
    >
      <h2 className="text-lg font-semibold">Add a client</h2>
      {/* noValidate: the API makes the rules, and we show its answers. */}
      <form action={formAction} noValidate className="mt-4 space-y-4">
        {textFields.map(({ name, label, type }) => {
          const error = state.fieldErrors[name]?.[0];
          return (
            <div key={name}>
              <label htmlFor={name} className="text-sm font-medium">
                {label}
              </label>
              <input
                id={name}
                name={name}
                type={type}
                autoComplete="off"
                defaultValue={state.values[name] ?? ""}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${name}-error` : undefined}
                className={inputLook}
              />
              {error && (
                <p id={`${name}-error`} className="mt-1 text-sm text-danger">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <div>
          <label htmlFor="status" className="text-sm font-medium">
            Status
          </label>
          <select
            key={state.attempt} // makes the box show the kept value again
            id="status"
            name="status"
            defaultValue={state.values.status ?? "LEAD"}
            className={inputLook}
          >
            <option value="LEAD">Lead</option>
            <option value="ACTIVE">Active</option>
            <option value="DONE">Done</option>
          </select>
        </div>

        {/* disabled while saving: a double click can't add two clients */}
        <button
          type="submit"
          disabled={pending}
          className="w-full cursor-pointer rounded-md bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand-dark disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save client"}
        </button>

        <p aria-live="polite" className="text-sm">
          {!pending && state.error && (
            <span className="text-danger">{state.error}</span>
          )}
          {!pending && state.success && (
            <span className="text-brand">{state.success}</span>
          )}
        </p>
      </form>
    </section>
  );
}
