import type { Metadata } from "next";
import { getClients } from "@/lib/api";
import { AddClientForm } from "./add-client-form";
import { ClientList } from "./client-list";

export const metadata: Metadata = { title: "My clients | Client Hub" };

// A server component: it gets the data on the server, so the names are
// already in the page when it arrives.
export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">My clients</h1>
            <p className="mt-1 text-muted">Newest first, 20 at most.</p>
          </div>
          <a
            href="#add-client"
            className="rounded-md bg-brand px-4 py-2.5 text-sm font-medium whitespace-nowrap text-white hover:bg-brand-dark lg:hidden"
          >
            Add a client
          </a>
        </div>
        <ClientList clients={clients} />
      </section>
      <AddClientForm />
    </div>
  );
}
