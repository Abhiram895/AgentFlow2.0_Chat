import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Input } from "@/components/ui/input"
import { Bot, MessageSquare, Plus, Sparkles, Users, Zap } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

const recommendedAgents = [
  {
    id: 1,
    name: "Code Assistant",
    description: "Help with programming, debugging, and code reviews",
    icon: Bot,
    color: "from-blue-500 to-blue-600",
    usage: "1.2k users"
  },
  {
    id: 2,
    name: "Writing Coach",
    description: "Improve your writing, grammar, and storytelling",
    icon: MessageSquare,
    color: "from-green-500 to-green-600",
    usage: "890 users"
  },
  {
    id: 3,
    name: "Data Analyst",
    description: "Analyze data, create insights, and generate reports",
    icon: Sparkles,
    color: "from-purple-500 to-purple-600",
    usage: "756 users"
  },
]

export default function Landing() {
  const [userInput, setUserInput] = useState("")

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="relative pt-24 pb-16 px-6">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="mb-8">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              What do you want to do today?
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create, configure, and chat with AI agents tailored to your specific needs. 
              Start with recommended agents or build your own from scratch.
            </p>
          </div>

          {/* Search Input */}
          <div className="mb-12">
            <GlassCard className="p-6 max-w-2xl mx-auto">
              <div className="flex gap-4">
                <Input
                  placeholder="Describe what you need help with..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  className="text-lg h-12 bg-transparent border-glass-border"
                />
                <Button variant="hero" size="lg" className="px-8">
                  <Sparkles className="h-5 w-5" />
                  Find Agent
                </Button>
              </div>
            </GlassCard>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link to="/create">
              <Button variant="glass" size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Create New Agent
              </Button>
            </Link>
            <Link to="/agents">
              <Button variant="glass" size="lg" className="gap-2">
                <Bot className="h-5 w-5" />
                Browse All Agents
              </Button>
            </Link>
            <Link to="/chat">
              <Button variant="glass" size="lg" className="gap-2">
                <MessageSquare className="h-5 w-5" />
                Start Chatting
              </Button>
            </Link>
          </div>
        </div>

        {/* Recommended Agents */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Recommended for you</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {recommendedAgents.map((agent) => (
              <GlassCard key={agent.id} variant="elevated" className="p-6 cursor-pointer hover:scale-105 transition-all duration-300">
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${agent.color} flex items-center justify-center shadow-glow`}>
                    <agent.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{agent.name}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {agent.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {agent.usage}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-primary">
                      <Zap className="h-3 w-3" />
                      Ready to use
                    </div>
                  </div>
                  
                  <Link to="/chat">
                    <Button variant="hero" className="w-full">
                      Start Chatting
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-4xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why choose our platform?</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Easy Configuration</h3>
                  <p className="text-muted-foreground text-sm">
                    Set up your AI agents with intuitive tools and templates. No coding required.
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Natural Conversations</h3>
                  <p className="text-muted-foreground text-sm">
                    Chat with your agents in natural language. Get instant, contextual responses.
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Smart Recommendations</h3>
                  <p className="text-muted-foreground text-sm">
                    Get personalized agent suggestions based on your needs and usage patterns.
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Collaborative</h3>
                  <p className="text-muted-foreground text-sm">
                    Share your agents with your team and collaborate on complex projects.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}