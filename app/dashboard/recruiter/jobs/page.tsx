import {
  Plus,
  Code2,
  Globe,
  MapPin,
  Users,
  Pencil,
  Trash2,
  MoreVertical,
  Palette,
  CloudCog,
  Megaphone,
  BadgeCheck,
} from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getJobs } from "@/lib/api/jobs"
import { DeleteJobDialog } from "@/app/components/DeleteJobDialog"

interface Job {
  id: number
  title: string
  department: string
  company: string
  location: string
  remote?: boolean
  type: string
  salary: string
  applicants: number
  status: "Active" | "Expired"
  deadline: string
  posted: string
  icon: React.ElementType
  color: string
}


export default async function Jobs() {
  
  const jobs = await getJobs()
  

  const handleDelete = (id: number) => {
    // setJobs((prev) => prev.filter((job) => job.id !== id))
  }

  const handleUpdate = (job: Job) => {
    // Open your edit job dialog here
    console.log("Update job:", job)
  }

  // const handleCreate = () => {
  //   window.location.href = "/dashboard/jobs/create"
  // }

  return (
    <div className="min-h-screen bg-[#121212] p-4 text-white md:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
            <span>Manage Jobs</span>
            <span>&gt;</span>
            <span className="text-indigo-300">Job Listings & Postings</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight md:text-[28px]">
            Manage Job Posts
          </h1>

          <p className="mt-1 text-sm text-zinc-400">
            Review live listings, monitor applicants, and update job details
            across your organization.
          </p>
        </div>

        <Button
          className="bg-indigo-600 text-white hover:bg-indigo-700"
        >
          <Plus className="mr-1 size-4" />
          New Job Post
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#292929] bg-[#151515]">
        <div className="w-full overflow-x-auto">
          <Table className="min-w-1150px">
            <TableHeader>
              <TableRow className="border-b border-[#292929] bg-[#101010] hover:bg-[#101010]">
                <TableHead className="h-11 pl-5 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Job Title & Dept
                </TableHead>

                <TableHead className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Company & Location
                </TableHead>

                <TableHead className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Type
                </TableHead>

                <TableHead className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Compensation
                </TableHead>

                <TableHead className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Applicants
                </TableHead>

                <TableHead className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Status
                </TableHead>

                <TableHead className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Deadline
                </TableHead>

                <TableHead className="pr-5 text-right text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {jobs.map((job) => {
                // const Icon = job.icon
                // const Icon = job

                return (
                  <TableRow
                    key={job._id}
                    className="border-b border-[#292929] transition-colors hover:bg-[#1c1c1c]"
                  >
                    {/* Job title */}
                    <TableCell className="py-4 pl-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${job.color}`}
                        >
                          {/* <Icon className="size-5" /> */}
                          {job.title.charAt(0)}
                        </div>

                        <div>
                          <p className="text-[13px] font-medium whitespace-nowrap text-zinc-100">
                            {job.title}
                          </p>

                          <p
                            className={`mt-1 text-[11px] ${job.color.split(" ")[0]}`}
                          >
                            {job.department}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Company and location */}
                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-xs font-medium whitespace-nowrap text-zinc-200">
                          {job.company}
                        </p>

                        <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                          {job.remote ? (
                            <Globe className="size-4 shrink-0" />
                          ) : (
                            <MapPin className="size-4 shrink-0" />
                          )}

                          <span className="whitespace-nowrap">
                            {job.remote
                              ? `Remote (${job.location.includes("Remote") ? "EU/US" : "New York, USA"})`
                              : job.location}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Type */}
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="rounded-full border-0 bg-[#242424] px-3 py-1 text-[10px] font-normal whitespace-nowrap text-zinc-300"
                      >
                        {job.type}
                      </Badge>
                    </TableCell>

                    {/* Compensation */}
                    <TableCell>
                      <span className="text-xs whitespace-nowrap text-zinc-200">
                        {job.salary}
                      </span>
                    </TableCell>

                    {/* Applicants */}
                    <TableCell>
                      <button className="flex items-center gap-1.5 text-xs whitespace-nowrap text-indigo-300 transition-colors hover:text-indigo-200">
                        <Users className="size-4" />
                        {job.applicants} Candidates
                      </button>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        className={`rounded-full border-0 px-3 py-1 text-[10px] font-medium ${
                          job.status === "Active"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-zinc-700/40 text-zinc-400"
                        }`}
                      >
                        <span
                          className={`mr-1.5 size-1.5 rounded-full ${
                            job.status === "Active"
                              ? "bg-emerald-400"
                              : "bg-zinc-500"
                          }`}
                        />
                        {job.status}
                      </Badge>
                    </TableCell>

                    {/* Deadline */}
                    <TableCell>
                      <div className="whitespace-nowrap">
                        <p className="text-xs text-zinc-200">{job.deadline}</p>

                        <p className="mt-1 text-[10px] text-zinc-500">
                          {job.posted}
                        </p>
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-5">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 gap-1.5 rounded-md bg-indigo-500/20 px-2.5 text-[10px] text-indigo-300 hover:bg-indigo-500/30 hover:text-indigo-200"
                        >
                          <Pencil className="size-3.5" />
                          Update
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-7 rounded-md bg-[#242424] text-zinc-400 hover:bg-red-500/20 hover:text-red-400"
                        >
                          <DeleteJobDialog job={job} />
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-7 text-zinc-400 hover:bg-[#292929] hover:text-white"
                            >
                              <MoreVertical className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent
                            align="end"
                            className="border-[#333] bg-[#1c1c1c] text-white"
                          >
                            <DropdownMenuItem >
                              <Pencil className="mr-2 size-4" />
                              Edit Job
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              className="text-red-400 focus:text-red-400"
                            >
                              <DeleteJobDialog job={job} />
                              Delete Job
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}

              {jobs.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="h-32 text-center text-sm text-zinc-400"
                  >
                    No job posts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
