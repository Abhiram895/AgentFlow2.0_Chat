import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { BarChart3, Bot, Home, MessageSquare, Plus } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

export function Navigation() {
  const location = useLocation()
  
  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
      <GlassCard className="px-6 py-3">
        <div className="flex items-center gap-1">
          <Link to="/">
            <Button 
              variant={isActive('/') ? 'default' : 'ghost'} 
              size="sm"
              className="gap-2"
            >
              <Home className="h-4 w-4" />
              Home
            </Button>
          </Link>
          
          <Link to="/agents">
            <Button 
              variant={isActive('/agents') ? 'default' : 'ghost'} 
              size="sm"
              className="gap-2"
            >
              <Bot className="h-4 w-4" />
              Agents
            </Button>
          </Link>
          
          <Link to="/chat">
            <Button 
              variant={isActive('/chat') ? 'default' : 'ghost'} 
              size="sm"
              className="gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              Chat
            </Button>
          </Link>
          
          <Link to="/create">
            <Button 
              variant={isActive('/create') ? 'default' : 'ghost'} 
              size="sm"
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Create
            </Button>
          </Link>
          
          <Link to="/observability">
            <Button 
              variant={isActive('/observability') ? 'default' : 'ghost'} 
              size="sm"
              className="gap-2"
            >
              <BarChart3 className="h-4 w-4" />
              Analytics
            </Button>
          </Link>
        </div>
      </GlassCard>
    </nav>
  )
}