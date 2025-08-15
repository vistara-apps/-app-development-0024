import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card'
import { Button } from './ui/Button'
import { Input, Label } from './ui/Input'
import { Alert, AlertTitle, AlertDescription } from './ui/Alert'
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Clock, 
  DollarSign,
  Plus,
  AlertTriangle
} from 'lucide-react'
import { formatCurrency, formatDate, calculateUptime, calculateROI } from '../lib/utils'

// Mock data for demonstration
const performanceData = [
  { date: '2024-01-01', uptime: 95, output: 120, efficiency: 92, errors: 2 },
  { date: '2024-01-02', uptime: 98, output: 135, efficiency: 96, errors: 1 },
  { date: '2024-01-03', uptime: 89, output: 110, efficiency: 85, errors: 5 },
  { date: '2024-01-04', uptime: 96, output: 128, efficiency: 94, errors: 2 },
  { date: '2024-01-05', uptime: 92, output: 115, efficiency: 88, errors: 3 },
  { date: '2024-01-06', uptime: 99, output: 142, efficiency: 98, errors: 0 },
  { date: '2024-01-07', uptime: 94, output: 125, efficiency: 91, errors: 2 }
]

const robotData = [
  { name: 'Assembly Bot A1', value: 35, color: 'hsl(220 70% 50%)' },
  { name: 'Quality Scanner Q2', value: 25, color: 'hsl(145 70% 50%)' },
  { name: 'Packaging Unit P1', value: 30, color: 'hsl(262 70% 50%)' },
  { name: 'Material Handler M1', value: 10, color: 'hsl(47 96% 53%)' }
]

const costSavingsData = [
  { month: 'Jan', laborCost: 12000, maintenanceCost: 2000, savings: 8000 },
  { month: 'Feb', laborCost: 11500, maintenanceCost: 1800, savings: 8500 },
  { month: 'Mar', laborCost: 11000, maintenanceCost: 2200, savings: 7800 },
  { month: 'Apr', laborCost: 10500, maintenanceCost: 1900, savings: 9100 },
  { month: 'May', laborCost: 10000, maintenanceCost: 2100, savings: 8900 },
  { month: 'Jun', laborCost: 9500, maintenanceCost: 1700, savings: 9800 }
]

