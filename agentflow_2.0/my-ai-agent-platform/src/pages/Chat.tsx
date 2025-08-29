import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, MoreVertical, Paperclip, Send, Settings, User } from "lucide-react"
import { useState } from "react"

const sampleMessages = [
  {
    id: 1,
    content: "Hello! I'm your Code Assistant. I can help you with programming, debugging, code reviews, and best practices. What would you like to work on today?",
    sender: "bot",
    timestamp: "10:30 AM"
  },
  {
    id: 2,
    content: "I'm working on a React component and getting an error with state management. Can you help me debug it?",
    sender: "user",
    timestamp: "10:31 AM"
  },
  {
    id: 3,
    content: "I'd be happy to help you debug your React component! Please share the code that's causing the issue, and tell me more about the specific error you're encountering. I can walk you through the problem step by step.",
    sender: "bot",
    timestamp: "10:31 AM"
  }
]

export default function Chat() {
  const [messages, setMessages] = useState(sampleMessages)
  const [inputValue, setInputValue] = useState("")

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const newMessage = {
      id: messages.length + 1,
      content: inputValue,
      sender: "user" as const,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, newMessage])
    setInputValue("")

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        content: "Thanks for your message! I'm processing your request and will provide a detailed response shortly.",
        sender: "bot" as const,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="pt-24 pb-6 px-6">
        <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)]">
          {/* Chat Header */}
          <GlassCard className="p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-glow">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Code Assistant</h2>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Online</span>
                    <Badge variant="outline" className="text-xs">Development</Badge>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="glass" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="glass" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </GlassCard>

          {/* Chat Messages */}
          <GlassCard className="flex-1 mb-4 h-[calc(100%-8rem)]">
            <ScrollArea className="h-full p-6">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.sender === 'bot' && (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-glow flex-shrink-0">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}
                    
                    <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-1' : ''}`}>
                      <div
                        className={`p-4 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground ml-auto'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                      <div className={`text-xs text-muted-foreground mt-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                        {message.timestamp}
                      </div>
                    </div>

                    {message.sender === 'user' && (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </GlassCard>

          {/* Chat Input */}
          <GlassCard className="p-4">
            <div className="flex gap-3">
              <Button variant="glass" size="sm">
                <Paperclip className="h-4 w-4" />
              </Button>
              
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="bg-transparent border-glass-border"
                />
                <Button 
                  variant="hero" 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="px-6"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}