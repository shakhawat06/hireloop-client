'use client'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"
import {
  LayoutDashboard,
  LucideBriefcase,
  LucideDollarSign,
  LucideFile,
  LucidePlus,
  LucideSave,
  LucideSettings,
  LucideUser,
} from "lucide-react"
import Link from "next/link"

const menuItemsByRole = {
  seeker: [
    {
      id: "dashboard",
      name: "Dashboard",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    { id: "jobs", name: "Jobs", url: "/dashboard/jobs", icon: LucideBriefcase },
    {
      id: "savedjobs",
      name: "Saved Jobs",
      url: "/dashboard/savedjobs",
      icon: LucideSave,
    },
    {
      id: "applications",
      name: "Applications",
      url: "/dashboard/applications",
      icon: LucideFile,
    },
    {
      id: "billing",
      name: "Billing",
      url: "/dashboard/billing",
      icon: LucideDollarSign,
    },
    {
      id: "settings",
      name: "Settings",
      url: "/dashboard/settings",
      icon: LucideSettings,
    },
  ],
  recruiter: [
    {
      id: "dashboard",
      name: "Dashboard",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      id: "managejobs",
      name: "Manage Jobs",
      url: "/dashboard/recruiter/jobs",
      icon: LucideBriefcase,
    },
    {
      id: "add-job",
      name: "Add Job",
      url: "/dashboard/recruiter/jobs/new",
      icon: LucidePlus,
    },
    {
      id: "applications",
      name: "Applications",
      url: "/dashboard/applications",
      icon: LucideFile,
    },
    {
      id: "settings",
      name: "Settings",
      url: "/dashboard/settings",
      icon: LucideSettings,
    },
  ],
  admin: [
    {
      id: "dashboard",
      name: "Dashboard",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    { id: "users", name: "Users", url: "/dashboard/users", icon: LucideUser },
    {
      id: "companies",
      name: "Companies",
      url: "/dashboard/companies",
      icon: LucideBriefcase,
    },
    {
      id: "payments",
      name: "Payments",
      url: "/dashboard/payments",
      icon: LucideDollarSign,
    },
    {
      id: "settings",
      name: "Settings",
      url: "/dashboard/settings",
      icon: LucideSettings,
    },
  ],
}

export function DashboardSidebar() {
  const { data: session, isPending } = useSession()
  const role = session?.user?.role || "seeker"

  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
        <SidebarGroup>
          <SidebarMenu>
            {menuItemsByRole[role].map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton render={<Link href={item.url} />}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}
