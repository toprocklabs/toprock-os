import Link from "next/link";
import { CrmShell } from "@/components/crm-shell";
import { requireUser } from "@/lib/auth";
import { getContextFile, listContextFiles, stripContextHeader } from "@/lib/context/catalog";
import { contextMarkdownToHtml } from "@/lib/context/markdown";

export const dynamic = "force-dynamic";

type ContextFilePageProps = {
  params: Promise<{ slug: string[] }>;
};

export default async function ContextFilePage({ params }: ContextFilePageProps) {
  const session = await requireUser();
  const { slug } = await params;
  const file = getContextFile(slug.join("/"));
  if (!file) {
    return (
      <CrmShell
        username={session.username}
        title="Context file not found"
        description="That markdown file is not in the shared context folder."
      >
        <section className="gong-panel rounded-xl p-6">
          <p className="text-sm leading-6 text-slate-600">
            Open Context to see the files that shipped with this CRM.
          </p>
          <Link href="/context" className="mt-4 inline-block text-sm font-medium text-cyan-800 hover:underline">
            All context files
          </Link>
        </section>
      </CrmShell>
    );
  }

  const html = contextMarkdownToHtml(stripContextHeader(file.markdown));
  const siblings = listContextFiles().filter((entry) => entry.folder === file.folder);

  return (
    <CrmShell
      username={session.username}
      title={file.title}
      description={file.purpose ?? "Shared Toprock context"}
    >
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <Link href="/context" className="font-medium text-cyan-800 hover:underline">
          All context files
        </Link>
        <span className="font-mono text-xs text-slate-500">{file.path}</span>
      </div>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="gong-panel context-markdown rounded-xl p-6">
          <dl className="mb-6 grid gap-2 border-b border-slate-200 pb-4 text-sm text-slate-600 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Owner</dt>
              <dd className="mt-1 text-slate-900">{file.owner ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Last updated</dt>
              <dd className="mt-1 text-slate-900">{file.lastUpdated ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Path</dt>
              <dd className="mt-1 font-mono text-xs text-slate-900">{file.path}</dd>
            </div>
          </dl>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </article>

        <aside className="gong-panel h-fit rounded-xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">In this folder</p>
          <ul className="mt-3 space-y-2">
            {siblings.map((entry) => (
              <li key={entry.path}>
                <Link
                  href={`/context/${entry.path.replace(/\.md$/, "")}`}
                  className={`block text-sm ${entry.path === file.path ? "font-semibold text-slate-950" : "text-slate-600 hover:text-cyan-800"}`}
                >
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </CrmShell>
  );
}
