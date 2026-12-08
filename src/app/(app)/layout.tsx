import { Suspense } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { ModeToggle } from "@/components/mode-toggle"
import { NavUserSkeleton } from "@/components/nav-user"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"

import { RequireSession } from "./require-session"
import { UserMenu } from "./user-menu"

function PageSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full" />
    </div>
  )
}

/**
 * The signed-in app shell: shadcn Sidebar, header and user menu.
 * Pages under (app) render inside <main> and can assume a signed-in user.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar
        footer={
          <Suspense fallback={<NavUserSkeleton />}>
            <UserMenu />
          </Suspense>
        }
      />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          <div className="flex-1" />
          <ModeToggle />
        </header>
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
          <Suspense fallback={<PageSkeleton />}>
            <RequireSession>{children}</RequireSession>
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
