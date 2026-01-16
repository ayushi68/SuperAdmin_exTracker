import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Banknote,
  CreditCard,
  Users,
  Menu,
  X,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useUser, useLogout } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LayoutShellProps {
  children: React.ReactNode;
}

export function LayoutShell({ children }: LayoutShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { data: user } = useUser();
  const logoutMutation = useLogout();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Ad Revenue", href: "/ad-revenue", icon: Banknote },
    { name: "Subscription", href: "/subscription", icon: CreditCard },
    { name: "Users", href: "/users", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0E0D24] text-white/95 border-b p-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <img src="/extract_logo.jfif" alt="Logo" className="h-8 w-auto" />
          <span className="font-semibold">ExTrack</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="p-2 rounded-md bg-white/6 text-white/90"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button
            className="p-2 rounded-md bg-white/6 text-white/90"
            onClick={() => logoutMutation.mutate()}
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
      {/* Mobile Header */}
      {/* <div className="md:hidden bg-card border-b p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold font-display">
            A
          </div>
          <span className="font-bold text-lg font-display">AdminPanel</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </div> */}

      {/* Sidebar Navigation */}
      <aside
        className={cn(
          "inset-y-0 left-0 w-64 bg-[#0E0D24] text-white flex flex-col transition-transform duration-200 ease-in-out rounded-r-2xl shadow-xl fixed z-40 h-full",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0  md:relative md:h-auto"
        )}
      >
        {/* Logo */}
        <div className="flex flex-row items-center justify-center py-4 border-b border-white/10">
          <img src="/extract_logo.jfif" alt="Logo" className="h-10 w-auto" />
          <span className="mt-2 text-lg font-semibold tracking-wide">
            ExTrack
          </span>
        </div>

        {/* Section label */}
        <div className="px-6 py-3 text-[11px] tracking-wider text-white/40 uppercase">
          Dashboard
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-2 px-3">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-2 py-1 pl-2 pr-5 transition-all h-12",
                  isActive
                    ? "bg-[#E8ECFF] text-[#6C63FF] rounded-l-full rounded-r-2xl -mr-3 md:-mr-4"
                    : "text-white/50 hover:text-white hover:bg-white/5 rounded-xl"
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-center h-7 w-7 rounded-full",
                    isActive
                      ? "bg-[#6C63FF] text-white shadow h-8 w-8"
                      : "text-white/40"
                  )}
                >
                  <item.icon size={14} />
                </div>

                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile / Sign out (bottom) */}
        <div className="mt-auto border-t border-white/8 px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border border-white/6">
                <AvatarFallback className="bg-white/6 text-white font-bold">{(user?.data?.name || "A").charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-semibold truncate w-36">{user?.data?.name || "Admin"}</span>
                <span className="text-xs text-white/60 truncate w-36">{user?.data?.email || "admin@example.com"}</span>
              </div>
            </div>

            <div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-white/80">
                    <LogOut className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive cursor-pointer"
                    onClick={() => logoutMutation.mutate()}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#E8ECFF]">
        <div className="mx-auto max-w-6xl space-y-8">{children}</div>
      </main>

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
