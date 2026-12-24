import Link from "next/link";
import { CrmShell } from "@/components/crm-shell";
import { requireUser } from "@/lib/auth";
import { contextHref, listContextFiles } from "@/lib/context/catalog";

export const dynamic = "force-dynamic";

const FOLDER_LABELS: Record<string, string> = {
  "": "Start here",
  company: "Company",
  agents: "Agents",
  clients: "Clients",
  playbooks: "Playbooks",
};

export default async function ContextIndexPage() {
  const session = await requireUser();
  const files = listContextFiles();
  const folderOrder = ["", "company", "agents", "clients", "playbooks"];
  const folders = [
    ...folderOrder.filter((folder) => files.some((file) => file.folder === folder)),
    ...[...new Set(files.map((file) => file.folder))].filter((folder) => !folderOrder.includes(folder)),
  ];

  return (
    <CrmShell
      username={session.username}
      title="Context"
      description="Shared company instructions, client background, and agent rules. Read-only here; edits happen in GitHub."
    >
      <section className="gong-panel rounded-xl p-5">
        <p className="text-sm leading-6 text-slate-600">
          GitHub is the source of truth. The CRM stays the source for deal stages and contacts.
          Project Hubs win for a client&apos;s open items.
        </p>
      </section>

      {folders.map((folder) => {
        const group = files.filter((file) => file.folder === folder);
        return (
          <section key={folder || "root"} className="gong-panel rounded-xl p-5">
            <div className="border-b border-slate-200 pb-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {FOLDER_LABELS[folder] ?? folder}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-950">
                {group.length} {group.length === 1 ? "file" : "files"}
              </h2>
            </div>
            <ul className="mt-4 divide-y divide-slate-100">
              {group.map((file) => (
                <li key={file.path} className="py-3">
                  <Link href={contextHref(file.path)} className="block hover:text-cyan-800">
                    <p className="font-medium text-slate-950">{file.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{file.purpose ?? file.path}</p>
                    <p className="mt-1 font-mono text-xs text-slate-500">{file.path}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </CrmShell>
  );
}
