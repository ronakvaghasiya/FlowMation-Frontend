import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Icons
import { 
  LayoutDashboard, Settings, LogOut, Menu, X,
  MailPlus, FileText, ListTodo, Users, BellRing, BarChart2
} from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
}

type NavItem = {
  icon: React.ReactNode;
  label: string;
  href: string;
};

export default function AppLayout({ children }: AppLayoutProps) {
  const { user, logoutMutation } = useAuth();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const handleLogout = () => {
    logoutMutation.mutate();
  };
  
  const getInitials = (name: string = user?.username || '') => {
    return name.substring(0, 2).toUpperCase();
  };
  
  const getFullName = () => {
    return user?.fullName || user?.username || '';
  };
  
  // Handle closing sidebar on mobile when a link is clicked
  const handleNavClick = () => {
    if (window.innerWidth < 1024) { // lg breakpoint
      setSidebarOpen(false);
    }
  };
  
  // Navigation items
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="h-5 w-5" />, label: "Dashboard", href: "/" },
    { icon: <MailPlus className="h-5 w-5" />, label: "Campaigns", href: "/campaigns" },
    { icon: <FileText className="h-5 w-5" />, label: "Templates", href: "/templates" },
    { icon: <ListTodo className="h-5 w-5" />, label: "Tasks", href: "/tasks" },
    { icon: <BarChart2 className="h-5 w-5" />, label: "Analytics", href: "/analytics" },
    { icon: <Users className="h-5 w-5" />, label: "Profile", href: "/profile" },
    { icon: <Settings className="h-5 w-5" />, label: "Settings", href: "/settings" },
  ];
  
  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      {/* Mobile top nav */}
      <header className="sticky top-0 z-40 lg:hidden flex items-center justify-between p-4 border-b bg-background shadow-sm">
        <Link href="/">
          <div className="text-xl font-bold bg-gradient-to-r from-primary to-[#9333EA] bg-clip-text text-transparent cursor-pointer">
            FlowMation
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8 md:hidden">
            <AvatarFallback className="bg-primary/10 text-primary text-xs">
              {getInitials()}
            </AvatarFallback>
          </Avatar>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>
      
      {/* Backdrop for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-[280px] bg-background border-r transform transition-transform duration-200 ease-in-out overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-muted-foreground/20",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 border-b">
          <Link href="/">
            <div className="block cursor-pointer">
              <div className="text-2xl font-bold bg-gradient-to-r from-primary to-[#9333EA] bg-clip-text text-transparent">
                FlowMation
              </div>
              <div className="text-sm text-muted-foreground">Smart workflow automation</div>
            </div>
          </Link>
        </div>
        
        <div className="px-3 py-4">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={handleNavClick}
              >
                <div className={cn(
                  "flex items-center px-4 py-3 text-sm rounded-lg hover:bg-muted transition-colors cursor-pointer",
                  location === item.href || location.startsWith(`${item.href}/`) 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-muted-foreground"
                )}>
                  <span className="mr-3 flex-shrink-0">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              </Link>
            ))}
          </nav>
        </div>
        
        {/* User profile and logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-background">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Avatar>
                <AvatarFallback className="bg-primary/10 text-primary">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              <div className="ml-3 overflow-hidden">
                <p className="text-sm font-medium truncate">{getFullName()}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/settings">
              <Button variant="outline" size="sm" className="h-9 w-full">
                <Settings className="h-4 w-4 mr-2" /> 
                <span>Settings</span>
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="sm"
              className="h-9"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
            >
              <LogOut className="h-4 w-4 mr-2" /> 
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <main className="flex-1 lg:ml-[280px] p-4 sm:p-6">
        <div className="mx-auto max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
}