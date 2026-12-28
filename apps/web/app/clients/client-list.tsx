import type { Client, ClientStatus } from "@/lib/api";

const statusLook: Record<ClientStatus, { label: string; color: string }> = {
  LEAD: { label: "Lead", color: "bg-amber-100 text-amber-900" },
  ACTIVE: { label: "Active", color: "bg-emerald-100 text-emerald-900" },
  DONE: { label: "Done", color: "bg-slate-200 text-slate-800" },
};

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function ClientList({ clients }: { clients: Client[] }) {
  if (clients.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line bg-card px-6 py-14 text-center">
        <h2 className="text-lg font-medium">No clients yet</h2>
        <p className="mt-1 text-muted">
          Add your first client with the form. Only the name is needed.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-line rounded-lg border border-line bg-card">
      {clients.map((client) => {
        const status = statusLook[client.status];
        const contact = [client.email, client.phone].filter(Boolean);
        return (
          <li
            key={client.id}
            className="flex items-start justify-between gap-4 px-5 py-4"
          >
            <div className="min-w-0">
              <h2 className="font-medium break-words">{client.name}</h2>
              {client.company && client.company !== client.name && (
                <p className="text-sm break-words text-muted">
                  {client.company}
                </p>
              )}
              <p className="text-sm break-words text-muted">
                {contact.length > 0 ? contact.join(", ") : "No contact details"}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${status.color}`}
              >
                {status.label}
              </span>
              <p className="mt-1.5 text-xs text-muted">
                {dateFormat.format(new Date(client.createdAt))}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
