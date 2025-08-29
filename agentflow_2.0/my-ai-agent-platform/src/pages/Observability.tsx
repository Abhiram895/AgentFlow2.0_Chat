import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Activity,
    AlertTriangle,
    BarChart,
    Bot,
    CheckCircle2,
    Clock,
    Filter,
    MessageSquare,
    TrendingUp,
    Users
} from "lucide-react"
import { useState } from "react"

const agentMetrics = [
  {
    id: 1,
    name: "Code Assistant",
    conversations: 1234,
    avgResponseTime: "1.2s",
    successRate: 94.5,
    errors: 8,
    uptime: "99.8%",
    status: "healthy",
    color: "from-blue-500 to-blue-600"
  },
  {
    id: 2,
    name: "Writing Coach",
    conversations: 892,
    avgResponseTime: "0.9s",
    successRate: 96.2,
    errors: 3,
    uptime: "100%",
    status: "healthy",
    color: "from-green-500 to-green-600"
  },
  {
    id: 3,
    name: "Data Analyst",
    conversations: 567,
    avgResponseTime: "2.1s",
    successRate: 89.3,
    errors: 15,
    uptime: "98.2%",
    status: "warning",
    color: "from-purple-500 to-purple-600"
  }
]

const overallMetrics = {
  totalConversations: 12456,
  avgResponseTime: "1.4s",
  totalErrors: 56,
  avgSuccessRate: 93.3,
  activeAgents: 12,
  totalUsers: 8934
}

export default function Observability() {
  const [selectedAgent, setSelectedAgent] = useState("all")
  const [timeRange, setTimeRange] = useState("7d")

  const filteredMetrics = selectedAgent === "all" 
    ? agentMetrics 
    : agentMetrics.filter(agent => agent.id.toString() === selectedAgent)

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Agent Observability
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Monitor performance, track metrics, and optimize your AI agents
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <GlassCard className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Filters:</span>
                </div>
                
                <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                  <SelectTrigger className="w-48 bg-transparent border-glass-border">
                    <SelectValue placeholder="Select agent" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Agents</SelectItem>
                    {agentMetrics.map((agent) => (
                      <SelectItem key={agent.id} value={agent.id.toString()}>
                        {agent.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-32 bg-transparent border-glass-border">
                    <SelectValue placeholder="Time range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1h">1 Hour</SelectItem>
                    <SelectItem value="24h">24 Hours</SelectItem>
                    <SelectItem value="7d">7 Days</SelectItem>
                    <SelectItem value="30d">30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </GlassCard>
          </div>

          {/* Overall Metrics */}
          {selectedAgent === "all" && (
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
              <GlassCard className="p-4 text-center">
                <MessageSquare className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{overallMetrics.totalConversations.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Conversations</div>
              </GlassCard>
              
              <GlassCard className="p-4 text-center">
                <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{overallMetrics.avgResponseTime}</div>
                <div className="text-xs text-muted-foreground">Avg Response</div>
              </GlassCard>
              
              <GlassCard className="p-4 text-center">
                <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{overallMetrics.avgSuccessRate}%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </GlassCard>
              
              <GlassCard className="p-4 text-center">
                <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                <div className="text-2xl font-bold">{overallMetrics.totalErrors}</div>
                <div className="text-xs text-muted-foreground">Errors</div>
              </GlassCard>
              
              <GlassCard className="p-4 text-center">
                <Bot className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{overallMetrics.activeAgents}</div>
                <div className="text-xs text-muted-foreground">Active Agents</div>
              </GlassCard>
              
              <GlassCard className="p-4 text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{overallMetrics.totalUsers.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Total Users</div>
              </GlassCard>
            </div>
          )}

          {/* Agent Details */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMetrics.map((agent) => (
              <GlassCard key={agent.id} variant="elevated" className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center shadow-glow`}>
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <Badge 
                    variant={agent.status === 'healthy' ? 'default' : 'destructive'} 
                    className="text-xs"
                  >
                    {agent.status === 'healthy' ? (
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                    ) : (
                      <AlertTriangle className="h-3 w-3 mr-1" />
                    )}
                    {agent.status}
                  </Badge>
                </div>

                <h3 className="text-lg font-semibold mb-4">{agent.name}</h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Conversations</span>
                    <span className="font-semibold">{agent.conversations.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Avg Response Time</span>
                    <span className="font-semibold">{agent.avgResponseTime}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Success Rate</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{agent.successRate}%</span>
                      <div className="w-16 h-2 bg-glass-border rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${agent.successRate}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Errors</span>
                    <span className={`font-semibold ${agent.errors > 10 ? 'text-red-500' : 'text-green-500'}`}>
                      {agent.errors}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Uptime</span>
                    <span className="font-semibold">{agent.uptime}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-glass-border">
                  <div className="flex gap-2">
                    <Button variant="glass" size="sm" className="flex-1 gap-2">
                      <BarChart className="h-4 w-4" />
                      Details
                    </Button>
                    <Button variant="glass" size="sm" className="flex-1 gap-2">
                      <Activity className="h-4 w-4" />
                      Logs
                    </Button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Performance Chart Placeholder */}
          <div className="mt-8">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Performance Trends</h2>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <span className="text-sm text-green-500 font-medium">+12% this week</span>
                </div>
              </div>
              
              <div className="h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg flex items-center justify-center border border-glass-border">
                <div className="text-center">
                  <BarChart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Performance charts will be displayed here</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Real-time analytics and trend visualization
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