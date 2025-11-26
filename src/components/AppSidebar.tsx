import { useState } from "react";
import { MessageSquare, Plus, Settings, User, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  useSidebar
} from "@/components/ui/sidebar";

interface ChatSession {
  id: string;
  title: string;
  date: string;
}

const mockChatSessions: ChatSession[] = [
  { id: "1", title: "Análise PETR4 vs. VALE3", date: "Hoje" },
  { id: "2", title: "ETFs de Tecnologia 2024", date: "Ontem" },
  { id: "3", title: "Bitcoin Price Prediction", date: "2 dias atrás" },
  { id: "4", title: "Dividend Aristocrats Analysis", date: "3 dias atrás" },
  { id: "5", title: "NVDA Fundamentals Review", date: "1 semana atrás" },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <Sidebar className="border-r border-sidebar-border bg-sidebar" collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">α</span>
          </div>
          {!collapsed && (
            <h1 className="text-lg font-semibold text-sidebar-foreground">
              Alpha Advisor
            </h1>
          )}
        </div>
        <Button 
          className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
          size={collapsed ? "icon" : "default"}
        >
          <Plus className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Novo Chat</span>}
        </Button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Conversas Recentes
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mockChatSessions.map((session) => (
                <SidebarMenuItem key={session.id}>
                  <SidebarMenuButton 
                    className="group hover:bg-sidebar-accent transition-smooth"
                    asChild
                  >
                    <div className="flex items-center gap-3 p-2 cursor-pointer">
                      <MessageSquare className="h-4 w-4 text-sidebar-foreground/70" />
                      {!collapsed && (
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-sidebar-foreground truncate">
                            {session.title}
                          </p>
                          <p className="text-xs text-sidebar-foreground/60">
                            {session.date}
                          </p>
                        </div>
                      )}
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="space-y-4">
          {/* Theme Toggle */}
          <div className="flex items-center gap-3">
            <Sun className="h-4 w-4 text-sidebar-foreground/70" />
            {!collapsed && (
              <>
                <Switch 
                  checked={isDarkMode}
                  onCheckedChange={toggleTheme}
                  className="data-[state=checked]:bg-primary"
                />
                <Moon className="h-4 w-4 text-sidebar-foreground/70" />
              </>
            )}
          </div>

          {/* Settings */}
          <Button 
            variant="ghost" 
            size={collapsed ? "icon" : "default"}
            className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <Settings className="h-4 w-4" />
            {!collapsed && <span className="ml-2">Configurações</span>}
          </Button>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary text-primary-foreground">
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground">
                  João Silva
                </p>
                <p className="text-xs text-sidebar-foreground/60 truncate">
                  joao@email.com
                </p>
              </div>
            )}
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}