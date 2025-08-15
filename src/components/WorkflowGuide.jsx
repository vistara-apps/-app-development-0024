import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card'
import { Button } from './ui/Button'
import { Alert, AlertTitle, AlertDescription } from './ui/Alert'
import { Progress } from './ui/Progress'
import { 
  CheckCircle, 
  Circle, 
  Users, 
  Settings, 
  Shield, 
  Target,
  FileText,
  Play
} from 'lucide-react'

const workflowSteps = [
  {
    id: 1,
    title: "Pre-Integration Assessment",
    icon: FileText,
    description: "Evaluate current processes and prepare for integration",
    tasks: [
      "Document existing workflows and processes",
      "Identify integration points and dependencies", 
      "Assess infrastructure requirements",
      "Create project timeline and milestones"
    ]
  },
  {
    id: 2,
    title: "Team Preparation",
    icon: Users,
    description: "Prepare your team for working with robotics",
    tasks: [
      "Identify key personnel for training",
      "Schedule basic robotics safety training",
      "Establish roles and responsibilities",
      "Create communication protocols"
    ]
  },
  {
    id: 3,
    title: "Infrastructure Setup",
    icon: Settings,
    description: "Prepare physical and digital infrastructure",
    tasks: [
      "Prepare physical workspace and safety zones",
      "Install necessary power and network connections",
      "Set up monitoring and control systems",
      "Test connectivity and communication protocols"
    ]
  },
  {
    id: 4,
    title: "Safety Implementation",
    icon: Shield,
    description: "Implement comprehensive safety measures",
    tasks: [
      "Install safety barriers and emergency stops",
      "Create safety procedures and protocols",
      "Train staff on safety procedures",
      "Conduct safety system testing"
    ]
  },
  {
    id: 5,
    title: "Process Integration",
    icon: Play,
    description: "Integrate robots into existing workflows",
    tasks: [
      "Configure robot parameters for your processes",
      "Test robot integration with existing systems",
      "Optimize workflow timing and coordination",
      "Run pilot tests with limited production"
    ]
  },
  {
    id: 6,
    title: "Performance Monitoring",
    icon: Target,
    description: "Monitor and optimize robot performance",
    tasks: [
      "Set up performance tracking dashboards",
      "Establish KPIs and success metrics",
      "Create regular review and optimization cycles",
      "Document lessons learned and best practices"
    ]
  }
]

const bestPractices = [
  {
    title: "Start Small",
    description: "Begin with a pilot project in a single area before expanding to other processes."
  },
  {
    title: "Involve Your Team Early",
    description: "Get buy-in from employees by involving them in the planning and implementation process."
  },
  {
    title: "Focus on Safety First",
    description: "Never compromise on safety measures. Proper training and safety protocols are essential."
  },
  {
    title: "Plan for Maintenance",
    description: "Establish regular maintenance schedules and have spare parts readily available."
  },
  {
    title: "Monitor Continuously",
    description: "Use data and analytics to continuously improve robot performance and integration."
  }
]

export function WorkflowGuide() {
  const [completedSteps, setCompletedSteps] = useState(new Set())
  const [activeStep, setActiveStep] = useState(1)

  const toggleStepCompletion = (stepId) => {
    const newCompleted = new Set(completedSteps)
    if (newCompleted.has(stepId)) {
      newCompleted.delete(stepId)
    } else {
      newCompleted.add(stepId)
    }
    setCompletedSteps(newCompleted)
  }

  const progressPercentage = (completedSteps.size / workflowSteps.length) * 100

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display font-semibold text-gray-900">Workflow Integration Guide</h1>
        <p className="mt-2 text-muted-foreground">
          Step-by-step guide to successfully integrate robotics into your business workflows
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Integration Progress</span>
            <span className="text-sm font-normal">{completedSteps.size} of {workflowSteps.length} completed</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={progressPercentage} className="h-3" />
          <p className="mt-2 text-sm text-muted-foreground">
            {progressPercentage === 100 
              ? "🎉 Congratulations! You've completed the integration process." 
              : `${Math.round(progressPercentage)}% complete. Keep going!`
            }
          </p>
        </CardContent>
      </Card>

      {/* Integration Steps */}
      <div className="space-y-4">
        <h2 className="text-heading font-medium">Integration Steps</h2>
        
        {workflowSteps.map((step) => {
          const isCompleted = completedSteps.has(step.id)
          const isActive = activeStep === step.id
          const Icon = step.icon

          return (
            <Card 
              key={step.id} 
              className={`transition-all cursor-pointer ${
                isActive ? 'border-primary bg-blue-50' : ''
              } ${isCompleted ? 'border-accent bg-green-50' : ''}`}
              onClick={() => setActiveStep(step.id)}
            >
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      isCompleted ? 'bg-accent text-white' : 'bg-muted'
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <CardDescription>{step.description}</CardDescription>
                    </div>
                  </div>
                  <Button
                    variant={isCompleted ? "default" : "outline"}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleStepCompletion(step.id)
                    }}
                    className="flex items-center justify-center space-x-2 w-full sm:w-auto"
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>Completed</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" />
                        <span>Mark Complete</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>

              {isActive && (
                <CardContent className="animate-slide-up">
                  <div className="space-y-3">
                    <h4 className="font-medium">Tasks to Complete:</h4>
                    <ul className="space-y-2">
                      {step.tasks.map((task, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Circle className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm">{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      {/* Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle>Best Practices for Success</CardTitle>
          <CardDescription>
            Key recommendations for successful robotics integration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bestPractices.map((practice, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 border border-border rounded-lg">
                <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">{practice.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{practice.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Success Alert */}
      {progressPercentage === 100 && (
        <Alert variant="info">
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Integration Complete!</AlertTitle>
          <AlertDescription>
            Congratulations! You've completed all integration steps. Your robots should now be successfully integrated into your workflow. 
            Continue to monitor performance and optimize as needed.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
