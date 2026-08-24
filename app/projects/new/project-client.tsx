"use client"

import { UserButton } from "@daveyplate/better-auth-ui"
import {
  ArrowUp,
  Calendar,
  ChevronRight,
  LoaderCircle,
  Monitor,
  Search,
  Smartphone,
  X,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface PageSnippet {
  id: string
  code: string | null
}
interface ProjectItem {
  id: string
  name: string
  createdAt: Date
  pages: PageSnippet[]
}
interface ProjectProps {
  grouped: Record<string, ProjectItem[]>
}

const formateDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

export default function ProjectClient({ grouped }: ProjectProps) {
  const router = useRouter()
  const [prompt, setPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [mode, setMode] = useState<"mobile" | "web">("mobile")
  const [search, setSearch] = useState("")

  const allProjects = Object.values(grouped).flat()
  const filtered = search
    ? allProjects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase())
      )
    : null

  const handleGenerate = async (text = prompt) => {
    if (!text.trim() || isLoading) return

    setIsLoading(true)

    try {
      const res = await fetch("/api/projects/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text, type: mode.toUpperCase() }),
      })

      const { project } = await res.json()

      router.push(`/projects/${project.id}`)
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleGenerate()
    }
  }

  return (
    <div className="flex h-screen w-full min-w-screen overflow-hidden bg-[#f0f0f0] font-sans">
      <aside className="flex w-76 shrink-0 flex-col overflow-hidden border-r border-zinc-200 bg-white shadow-[1px_0_16px_-8px_rgba(24,24,27,0.12)]">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
            Projects
          </h2>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-500 tabular-nums">
            {allProjects.length}
          </span>
        </div>

        <div className="px-4 pb-3">
          <div className="group flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/80 px-2.5 py-1.5 transition-colors focus-within:border-zinc-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-zinc-900/5">
            <Search className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects"
              className="w-full bg-transparent text-[13px] text-zinc-700 placeholder:text-zinc-400 focus:outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="shrink-0 rounded-full p-0.5 text-zinc-400 transition-colors hover:bg-zinc-200/70 hover:text-zinc-600"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
          {filtered ? (
            <div className="space-y-0.5">
              {filtered.map((project) => (
                <ProjectRow
                  key={project.id}
                  project={project}
                  router={router}
                />
              ))}

              {filtered.length === 0 && (
                <div className="flex flex-col items-center gap-1 px-4 py-10 text-center">
                  <Search className="h-4 w-4 text-zinc-300" />
                  <p className="text-xs text-zinc-400">No projects found</p>
                  <p className="text-[11px] text-zinc-300">
                    Try a different search
                  </p>
                </div>
              )}
            </div>
          ) : allProjects.length === 0 ? (
            <div className="flex flex-col items-center gap-1 px-4 py-10 text-center">
              <p className="text-xs font-medium text-zinc-500">
                No projects yet
              </p>
              <p className="text-[11px] leading-relaxed text-zinc-400">
                Describe an app on the right to create your first one.
              </p>
            </div>
          ) : (
            Object.entries(grouped).map(([label, projects]) =>
              projects.length === 0 ? null : (
                <div key={label}>
                  <div className="mb-2 flex items-center gap-2 px-2">
                    <p className="text-[10px] font-semibold tracking-[0.08em] text-zinc-400 uppercase">
                      {label}
                    </p>
                    <span className="h-px flex-1 bg-zinc-100" />
                  </div>

                  <div className="space-y-0.5">
                    {projects.map((p) => (
                      <ProjectRow key={p.id} project={p} router={router} />
                    ))}
                  </div>
                </div>
              )
            )
          )}
        </div>
      </aside>

      <div
        className="relative flex flex-1 flex-col overflow-hidden bg-[#f0f0f0]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #c8c8c8 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <header className="flex items-center justify-between bg-transparent px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-zinc-900">
              Stick
            </span>
          </div>

          <div className="flex items-center gap-1">
            <UserButton className="h-9 cursor-pointer" size="icon" />
          </div>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-8 pb-12">
          <div className="w-full max-w-155 space-y-6">
            <h1 className="text-[55px] leading-[1.05] font-bold tracking-tight text-zinc-900">
              Welcome to Stick
            </h1>

            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 shadow-sm backdrop-blur-sm">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  mode === "mobile" ? "Design a mobile app" : "Design a web app"
                }
                disabled={isLoading}
                rows={4}
                className="w-full resize-none bg-transparent px-5 pt-4 pb-2 text-sm leading-relaxed text-zinc-800 placeholder:text-zinc-400 focus:outline-none disabled:opacity-50"
              />

              <div className="flex items-center justify-between px-4 pt-1 pb-3">
                <div className="flex items-center gap-1">
                  <button
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${mode === "mobile" ? "bg-zinc-100 text-zinc-800" : "text-zinc-400 hover:text-zinc-600"} `}
                    onClick={() => setMode("mobile")}
                  >
                    <Smartphone className="h-4 w-4" /> Mobile
                  </button>
                  <button
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${mode === "web" ? "bg-zinc-100 text-zinc-800" : "text-zinc-400 hover:text-zinc-600"} `}
                    onClick={() => setMode("web")}
                  >
                    <Monitor className="h-4 w-4" /> Web
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleGenerate()}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-white transition-all hover:bg-zinc-600 disabled:bg-zinc-200 disabled:text-zinc-400"
                  >
                    {isLoading ? (
                      <LoaderCircle className="h-3 w-3 animate-spin" />
                    ) : (
                      <ArrowUp className="h-3 w-3" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

const ProjectRow = ({
  project,
  router,
}: {
  project: ProjectItem
  router: ReturnType<typeof useRouter>
}) => {
  return (
    <button
      onClick={() => router.push(`/projects/${project.id}`)}
      className="group flex w-full items-center gap-3 rounded-xl border border-transparent p-2 text-left transition-all hover:border-zinc-200/80 hover:bg-zinc-50 hover:shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
    >
      <ProjectThum project={project} />

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] leading-tight font-medium text-zinc-800 transition-colors group-hover:text-zinc-950">
          {project.name}
        </p>

        <div className="mt-1 flex items-center gap-1">
          <Calendar className="h-3 w-3 text-zinc-300" />
          <span className="text-[11px] text-zinc-400">
            {formateDate(project.createdAt)}
          </span>
        </div>
      </div>

      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-300 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1" />
    </button>
  )
}

const ProjectThum = ({ project }: { project: ProjectItem }) => {
  const colors = [
    "from-blue-400 to-indigo-600",
    "from-teal-400 to-cyan-600",
    "from-violet-400 to-purple-600",
    "from-rose-400 to-pink-600",
    "from-amber-400 to-orange-500",
    "from-slate-600 to-slate-800",
  ]

  const index =
    project.name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) %
    colors.length

  return (
    <div
      className={`h-10 w-10 rounded-[10px] bg-linear-to-br ${colors[index]} flex shrink-0 items-center justify-center overflow-hidden shadow-sm ring-1 ring-zinc-900/5 transition-transform duration-200 group-hover:scale-[1.04]`}
    >
      {project.pages[0]?.code ? (
        <div className="pointer-events-none h-full w-full origin-top-left scale-[0.08]" />
      ) : (
        <div className="h-4 w-4 rounded-r-sm border border-white/30" />
      )}
    </div>
  )
}
