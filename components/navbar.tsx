import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { UserButton } from "@daveyplate/better-auth-ui"

interface NavbarProps {
  projectName: string
  status: string
  currentStep: string | null
}

export default function Navbar({
  projectName,
  status,
  currentStep,
}: NavbarProps) {
  const isGenerating = status === "ANALYZING" || status === "GENERATING"

  return (
    <div className="absolute top-0 right-0 left-0 z-50 flex items-center justify-between border-b border-zinc-200/70 bg-white/80 px-4 py-2.5 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <Link
          href="/projects/new"
          aria-label="Back to all projects"
          title="Back to all projects"
          className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>

        <button className="text-sm font-semibold text-zinc-800 transition-colors hover:text-zinc-500">
          {projectName}
        </button>
      </div>

      {isGenerating && (
        <div className="flex items-center gap-2 text-zinc-400">
          <Loader2 className="h-3 w-3 animate-spin" />
          <span className="text-xs font-medium">
            {currentStep ?? "Generating screen..."}
          </span>
        </div>
      )}

      <div className="flex items-center gap-2">
        <UserButton className="h-9 cursor-pointer" size="icon" />
      </div>
    </div>
  )
}