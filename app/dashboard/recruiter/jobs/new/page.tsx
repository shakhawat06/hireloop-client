"use client"

import { useState, type FormEvent } from "react"
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Euro,
  Globe2,
  MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { createJob } from "@/lib/actions/jobs"

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

const inputClass =
  "h-10 border-[#29292e] bg-[#232327] text-sm text-white placeholder:text-gray-500 focus-visible:ring-[#6555ff]"

const labelClass = "mb-2 block text-xs font-medium text-gray-300"

export type JobFormData = {
  title: string
  company: string
  category: string
  jobType: string
  remote: string
  location: string
  deadline: string
  minSalary: string
  maxSalary: string
  frequency: string
  responsibilities: string
  qualifications: string
}

export default function CreateJobPage() {
  const [jobType, setJobType] = useState("Full-time")
  const [remote, setRemote] = useState(false)
  const [frequency, setFrequency] = useState("per hour")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const jobData = {
      title: formData.get("title"),
      company: formData.get("company"),
      category: formData.get("category"),
      jobType,
      remote,
      location: formData.get("location"),
      deadline: formData.get("deadline"),
      minSalary: formData.get("minSalary"),
      maxSalary: formData.get("maxSalary"),
      frequency,
      responsibilities: formData.get("responsibilities"),
      qualifications: formData.get("qualifications"),
    }

    // console.log("New Job:", jobData)

    // Connect your job creation API here.
    const result = await createJob(jobData)
    console.log('created job data', result);
    
  }

  return (
    <main className="my-10 min-h-screen rounded-2xl bg-[#191919] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-5 border-b border-[#252525] pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs text-gray-500">
              Manage Jobs <span className="mx-1">&gt;</span>{" "}
              <span className="text-[#a99eff]">Create New Listing</span>
            </p>

            <h1 className="text-2xl font-semibold tracking-tight">
              Post a New Job
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              Fill in the position specifications to attract qualified talent
              across our network.
            </p>
          </div>

          <Button
            type="submit"
            form="create-job-form"
            className="h-10 bg-[#6255ff] px-5 text-xs font-semibold text-white shadow-lg shadow-[#6255ff]/20 hover:bg-[#5144e8]"
          >
            Publish Job <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <form
          id="create-job-form"
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Section 1: Basic Information */}
          <section className="rounded-xl border border-[#202023] bg-[#1b1b1e] p-5 sm:p-6">
            <SectionTitle number="1" title="Basic Information" />

            <div className="mt-6 space-y-5">
              {/* Job Title */}
              <div>
                <Label className={labelClass}>
                  Job Title <span className="text-[#8b7cff]">*</span>
                </Label>
                <Input
                  name="title"
                  required
                  placeholder="e.g. Frontend Developer"
                  // defaultValue="Frontend Developer"
                  className={inputClass}
                />
              </div>

              {/* Company and Category */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <Label className={labelClass}>
                    Company Name <span className="text-[#8b7cff]">*</span>
                  </Label>
                  <div className="relative">
                    <Building2 className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input
                      name="company"
                      required
                      placeholder="HirePulse Network"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                <div>
                  <Label className={labelClass}>
                    Job Category <span className="text-[#8b7cff]">*</span>
                  </Label>
                  <select
                    name="category"
                    required
                    defaultValue="Engineering & Tech"
                    className="h-10 w-full rounded-md border border-[#29292e] bg-[#232327] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#6555ff]"
                  >
                    <option>Engineering & Tech</option>
                    <option>Design & Creative</option>
                    <option>Marketing</option>
                    <option>Sales</option>
                    <option>Finance & Accounting</option>
                    <option>Human Resources</option>
                    <option>Customer Support</option>
                    <option>Education</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              {/* Job Type */}
              <div>
                <Label className={labelClass}>
                  Job Type <span className="text-[#8b7cff]">*</span>
                </Label>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setJobType(type)}
                      className={`h-10 rounded-lg border text-xs transition-all ${
                        jobType === type
                          ? "border-[#6255ff] bg-[#6255ff]/10 text-white"
                          : "border-[#29292e] bg-[#232327] text-gray-400 hover:border-gray-500 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Location, Compensation & Timeline */}
          <section className="rounded-xl border border-[#202023] bg-[#1b1b1e] p-5 sm:p-6">
            <SectionTitle
              number="2"
              title="Location, Compensation & Timeline"
            />

            <div className="mt-6 space-y-5">
              {/* Remote Toggle */}
              <div className="flex items-center justify-between gap-4 rounded-lg border border-[#29292e] bg-[#232327] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6255ff]/15">
                    <Globe2 className="h-4 w-4 text-[#a99eff]" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-white">
                      Remote Work Allowed (isRemote)
                    </p>
                    <p className="mt-1 text-[11px] text-gray-500">
                      Enable worldwide or distributed candidate applications
                    </p>
                  </div>
                </div>

                <Switch checked={remote} onCheckedChange={setRemote} />
              </div>

              {/* Location and Deadline */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <Label className="text-xs text-gray-300">
                      Job Location (location)
                    </Label>
                    <span className="text-[10px] text-gray-600">
                      {remote ? "Optional" : "Required"}
                    </span>
                  </div>

                  <div className="relative">
                    <MapPin className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input
                      name="location"
                      required={!remote}
                      placeholder="New York, USA"
                      defaultValue="New York, USA"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                <div>
                  <Label className={labelClass}>
                    Application Deadline (deadline)
                  </Label>
                  <div className="relative">
                    <CalendarDays className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input
                      name="deadline"
                      type="date"
                      required
                      className={`${inputClass} color-scheme:dark pl-9`}
                    />
                  </div>
                </div>
              </div>

              {/* Salary */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <Label className={labelClass}>Min Salary / Rate</Label>
                  <div className="relative">
                    <Euro className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input
                      name="minSalary"
                      type="number"
                      min="0"
                      placeholder="25"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                <div>
                  <Label className={labelClass}>Max Salary / Rate</Label>
                  <div className="relative">
                    <Euro className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input
                      name="maxSalary"
                      type="number"
                      min="0"
                      placeholder="40"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                <div>
                  <Label className={labelClass}>Frequency</Label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="h-10 w-full rounded-md border border-[#29292e] bg-[#232327] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#6555ff]"
                  >
                    <option value="per hour">per hour</option>
                    <option value="per day">per day</option>
                    <option value="per week">per week</option>
                    <option value="per month">per month</option>
                    <option value="per year">per year</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Responsibilities & Requirements */}
          <section className="rounded-xl border border-[#202023] bg-[#1b1b1e] p-5 sm:p-6">
            <SectionTitle number="3" title="Responsibilities & Requirements" />

            <div className="mt-6 space-y-5">
              <div>
                <Label className={labelClass}>
                  Key Responsibilities <span className="text-[#8b7cff]">*</span>
                </Label>
                <Textarea
                  name="responsibilities"
                  required
                  minLength={20}
                  rows={4}
                  defaultValue="Showcase your commitment to delivering exceptional user interfaces and digital experiences. You will collaborate directly with systems designers and backend engineers to craft responsive, micro-interaction rich products."
                  className="resize-y border-[#29292e] bg-[#232327] text-xs leading-relaxed text-gray-300 placeholder:text-gray-500 focus-visible:ring-[#6555ff]"
                />
              </div>

              <div>
                <Label className={labelClass}>
                  Qualifications & Requirements{" "}
                  <span className="text-[#8b7cff]">*</span>
                </Label>
                <Textarea
                  name="qualifications"
                  required
                  minLength={20}
                  rows={4}
                  defaultValue={`• 3+ years of experience with React, TypeScript, and modern state architectures\n• Solid understanding of DOM performance and component-driven designs\n• Experience partnering closely with product teams and UI/UX designers`}
                  className="resize-y border-[#29292e] bg-[#232327] text-xs leading-relaxed text-gray-300 placeholder:text-gray-500 focus-visible:ring-[#6555ff]"
                />
              </div>
            </div>
          </section>

          {/* Bottom Publish Button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              className="h-11 bg-[#6255ff] px-7 text-sm font-semibold text-white shadow-lg shadow-[#6255ff]/20 hover:bg-[#5144e8]"
            >
              Publish Job <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </main>
  )
}

function SectionTitle({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="flex items-center gap-2 text-sm font-medium text-white">
      <span className="h-1.5 w-1.5 rounded-full bg-[#7565ff]" />
      {number}. {title}
    </h2>
  )
}