export function Analytics() {
  const [selectedMetric, setSelectedMetric] = useState('uptime')
  const [showAddData, setShowAddData] = useState(false)
  const [newDataEntry, setNewDataEntry] = useState({
    robotId: '',
    metricType: 'uptime',
    value: '',
    date: new Date().toISOString().split('T')[0]
  })

  // Calculate key metrics
  const latestData = performanceData[performanceData.length - 1]
  const previousData = performanceData[performanceData.length - 2]
  
  const avgUptime = Math.round(performanceData.reduce((sum, d) => sum + d.uptime, 0) / performanceData.length)
  const totalOutput = performanceData.reduce((sum, d) => sum + d.output, 0)
  const avgEfficiency = Math.round(performanceData.reduce((sum, d) => sum + d.efficiency, 0) / performanceData.length)
  const totalErrors = performanceData.reduce((sum, d) => sum + d.errors, 0)

  const uptimeChange = latestData.uptime - previousData.uptime
  const outputChange = latestData.output - previousData.output
  const totalSavings = costSavingsData.reduce((sum, d) => sum + d.savings, 0)

  const handleAddData = () => {
    // In a real app, this would save to the database
    console.log('Adding new data entry:', newDataEntry)
    setShowAddData(false)
    setNewDataEntry({
      robotId: '',
      metricType: 'uptime',
      value: '',
      date: new Date().toISOString().split('T')[0]
    })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
        <div>
          <h1 className="text-display font-semibold text-gray-900">Performance Analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track and analyze your robotics performance metrics
          </p>
        </div>
        <Button onClick={() => setShowAddData(true)} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Add Data
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Uptime</p>
                <p className="text-xl md:text-2xl font-bold">{avgUptime}%</p>
                <div className="flex items-center mt-1">
                  {uptimeChange >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-accent mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${uptimeChange >= 0 ? 'text-accent' : 'text-red-500'}`}>
                    {uptimeChange >= 0 ? '+' : ''}{uptimeChange}%
                  </span>
                </div>
              </div>
              <Activity className="h-7 w-7 md:h-8 md:w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Output</p>
                <p className="text-xl md:text-2xl font-bold">{totalOutput}</p>
                <div className="flex items-center mt-1">
                  {outputChange >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-accent mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${outputChange >= 0 ? 'text-accent' : 'text-red-500'}`}>
                    {outputChange >= 0 ? '+' : ''}{outputChange} units
                  </span>
                </div>
              </div>
              <TrendingUp className="h-7 w-7 md:h-8 md:w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Efficiency</p>
                <p className="text-xl md:text-2xl font-bold">{avgEfficiency}%</p>
                <p className="text-sm text-muted-foreground mt-1">Average</p>
              </div>
              <Clock className="h-7 w-7 md:h-8 md:w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cost Savings</p>
                <p className="text-xl md:text-2xl font-bold">{formatCurrency(totalSavings)}</p>
                <p className="text-sm text-muted-foreground mt-1">6 months</p>
              </div>
              <DollarSign className="h-7 w-7 md:h-8 md:w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card>
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle>Performance Trends</CardTitle>
            <CardDescription>Daily performance metrics over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="flex h-9 w-full sm:w-48 rounded-md border border-border bg-surface px-3 py-1 text-sm"
              >
                <option value="uptime">Uptime %</option>
                <option value="output">Output Units</option>
                <option value="efficiency">Efficiency %</option>
                <option value="errors">Error Count</option>
              </select>
            </div>
            <div className="h-[250px] md:h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    labelFormatter={(date) => formatDate(date)}
                    formatter={(value) => [value, selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey={selectedMetric} 
                    stroke="hsl(220 70% 50%)" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(220 70% 50%)', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle>Robot Output Distribution</CardTitle>
            <CardDescription>Output contribution by robot</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] md:h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={robotData}
                    cx="50%"
                    cy="50%"
                    outerRadius={window.innerWidth < 768 ? 80 : 100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name.length > 10 ? name.substring(0, 10) + '...' : name}: ${value}%`}
                    labelLine={false}
                  >
                    {robotData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Analysis */}
      <Card>
        <CardHeader className="pb-2 md:pb-4">
          <CardTitle>Cost Analysis & ROI</CardTitle>
          <CardDescription>Monthly cost breakdown and savings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] md:h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={costSavingsData}
                margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis 
                  tickFormatter={(value) => `$${value / 1000}k`} 
                  tick={{ fontSize: 12 }}
                  width={45}
                />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="laborCost" fill="hsl(220 70% 50%)" name="Labor Cost" />
                <Bar dataKey="maintenanceCost" fill="hsl(262 70% 50%)" name="Maintenance Cost" />
                <Bar dataKey="savings" fill="hsl(145 70% 50%)" name="Savings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Alerts & Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Alerts</CardTitle>
          <CardDescription>Automated insights and recommendations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {totalErrors > 10 && (
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>High Error Rate Detected</AlertTitle>
              <AlertDescription>
                Total error count ({totalErrors}) exceeds recommended threshold. Consider reviewing maintenance schedules.
              </AlertDescription>
            </Alert>
          )}
          
          {avgUptime < 90 && (
            <Alert variant="danger">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Low Uptime Alert</AlertTitle>
              <AlertDescription>
                Average uptime ({avgUptime}%) is below optimal range. Investigate potential issues.
              </AlertDescription>
            </Alert>
          )}
          
          {avgUptime >= 95 && (
            <Alert variant="info">
              <TrendingUp className="h-4 w-4" />
              <AlertTitle>Excellent Performance</AlertTitle>
              <AlertDescription>
                Your robots are performing exceptionally well with {avgUptime}% uptime. Great job!
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Add Data Modal */}
      {showAddData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Add Performance Data</CardTitle>
              <CardDescription>Manually input robot performance metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="robotId">Robot</Label>
                <select
                  id="robotId"
                  value={newDataEntry.robotId}
                  onChange={(e) => setNewDataEntry(prev => ({ ...prev, robotId: e.target.value }))}
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                >
                  <option value="">Select robot</option>
                  <option value="assembly-bot-a1">Assembly Bot A1</option>
                  <option value="quality-scanner-q2">Quality Scanner Q2</option>
                  <option value="packaging-unit-p1">Packaging Unit P1</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="metricType">Metric Type</Label>
                <select
                  id="metricType"
                  value={newDataEntry.metricType}
                  onChange={(e) => setNewDataEntry(prev => ({ ...prev, metricType: e.target.value }))}
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                >
                  <option value="uptime">Uptime %</option>
                  <option value="output">Output Units</option>
                  <option value="efficiency">Efficiency %</option>
                  <option value="errors">Error Count</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="value">Value</Label>
                <Input
                  id="value"
                  type="number"
                  value={newDataEntry.value}
                  onChange={(e) => setNewDataEntry(prev => ({ ...prev, value: e.target.value }))}
                  placeholder="Enter metric value"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={newDataEntry.date}
                  onChange={(e) => setNewDataEntry(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setShowAddData(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddData}>
                  Add Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
