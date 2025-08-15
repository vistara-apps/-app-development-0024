import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card'
import { Button } from './ui/Button'
import { Progress } from './ui/Progress'
import { Alert, AlertTitle, AlertDescription } from './ui/Alert'
import { Bot, TrendingUp, Clock, AlertTriangle, Plus } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

// Mock data for demonstration
const mockRobots = [
  { id: 1, name: 'Assembly Bot A1', type: 'Assembly', status: 'active', uptime: 95 },
  { id: 2, name: 'Quality Scanner Q2', type: 'Quality Control', status: 'maintenance', uptime: 78 },
  { id: 3, name: 'Packaging Unit P1', type: 'Packaging', status: 'active', uptime: 88 }
]

const performanceData = [
  { day: 'Mon', output: 120, efficiency: 95 },
  { day: 'Tue', output: 132, efficiency: 98 },
  { day: 'Wed', output: 101, efficiency: 82 },
  { day: 'Thu', output: 134, efficiency: 96 },
  { day: 'Fri', output: 90, efficiency: 75 },
  { day: 'Sat', output: 0, efficiency: 0 },
  { day: 'Sun', output: 0, efficiency: 0 }
]

export function Dashboard() {
  const [robots, setRobots] = useState(mockRobots)
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'Maintenance Required',
      message: 'Quality Scanner Q2 requires scheduled maintenance in 2 days'
    }
  ])

  const activeRobots = robots.filter(robot => robot.status === 'active').length
  const averageUptime = Math.round(robots.reduce((sum, robot) => sum + robot.uptime, 0) / robots.length)
  const totalOutput = performanceData.reduce((sum, day) => sum + day.output, 0)

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Overview of your robotics integration performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center">
              <Bot className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active Robots</p>
                <p className="text-2xl font-bold text-gray-900">{activeRobots}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-accent" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Avg. Uptime</p>
                <p className="text-2xl font-bold text-gray-900">{averageUptime}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Weekly Output</p>
                <p className="text-2xl font-bold text-gray-900">{totalOutput}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Alerts</p>
                <p className="text-2xl font-bold text-gray-900">{alerts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-heading font-medium">Recent Alerts</h2>
          {alerts.map((alert) => (
            <Alert key={alert.id} variant={alert.type}>
              <AlertTitle>{alert.title}</AlertTitle>
              <AlertDescription>{alert.message}</AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Performance</CardTitle>
            <CardDescription>Output and efficiency trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="output" fill="hsl(220 70% 50%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Robot Status */}
        <Card>
          <CardHeader>
            <CardTitle>Robot Status</CardTitle>
            <CardDescription>Current status of all robots</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {robots.map((robot) => (
              <div key={robot.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Bot className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">{robot.name}</p>
                    <p className="text-sm text-muted-foreground">{robot.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    robot.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {robot.status}
                  </div>
                  <div className="mt-1 flex items-center space-x-2">
                    <Progress value={robot.uptime} className="w-16 h-2" />
                    <span className="text-sm text-muted-foreground">{robot.uptime}%</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Get started with RoboBench features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <Search className="h-6 w-6" />
              <span>Find New Robots</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <BookOpen className="h-6 w-6" />
              <span>View Workflow Guide</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <Plus className="h-6 w-6" />
              <span>Add Performance Data</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}