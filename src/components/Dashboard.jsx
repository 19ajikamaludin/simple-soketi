'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useSoketi } from '../hooks/use-soketi'
import { MessageForm } from './MessageForm'
import { MessageList } from './MessageList'
import { SoketiConfigForm } from './SoketiConfigForm'
import { Wifi, WifiOff, Settings } from 'lucide-react'

export default function Dashboard() {
  const [soketiConfig, setSoketiConfig] = useState(null)
  const [showConfigForm, setShowConfigForm] = useState(false)

  const { messages, isConnected, sendMessage, clearMessages } = useSoketi(
    soketiConfig || undefined
  )

  useEffect(() => {
    const savedConfig = localStorage.getItem('soketi-config')
    if (savedConfig) {
      try {
        setSoketiConfig(JSON.parse(savedConfig))
      } catch (error) {
        console.error('[v0] Failed to parse saved config:', error)
      }
    }
  }, [])

  const handleConfigSave = (config) => {
    setSoketiConfig(config)
    localStorage.setItem('soketi-config', JSON.stringify(config))
    setShowConfigForm(false)
  }

  if (!soketiConfig || showConfigForm) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <SoketiConfigForm
          onConfigSave={handleConfigSave}
          initialConfig={soketiConfig || undefined}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Soketi Dashboard
            </h1>
            <p className="text-muted-foreground">
              Real-time messaging dashboard
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={isConnected ? 'default' : 'destructive'}
              className="flex items-center gap-2"
            >
              {isConnected ? (
                <Wifi className="h-4 w-4" />
              ) : (
                <WifiOff className="h-4 w-4" />
              )}
              {isConnected ? 'Connected' : 'Disconnected'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConfigForm(true)}
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Messages Area */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle>Messages</CardTitle>
                <Badge variant="secondary">{messages.length} messages</Badge>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden">
                <MessageList messages={messages} onClear={clearMessages} />
              </CardContent>
            </Card>
          </div>

          {/* Send Message Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Send Message</CardTitle>
              </CardHeader>
              <CardContent>
                <MessageForm
                  onSendMessage={sendMessage}
                  isConnected={isConnected}
                />
              </CardContent>
            </Card>

            {/* Connection Info */}
            <Card>
              <CardHeader>
                <CardTitle>Connection Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Host:</span>
                  <span className="font-mono">{soketiConfig.host}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Port:</span>
                  <span className="font-mono">{soketiConfig.port}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">App ID:</span>
                  <span className="font-mono">{soketiConfig.appId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status:</span>
                  <span
                    className={isConnected ? 'text-green-600' : 'text-red-600'}
                  >
                    {isConnected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
