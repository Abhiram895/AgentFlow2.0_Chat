import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Bot, Code, MessageSquare, Plus, Search, Settings, Star, Users, Zap } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

const agents = [
  {
    id: 1,
    name: "Code Assistant",
    description: "Advanced programming help with debugging, code reviews, and best practices",
    category: "Development",
    rating: 4.8,
    users: "1.2k",
    tags: ["Programming", "Debugging", "Code Review"],
    color: "from-blue-500 to-blue-600",
    status: "active"
  },
  {
    id: 2,
    name: "Writing Coach",
    description: "Professional writing assistance for content creation and editing",
    category: "Content",
    rating: 4.9,
    users: "890",
    tags: ["Writing", "Grammar", "Content"],
    color: "from-green-500 to-green-600",
    status: "active"
  },
  {
    id: 3,
    name: "Data Analyst",
    description: "Comprehensive data analysis, visualization, and reporting tools",
    category: "Analytics",
    rating: 4.7,
    users: "756",
    tags: ["Data", "Analytics", "Reports"],
    color: "from-purple-500 to-purple-600",
    status: "active"
  },
  {
    id: 4,
    name: "Customer Support",
    description: "Intelligent customer service automation and query resolution",
    category: "Business",
    rating: 4.6,
    users: "623",
    tags: ["Support", "Customer Service", "Automation"],
    color: "from-orange-500 to-orange-600",
    status: "active"
  },
  {
    id: 5,
    name: "Research Assistant",
    description: "Academic and market research with source verification",
    category: "Research",
    rating: 4.8,
    users: "445",
    tags: ["Research", "Academic", "Citations"],
    color: "from-indigo-500 to-indigo-600",
    status: "draft"
  },
  {
    id: 6,
    name: "Social Media Manager",
    description: "Content planning, scheduling, and engagement optimization",
    category: "Marketing",
    rating: 4.5,
    users: "334",
    tags: ["Social Media", "Marketing", "Content"],
    color: "from-pink-500 to-pink-600",
    status: "active"
  }
]

const categories = ["All", "Development", "Content", "Analytics", "Business", "Research", "Marketing"]

export default function Agents() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [devMode, setDevMode] = useState(false)

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === "All" || agent.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Your AI Agents
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover, configure, and manage your collection of AI agents
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <GlassCard className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search agents, descriptions, or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-transparent border-glass-border"
                  />
                </div>
                
                 <div className="flex gap-2 flex-wrap">
                   {categories.map((category) => (
                     <Button
                       key={category}
                       variant={selectedCategory === category ? "default" : "glass"}
                       size="sm"
                       onClick={() => setSelectedCategory(category)}
                     >
                       {category}
                     </Button>
                   ))}
                 </div>

                 <div className="flex items-center gap-4">
                   <div className="flex items-center space-x-2">
                     <Switch
                       id="dev-mode"
                       checked={devMode}
                       onCheckedChange={setDevMode}
                     />
                     <Label htmlFor="dev-mode" className="flex items-center gap-2 text-sm">
                       <Code className="h-4 w-4" />
                       Dev Mode
                     </Label>
                   </div>
                   
                   <Link to="/create">
                     <Button variant="hero" className="gap-2">
                       <Plus className="h-4 w-4" />
                       Create Agent
                     </Button>
                   </Link>
                 </div>
              </div>
            </GlassCard>
          </div>

          {/* Agents Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <GlassCard key={agent.id} variant="elevated" className="p-6 cursor-pointer hover:scale-105 transition-all duration-300">
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center shadow-glow`}>
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge variant={agent.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                        {agent.status}
                      </Badge>
                     {devMode ? (
                       <Link to="/create">
                         <Button variant="ghost" size="sm">
                           <Settings className="h-4 w-4" />
                         </Button>
                       </Link>
                     ) : (
                       <Button variant="ghost" size="sm">
                         <Settings className="h-4 w-4" />
                       </Button>
                     )}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-2">{agent.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {agent.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {agent.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {agent.rating}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {agent.users}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-primary">
                      <Zap className="h-3 w-3" />
                      Ready
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link to="/chat" className="flex-1">
                      <Button variant="hero" className="w-full gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Chat
                      </Button>
                    </Link>
                     {devMode ? (
                       <Link to="/create">
                         <Button variant="glass" size="sm">
                           <Settings className="h-4 w-4" />
                         </Button>
                       </Link>
                     ) : (
                       <Button variant="glass" size="sm">
                         <Settings className="h-4 w-4" />
                       </Button>
                     )}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {filteredAgents.length === 0 && (
            <div className="text-center py-12">
              <GlassCard className="p-12 max-w-md mx-auto">
                <Bot className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No agents found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or create a new agent
                </p>
                <Link to="/create">
                  <Button variant="hero" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create New Agent
                  </Button>
                </Link>
              </GlassCard>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}