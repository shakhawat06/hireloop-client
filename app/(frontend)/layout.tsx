import { Navbar } from "@/components/shared/navbar"
import React from "react"

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <div>
      <Navbar />
      {children}
    </div>
  )
}

export default layout
