'use client'

import { useMemo, useState } from "react"
import {
  Search,
  Bookmark,
  Wallet,
  Clock,
  Zap,
  Layers,
  Flame,
  BriefcaseBusiness,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const jobs = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "TechFlow Systems",
    location: "San Francisco, CA (Remote)",
    salary: "$140k - $180k",
    type: "Full-time",
    level: "",
    easyApply: true,
    hot: false,
    logo: "T",
    color: "text-emerald-400",
  },
  {
    id: 2,
    title: "Lead Frontend Engineer",
    company: "FinGrid Solutions",
    location: "New York, NY",
    salary: "$165k - $210k",
    type: "Hybrid",
    level: "",
    easyApply: false,
    hot: false,
    logo: "F",
    color: "text-blue-400",
  },
  {
    id: 3,
    title: "UX Researcher",
    company: "CreativeStudio",
    location: "Austin, TX",
    salary: "$110k - $145k",
    type: "Contract",
    level: "",
    easyApply: false,
    hot: false,
    logo: "C",
    color: "text-amber-400",
  },
  {
    id: 4,
    title: "Machine Learning Engineer",
    company: "HealthAI Corp",
    location: "Boston, MA (Remote)",
    salary: "$180k - $250k",
    type: "Senior",
    level: "Senior",
    easyApply: false,
    hot: true,
    logo: "H",
    color: "text-cyan-400",
  },
  {
    id: 5,
    title: "Frontend Developer",
    company: "PixelWorks",
    location: "Remote",
    salary: "$100k - $140k",
    type: "Full-time",
    level: "Mid-level",
    easyApply: true,
    hot: false,
    logo: "P",
    color: "text-purple-400",
  },
  {
    id: 6,
    title: "Backend Developer",
    company: "CloudTech",
    location: "Chicago, IL",
    salary: "$120k - $160k",
    type: "Freelance",
    level: "Mid-level",
    easyApply: false,
    hot: false,
    logo: "C",
    color: "text-orange-400",
  },
]

const filterOptions = [
  { label: "Full-time", count: "1.2k" },
  { label: "Contract", count: "432" },
  { label: "Freelance", count: "156" },
]

export default function BrowseJobsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const [search, setSearch] = useState("")
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Full-time"])
  const [sort, setSort] = useState("recent")
  const [bookmarks, setBookmarks] = useState<number[]>([])

  // const search = await searchParams
  // const urlSearch = new URLSearchParams(search as Record<string, string>)
  // const query = urlSearch.toString()

  // const jobs = await getJobs(query)

  const filteredJobs = useMemo(() => {
    let result = jobs.filter((job) => {
      const keyword = search.toLowerCase()

      const matchesSearch =
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword) ||
        job.location.toLowerCase().includes(keyword)

      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(job.type)

      return matchesSearch && matchesType
    })

    if (sort === "title") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title))
    }

    if (sort === "salary") {
      result = [...result].sort((a, b) => {
        const salaryA = Number(a.salary.match(/\d+/)?.[0] || 0)
        const salaryB = Number(b.salary.match(/\d+/)?.[0] || 0)
        return salaryB - salaryA
      })
    }

    return result
  }, [search, selectedTypes, sort])

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    )
  }

  const toggleBookmark = (id: number) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <main className="min-h-screen bg-[#09090b] p-4 text-white md:p-6">
      {/* Search Bar */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-[#242428] bg-[#141416] p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title, keywords..."
            className="h-10 border-[#29292e] bg-[#1b1b1f] pl-9 text-sm text-white placeholder:text-gray-500 focus-visible:ring-orange-500"
          />
        </div>

        <Button className="h-10 bg-white px-6 text-black hover:bg-gray-200">
          Search Jobs
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[198px_1fr]">
        {/* Sidebar Filters */}
        <aside>
          <Card className="border-[#252529] bg-[#141416] text-white">
            <CardContent className="p-4">
              <h2 className="mb-5 text-base font-semibold">Filters</h2>

              <h3 className="mb-4 text-sm font-medium">Job Type</h3>

              <div className="space-y-3">
                {filterOptions.map((option) => (
                  <label
                    key={option.label}
                    className="flex cursor-pointer items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={selectedTypes.includes(option.label)}
                        onCheckedChange={() => toggleType(option.label)}
                        className="h-3.5 w-3.5 border-[#303036] data-[state=checked]:border-orange-500 data-[state=checked]:bg-orange-500"
                      />

                      <span className="text-xs text-gray-400">
                        {option.label}
                      </span>
                    </div>

                    <span className="text-[10px] text-gray-500">
                      {option.count}
                    </span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Job Results */}
        <section>
          {/* Results Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold">
              Found{" "}
              <span className="text-white">
                {filteredJobs.length === jobs.length
                  ? "1,248"
                  : filteredJobs.length}
              </span>{" "}
              Professional Jobs
            </h2>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-500">Sort by:</span>

              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-8 w-28 border-[#29292e] bg-[#141416] text-xs text-white">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent className="border-[#29292e] bg-[#18181b] text-white">
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="salary">Highest Salary</SelectItem>
                  <SelectItem value="title">Job Title</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Job Cards */}
          <div className="space-y-2">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card
                  key={job.id}
                  className="group border-[#252529] bg-[#141416] text-white transition-colors hover:border-[#3a3a40]"
                >
                  <CardContent className="flex gap-3 p-4">
                    {/* Company Logo */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#303036] bg-[#202024]">
                      <span className={`text-xl font-bold ${job.color}`}>
                        {job.logo}
                      </span>
                    </div>

                    {/* Job Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-gray-100">
                            {job.title}
                          </h3>

                          <p className="mt-1 truncate text-xs text-gray-500">
                            {job.company} • {job.location}
                          </p>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleBookmark(job.id)}
                          className="h-7 w-7 shrink-0 text-gray-400 hover:bg-[#242428] hover:text-white"
                          aria-label="Bookmark job"
                        >
                          <Bookmark
                            className={`h-4 w-4 ${
                              bookmarks.includes(job.id)
                                ? "fill-orange-500 text-orange-500"
                                : ""
                            }`}
                          />
                        </Button>
                      </div>

                      {/* Job Badges */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className="gap-1 border-[#303036] bg-[#1b1b1f] text-[10px] font-normal text-gray-300"
                        >
                          <Wallet className="h-3 w-3" />
                          {job.salary}
                        </Badge>

                        <Badge
                          variant="outline"
                          className="gap-1 border-[#303036] bg-[#1b1b1f] text-[10px] font-normal text-gray-300"
                        >
                          {job.type === "Hybrid" ? (
                            <Layers className="h-3 w-3" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                          {job.type}
                        </Badge>

                        {job.easyApply && (
                          <Badge className="gap-1 border border-emerald-900 bg-emerald-950/60 text-[10px] font-normal text-emerald-400 hover:bg-emerald-950/60">
                            <Zap className="h-3 w-3" />
                            Easy Apply
                          </Badge>
                        )}

                        {job.hot && (
                          <Badge className="gap-1 border border-amber-900 bg-amber-950/50 text-[10px] font-normal text-amber-400 hover:bg-amber-950/50">
                            <Flame className="h-3 w-3" />
                            Hot Job
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="rounded-xl border border-[#252529] bg-[#141416] py-16 text-center">
                <BriefcaseBusiness className="mx-auto mb-3 h-8 w-8 text-gray-500" />
                <h3 className="text-sm font-semibold">No jobs found</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
