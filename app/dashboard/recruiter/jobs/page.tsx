
"use client";

import { useState } from "react";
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
  BriefcaseBusiness,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Job {
  id: number;
  title: string;
  department: string;
  company: string;
  location: string;
  remote?: boolean;
  type: string;
  salary: string;
  applicants: number;
  status: "Active" | "Expired";
  deadline: string;
  posted: string;
  icon: React.ElementType;
  color: string;
}

const initialJobs: Job[] = [
  {
    id: 1,
    title: "Frontend Developer",
    department: "Engineering",
    company: "HirePulse Network",
    location: "New York, USA",
    remote: true,
    type: "Full-time",
    salary: "€25 – €40 / hr",
    applicants: 34,
    status: "Active",
    deadline: "May 30, 2025",
    posted: "Posted 4d ago",
    icon: Code2,
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    id: 2,
    title: "Senior Product Designer",
    department: "Design",
    company: "HirePulse Labs",
    location: "London, UK (Hybrid)",
    type: "Full-time",
    salary: "€90k – €115k / yr",
    applicants: 19,
    status: "Active",
    deadline: "Jun 14, 2025",
    posted: "Posted 1w ago",
    icon: Palette,
    color: "text-orange-500 bg-orange-500/10",
  },
  {
    id: 3,
    title: "DevOps Specialist",
    department: "Infrastructure",
    company: "HirePulse Platform",
    location: "Berlin, Germany",
    type: "Full-time",
    salary: "€95k – €120k / yr",
    applicants: 12,
    status: "Active",
    deadline: "Jun 30, 2025",
    posted: "Posted 2w ago",
    icon: CloudCog,
    color: "text-cyan-500 bg-cyan-500/10",
  },
  {
    id: 4,
    title: "Product Marketing Lead",
    department: "Marketing",
    company: "HirePulse Network",
    location: "Remote (EU/US)",
    remote: true,
    type: "Full-time",
    salary: "€80k – €105k / yr",
    applicants: 27,
    status: "Active",
    deadline: "Jul 15, 2025",
    posted: "Posted 5d ago",
    icon: Megaphone,
    color: "text-purple-400 bg-purple-500/10",
  },
  {
    id: 5,
    title: "QA Automation Engineer",
    department: "Quality",
    company: "HirePulse Platform",
    location: "Dublin, Ireland (Hybrid)",
    type: "Part-time",
    salary: "€35 – €50 / hr",
    applicants: 8,
    status: "Expired",
    deadline: "May 01, 2025",
    posted: "Closed",
    icon: BadgeCheck,
    color: "text-indigo-400 bg-indigo-500/10",
  },
];

export default function Jobs() {
  const [jobs, setJobs] = useState(initialJobs);

  const handleDelete = (id: number) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const handleUpdate = (job: Job) => {
    // Open your edit job dialog here
    console.log("Update job:", job);
  };

  const handleCreate = () => {
    // Navigate to your create job page
    window.location.href = "/dashboard/jobs/create";
  };

  return (
    <div className="min-h-screen bg-[#121212] p-4 text-white md:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
            <span>Manage Jobs</span>
            <span>&gt;</span>
            <span className="text-indigo-300">
              Job Listings & Postings
            </span>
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
          onClick={handleCreate}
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
                <TableHead className="h-11 pl-5 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Job Title & Dept
                </TableHead>

                <TableHead className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Company & Location
                </TableHead>

                <TableHead className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Type
                </TableHead>

                <TableHead className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Compensation
                </TableHead>

                <TableHead className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Applicants
                </TableHead>

                <TableHead className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Status
                </TableHead>

                <TableHead className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Deadline
                </TableHead>

                <TableHead className="pr-5 text-right text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {jobs.map((job) => {
                const Icon = job.icon;

                return (
                  <TableRow
                    key={job.id}
                    className="border-b border-[#292929] transition-colors hover:bg-[#1c1c1c]"
                  >
                    {/* Job title */}
                    <TableCell className="py-4 pl-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${job.color}`}
                        >
                          <Icon className="size-5" />
                        </div>

                        <div>
                          <p className="whitespace-nowrap text-[13px] font-medium text-zinc-100">
                            {job.title}
                          </p>

                          <p className={`mt-1 text-[11px] ${job.color.split(" ")[0]}`}>
                            {job.department}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Company and location */}
                    <TableCell>
                      <div className="space-y-1">
                        <p className="whitespace-nowrap text-xs font-medium text-zinc-200">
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
                        className="whitespace-nowrap rounded-full border-0 bg-[#242424] px-3 py-1 text-[10px] font-normal text-zinc-300"
                      >
                        {job.type}
                      </Badge>
                    </TableCell>

                    {/* Compensation */}
                    <TableCell>
                      <span className="whitespace-nowrap text-xs text-zinc-200">
                        {job.salary}
                      </span>
                    </TableCell>

                    {/* Applicants */}
                    <TableCell>
                      <button className="flex items-center gap-1.5 whitespace-nowrap text-xs text-indigo-300 transition-colors hover:text-indigo-200">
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
                        <p className="text-xs text-zinc-200">
                          {job.deadline}
                        </p>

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
                          onClick={() => handleUpdate(job)}
                          className="h-7 gap-1.5 rounded-md bg-indigo-500/20 px-2.5 text-[10px] text-indigo-300 hover:bg-indigo-500/30 hover:text-indigo-200"
                        >
                          <Pencil className="size-3.5" />
                          Update
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(job.id)}
                          className="size-7 rounded-md bg-[#242424] text-zinc-400 hover:bg-red-500/20 hover:text-red-400"
                        >
                          <Trash2 className="size-4" />
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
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
                            <DropdownMenuItem
                              onClick={() => handleUpdate(job)}
                            >
                              <Pencil className="mr-2 size-4" />
                              Edit Job
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() => handleDelete(job.id)}
                              className="text-red-400 focus:text-red-400"
                            >
                              <Trash2 className="mr-2 size-4" />
                              Delete Job
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                );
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
  );
}
