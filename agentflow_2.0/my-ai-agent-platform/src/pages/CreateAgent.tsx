import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
    Bot,
    Clock,
    Database,
    Eye,
    FileText,
    Globe,
    MessageCircle,
    Plus,
    Save,
    Settings,
    Shield,
    Sparkles,
    TestTube,
    Workflow,
    X,
    Zap
} from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

const categories = ["Development", "Content", "Analytics", "Business", "Research", "Marketing", "Custom"]
const colorOptions = [
  { name: "Blue", value: "from-blue-500 to-blue-600" },
  { name: "Green", value: "from-green-500 to-green-600" },
  { name: "Purple", value: "from-purple-500 to-purple-600" },
  { name: "Orange", value: "from-orange-500 to-orange-600" },
  { name: "Pink", value: "from-pink-500 to-pink-600" },
  { name: "Indigo", value: "from-indigo-500 to-indigo-600" },
]

export default function CreateAgent() {
  const [agentData, setAgentData] = useState({
    name: "",
    description: "",
    category: "",
    systemPrompt: "",
    color: colorOptions[0].value,
    tags: [] as string[],
    guardrails: {
      contentFilter: true,
      rateLimit: 100,
      toxicityFilter: true,
      customRules: ""
    },
    deployment: {
      type: "chat", // chat, workflow, api
      workflowTrigger: "manual",
      humanInput: false
    },
    topics: {
      greeting: "Hello! How can I help you today?",
      goodbye: "Thank you for chatting! Have a great day!",
      fallback: "I'm not sure I understand. Could you please rephrase?"
    },
    knowledgeBase: [] as Array<{type: string, source: string, name: string}>,
    testCases: [] as Array<{question: string, expectedAnswer: string}>,
    optimizationEnabled: false
  })
  const [newTag, setNewTag] = useState("")
  const [newKnowledge, setNewKnowledge] = useState({ type: "website", source: "", name: "" })
  const [newTestCase, setNewTestCase] = useState({ question: "", expectedAnswer: "" })

  const addTag = () => {
    if (newTag.trim() && !agentData.tags.includes(newTag.trim())) {
      setAgentData({
        ...agentData,
        tags: [...agentData.tags, newTag.trim()]
      })
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setAgentData({
      ...agentData,
      tags: agentData.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const addKnowledgeSource = () => {
    if (newKnowledge.source.trim() && newKnowledge.name.trim()) {
      setAgentData({
        ...agentData,
        knowledgeBase: [...agentData.knowledgeBase, newKnowledge]
      })
      setNewKnowledge({ type: "website", source: "", name: "" })
    }
  }

  const removeKnowledgeSource = (index: number) => {
    setAgentData({
      ...agentData,
      knowledgeBase: agentData.knowledgeBase.filter((_, i) => i !== index)
    })
  }

  const addTestCase = () => {
    if (newTestCase.question.trim() && newTestCase.expectedAnswer.trim()) {
      setAgentData({
        ...agentData,
        testCases: [...agentData.testCases, newTestCase]
      })
      setNewTestCase({ question: "", expectedAnswer: "" })
    }
  }

  const removeTestCase = (index: number) => {
    setAgentData({
      ...agentData,
      testCases: agentData.testCases.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Create Your AI Agent
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Design and configure a custom AI agent tailored to your specific needs
            </p>
          </div>

          <Tabs defaultValue="basic" className="space-y-8">
            <TabsList className="grid w-full grid-cols-6 bg-glass-surface border-glass-border">
              <TabsTrigger value="basic">Basic</TabsTrigger>
              <TabsTrigger value="behavior">Behavior</TabsTrigger>
              <TabsTrigger value="guardrails">Guardrails</TabsTrigger>
              <TabsTrigger value="knowledge">Knowledge</TabsTrigger>
              <TabsTrigger value="testing">Testing</TabsTrigger>
              <TabsTrigger value="deployment">Deploy</TabsTrigger>
            </TabsList>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Configuration Form */}
              <div className="space-y-6">
                <TabsContent value="basic" className="space-y-6 mt-0">
              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Bot className="h-5 w-5" />
                  Basic Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Agent Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Marketing Assistant"
                      value={agentData.name}
                      onChange={(e) => setAgentData({...agentData, name: e.target.value})}
                      className="bg-transparent border-glass-border"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what your agent does and how it helps users..."
                      value={agentData.description}
                      onChange={(e) => setAgentData({...agentData, description: e.target.value})}
                      className="bg-transparent border-glass-border min-h-20"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={agentData.category} onValueChange={(value) => setAgentData({...agentData, category: value})}>
                      <SelectTrigger className="bg-transparent border-glass-border">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Color Theme</Label>
                    <div className="flex gap-2 mt-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setAgentData({...agentData, color: color.value})}
                          className={`w-8 h-8 rounded-full bg-gradient-to-br ${color.value} border-2 ${
                            agentData.color === color.value ? 'border-white shadow-glow' : 'border-transparent'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Tags</Label>
                    <div className="flex gap-2 mb-2">
                      <Input
                        placeholder="Add a tag..."
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addTag()}
                        className="bg-transparent border-glass-border"
                      />
                      <Button variant="glass" onClick={addTag}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {agentData.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="gap-1">
                          {tag}
                          <button onClick={() => removeTag(tag)}>
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                </GlassCard>
                </TabsContent>

                <TabsContent value="behavior" className="space-y-6 mt-0">
                  <GlassCard className="p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Sparkles className="h-5 w-5" />
                      Behavior Configuration
                    </h2>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="systemPrompt">System Prompt</Label>
                        <Textarea
                          id="systemPrompt"
                          placeholder="Define how your agent should behave, its personality, and specific instructions..."
                          value={agentData.systemPrompt}
                          onChange={(e) => setAgentData({...agentData, systemPrompt: e.target.value})}
                          className="bg-transparent border-glass-border min-h-32 mt-2"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          This is the core instruction that defines your agent's behavior and capabilities.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <Label htmlFor="greeting">Greeting Message</Label>
                          <Input
                            id="greeting"
                            placeholder="Hello! How can I help you today?"
                            value={agentData.topics.greeting}
                            onChange={(e) => setAgentData({
                              ...agentData,
                              topics: { ...agentData.topics, greeting: e.target.value }
                            })}
                            className="bg-transparent border-glass-border"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="goodbye">Goodbye Message</Label>
                          <Input
                            id="goodbye"
                            placeholder="Thank you for chatting! Have a great day!"
                            value={agentData.topics.goodbye}
                            onChange={(e) => setAgentData({
                              ...agentData,
                              topics: { ...agentData.topics, goodbye: e.target.value }
                            })}
                            className="bg-transparent border-glass-border"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="fallback">Fallback Message</Label>
                          <Input
                            id="fallback"
                            placeholder="I'm not sure I understand. Could you please rephrase?"
                            value={agentData.topics.fallback}
                            onChange={(e) => setAgentData({
                              ...agentData,
                              topics: { ...agentData.topics, fallback: e.target.value }
                            })}
                            className="bg-transparent border-glass-border"
                          />
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </TabsContent>

                <TabsContent value="guardrails" className="space-y-6 mt-0">
                  <GlassCard className="p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Safety & Guardrails
                    </h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="contentFilter">Content Filter</Label>
                          <p className="text-xs text-muted-foreground">Block inappropriate content</p>
                        </div>
                        <Switch
                          id="contentFilter"
                          checked={agentData.guardrails.contentFilter}
                          onCheckedChange={(checked) => setAgentData({
                            ...agentData,
                            guardrails: { ...agentData.guardrails, contentFilter: checked }
                          })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="toxicityFilter">Toxicity Filter</Label>
                          <p className="text-xs text-muted-foreground">Detect and prevent toxic responses</p>
                        </div>
                        <Switch
                          id="toxicityFilter"
                          checked={agentData.guardrails.toxicityFilter}
                          onCheckedChange={(checked) => setAgentData({
                            ...agentData,
                            guardrails: { ...agentData.guardrails, toxicityFilter: checked }
                          })}
                        />
                      </div>

                      <div>
                        <Label htmlFor="rateLimit">Rate Limit (requests/hour)</Label>
                        <Input
                          id="rateLimit"
                          type="number"
                          placeholder="100"
                          value={agentData.guardrails.rateLimit}
                          onChange={(e) => setAgentData({
                            ...agentData,
                            guardrails: { ...agentData.guardrails, rateLimit: parseInt(e.target.value) || 100 }
                          })}
                          className="bg-transparent border-glass-border mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="customRules">Custom Safety Rules</Label>
                        <Textarea
                          id="customRules"
                          placeholder="Define custom safety rules and restrictions..."
                          value={agentData.guardrails.customRules}
                          onChange={(e) => setAgentData({
                            ...agentData,
                            guardrails: { ...agentData.guardrails, customRules: e.target.value }
                          })}
                          className="bg-transparent border-glass-border min-h-20 mt-2"
                        />
                      </div>
                    </div>
                  </GlassCard>
                </TabsContent>

                <TabsContent value="knowledge" className="space-y-6 mt-0">
                  <GlassCard className="p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Database className="h-5 w-5" />
                      Knowledge Base
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                        <Select 
                          value={newKnowledge.type} 
                          onValueChange={(value) => setNewKnowledge({...newKnowledge, type: value})}
                        >
                          <SelectTrigger className="bg-transparent border-glass-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="website">
                              <div className="flex items-center gap-2">
                                <Globe className="h-4 w-4" />
                                Website
                              </div>
                            </SelectItem>
                            <SelectItem value="document">
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                Document
                              </div>
                            </SelectItem>
                            <SelectItem value="database">
                              <div className="flex items-center gap-2">
                                <Database className="h-4 w-4" />
                                Database
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Input
                          placeholder="Source name"
                          value={newKnowledge.name}
                          onChange={(e) => setNewKnowledge({...newKnowledge, name: e.target.value})}
                          className="bg-transparent border-glass-border"
                        />
                        
                        <Input
                          placeholder="URL or connection string"
                          value={newKnowledge.source}
                          onChange={(e) => setNewKnowledge({...newKnowledge, source: e.target.value})}
                          className="bg-transparent border-glass-border"
                        />
                        
                        <Button variant="glass" onClick={addKnowledgeSource}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="space-y-2">
                        {agentData.knowledgeBase.map((kb, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-glass-surface rounded-lg border border-glass-border">
                            <div className="flex items-center gap-3">
                              {kb.type === 'website' && <Globe className="h-4 w-4" />}
                              {kb.type === 'document' && <FileText className="h-4 w-4" />}
                              {kb.type === 'database' && <Database className="h-4 w-4" />}
                              <div>
                                <p className="font-medium text-sm">{kb.name}</p>
                                <p className="text-xs text-muted-foreground">{kb.source}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeKnowledgeSource(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </TabsContent>

                <TabsContent value="testing" className="space-y-6 mt-0">
                  <GlassCard className="p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <TestTube className="h-5 w-5" />
                      Testing & Optimization
                    </h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="optimization">Auto-Optimize Prompts</Label>
                          <p className="text-xs text-muted-foreground">Automatically improve prompts based on test results</p>
                        </div>
                        <Switch
                          id="optimization"
                          checked={agentData.optimizationEnabled}
                          onCheckedChange={(checked) => setAgentData({...agentData, optimizationEnabled: checked})}
                        />
                      </div>

                      <div>
                        <Label>Test Cases</Label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
                          <Input
                            placeholder="Test question"
                            value={newTestCase.question}
                            onChange={(e) => setNewTestCase({...newTestCase, question: e.target.value})}
                            className="bg-transparent border-glass-border"
                          />
                          <Input
                            placeholder="Expected answer"
                            value={newTestCase.expectedAnswer}
                            onChange={(e) => setNewTestCase({...newTestCase, expectedAnswer: e.target.value})}
                            className="bg-transparent border-glass-border"
                          />
                          <Button variant="glass" onClick={addTestCase}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {agentData.testCases.map((test, index) => (
                          <div key={index} className="p-3 bg-glass-surface rounded-lg border border-glass-border">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <p className="font-medium text-sm mb-1">Q: {test.question}</p>
                                <p className="text-xs text-muted-foreground">A: {test.expectedAnswer}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeTestCase(index)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {agentData.testCases.length > 0 && (
                        <Button variant="hero" className="w-full gap-2">
                          <TestTube className="h-4 w-4" />
                          Run Tests & Optimize
                        </Button>
                      )}
                    </div>
                  </GlassCard>
                </TabsContent>

                <TabsContent value="deployment" className="space-y-6 mt-0">
                  <GlassCard className="p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Deployment Configuration
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <Label>Deployment Type</Label>
                        <Select 
                          value={agentData.deployment.type} 
                          onValueChange={(value) => setAgentData({
                            ...agentData,
                            deployment: { ...agentData.deployment, type: value }
                          })}
                        >
                          <SelectTrigger className="bg-transparent border-glass-border mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="chat">
                              <div className="flex items-center gap-2">
                                <MessageCircle className="h-4 w-4" />
                                Chat Agent
                              </div>
                            </SelectItem>
                            <SelectItem value="workflow">
                              <div className="flex items-center gap-2">
                                <Workflow className="h-4 w-4" />
                                Workflow Agent
                              </div>
                            </SelectItem>
                            <SelectItem value="api">
                              <div className="flex items-center gap-2">
                                <Settings className="h-4 w-4" />
                                API Endpoint
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {agentData.deployment.type === 'workflow' && (
                        <>
                          <div>
                            <Label>Workflow Trigger</Label>
                            <Select 
                              value={agentData.deployment.workflowTrigger} 
                              onValueChange={(value) => setAgentData({
                                ...agentData,
                                deployment: { ...agentData.deployment, workflowTrigger: value }
                              })}
                            >
                              <SelectTrigger className="bg-transparent border-glass-border mt-2">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="manual">Manual Trigger</SelectItem>
                                <SelectItem value="schedule">
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    Scheduled
                                  </div>
                                </SelectItem>
                                <SelectItem value="webhook">Webhook</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <Label htmlFor="humanInput">Require Human Input</Label>
                              <p className="text-xs text-muted-foreground">Pause workflow for human approval</p>
                            </div>
                            <Switch
                              id="humanInput"
                              checked={agentData.deployment.humanInput}
                              onCheckedChange={(checked) => setAgentData({
                                ...agentData,
                                deployment: { ...agentData.deployment, humanInput: checked }
                              })}
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </GlassCard>

                  <div className="flex gap-4">
                    <Button variant="hero" className="flex-1 gap-2">
                      <Save className="h-4 w-4" />
                      Save Agent
                    </Button>
                    <Link to="/chat">
                      <Button variant="glass" className="gap-2">
                        <Eye className="h-4 w-4" />
                        Test Agent
                      </Button>
                    </Link>
                  </div>
                </TabsContent>
              </div>

              {/* Preview */}
              <div className="space-y-6">
              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold mb-4">Preview</h2>
                
                <div className="space-y-4">
                  {/* Agent Card Preview */}
                  <GlassCard variant="elevated" className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${agentData.color} flex items-center justify-center shadow-glow`}>
                        <Bot className="h-5 w-5 text-white" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        Draft
                      </Badge>
                    </div>

                    <h3 className="text-lg font-semibold mb-2">
                      {agentData.name || "Agent Name"}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                      {agentData.description || "Agent description will appear here..."}
                    </p>

                    {agentData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {agentData.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <Button variant="hero" className="w-full" disabled>
                      Start Chatting
                    </Button>
                  </GlassCard>

                  {/* Configuration Summary */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-muted-foreground">Configuration Summary</h3>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category:</span>
                        <span>{agentData.category || "Not selected"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tags:</span>
                        <span>{agentData.tags.length} tags</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">System Prompt:</span>
                        <span>{agentData.systemPrompt ? `${agentData.systemPrompt.length} characters` : "Not configured"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Tips */}
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold mb-3">Tips for Better Agents</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Be specific about your agent's role and capabilities</li>
                  <li>• Include examples of how the agent should respond</li>
                  <li>• Define the agent's personality and tone</li>
                  <li>• Set clear boundaries for what the agent should/shouldn't do</li>
                  <li>• Test your agent with various scenarios before publishing</li>
                </ul>
              </GlassCard>
              </div>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  )
}