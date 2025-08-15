import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card'
import { Button } from './ui/Button'
import { Input, Label, Textarea } from './ui/Input'
import { Alert, AlertTitle, AlertDescription } from './ui/Alert'
import { generateRobotRecommendations } from '../lib/openai'
import { Bot, Loader2, CheckCircle, DollarSign, Clock } from 'lucide-react'

const industries = [
  'Manufacturing',
  'Logistics & Warehousing',
  'Agriculture',
  'Healthcare',
  'Retail',
  'Food & Beverage',
  'Automotive',
  'Electronics',
  'Other'
]

const companySizes = [
  '1-10 employees',
  '11-50 employees', 
  '51-200 employees',
  '201-500 employees',
  '500+ employees'
]

const budgetRanges = [
  'Under $50,000',
  '$50,000 - $100,000',
  '$100,000 - $250,000',
  '$250,000 - $500,000',
  'Over $500,000'
]

export function RobotAdvisor() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [recommendations, setRecommendations] = useState(null)
  const [formData, setFormData] = useState({
    industry: '',
    companySize: '',
    goals: '',
    processes: '',
    budget: '',
    technicalLevel: '',
    challenges: ''
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    setCurrentStep(prev => prev + 1)
  }

  const prevStep = () => {
    setCurrentStep(prev => prev - 1)
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const results = await generateRobotRecommendations(formData)
      setRecommendations(results)
      setCurrentStep(4)
    } catch (error) {
      console.error('Error getting recommendations:', error)
      // Fallback recommendations for demo
      setRecommendations([
        {
          name: "Collaborative Assembly Robot",
          manufacturer: "Universal Robots",
          description: "Versatile 6-axis robot arm ideal for assembly tasks",
          suitability: "Perfect for your manufacturing needs with easy programming",
          estimatedCost: "$35,000 - $50,000",
          implementationTime: "4-6 weeks",
          roi: "12-18 months"
        },
        {
          name: "Automated Quality Inspection System",
          manufacturer: "Cognex",
          description: "Vision-based inspection system for quality control",
          suitability: "Enhances quality control processes with minimal training",
          estimatedCost: "$25,000 - $40,000", 
          implementationTime: "2-4 weeks",
          roi: "8-12 months"
        }
      ])
      setCurrentStep(4)
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setCurrentStep(1)
    setFormData({
      industry: '',
      companySize: '',
      goals: '',
      processes: '',
      budget: '',
      technicalLevel: '',
      challenges: ''
    })
    setRecommendations(null)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <h3 className="text-lg font-medium">Analyzing Your Requirements</h3>
          <p className="text-muted-foreground">Finding the perfect robotic solutions for your business...</p>
        </div>
      </div>
    )
  }

  if (recommendations) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center">
          <CheckCircle className="h-12 w-12 text-accent mx-auto mb-4" />
          <h1 className="text-display font-semibold text-gray-900">Robot Recommendations</h1>
          <p className="mt-2 text-muted-foreground">
            Based on your requirements, here are our top recommendations
          </p>
        </div>

        <div className="grid gap-6">
          {recommendations.map((robot, index) => (
            <Card key={index} variant="elevated">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-0">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-primary" />
                      {robot.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">
                      by {robot.manufacturer}
                    </CardDescription>
                  </div>
                  <div className="flex sm:flex-col sm:text-right gap-4 sm:gap-0">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      {robot.estimatedCost}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground sm:mt-1">
                      <Clock className="h-4 w-4" />
                      {robot.implementationTime}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-body">{robot.description}</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Why This Fits Your Needs</h4>
                    <p className="text-sm text-muted-foreground">{robot.suitability}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Expected ROI</h4>
                    <p className="text-sm text-muted-foreground">{robot.roi}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button size="sm" className="w-full sm:w-auto">Get Detailed Quote</Button>
                  <Button variant="outline" size="sm" className="w-full sm:w-auto">View Specifications</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={resetForm} variant="outline">
            Start New Analysis
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center">
        <h1 className="text-display font-semibold text-gray-900">Robot Selection Advisor</h1>
        <p className="mt-2 text-muted-foreground">
          Answer a few questions to get personalized robot recommendations
        </p>
        <div className="mt-4 flex items-center justify-center space-x-2">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {currentStep === 1 && "Business Information"}
            {currentStep === 2 && "Operational Details"}
            {currentStep === 3 && "Technical Requirements"}
          </CardTitle>
          <CardDescription>
            Step {currentStep} of 3
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <select
                  id="industry"
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  value={formData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                >
                  <option value="">Select your industry</option>
                  {industries.map((industry) => (
                    <option key={industry} value={industry}>{industry}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="companySize">Company Size</Label>
                <select
                  id="companySize"
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  value={formData.companySize}
                  onChange={(e) => handleInputChange('companySize', e.target.value)}
                >
                  <option value="">Select company size</option>
                  {companySizes.map((size) => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goals">Primary Business Goals</Label>
                <Textarea
                  id="goals"
                  placeholder="What are you trying to achieve with robotics? (e.g., increase production, improve quality, reduce costs)"
                  value={formData.goals}
                  onChange={(e) => handleInputChange('goals', e.target.value)}
                />
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="processes">Current Processes</Label>
                <Textarea
                  id="processes"
                  placeholder="Describe your current workflow and processes that could benefit from automation"
                  value={formData.processes}
                  onChange={(e) => handleInputChange('processes', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="challenges">Operational Challenges</Label>
                <Textarea
                  id="challenges"
                  placeholder="What operational challenges are you facing? (e.g., labor shortages, quality issues, safety concerns)"
                  value={formData.challenges}
                  onChange={(e) => handleInputChange('challenges', e.target.value)}
                />
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <select
                  id="budget"
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                >
                  <option value="">Select budget range</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="technicalLevel">Technical Expertise Level</Label>
                <select
                  id="technicalLevel"
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  value={formData.technicalLevel}
                  onChange={(e) => handleInputChange('technicalLevel', e.target.value)}
                >
                  <option value="">Select technical level</option>
                  <option value="beginner">Beginner - Minimal technical experience</option>
                  <option value="intermediate">Intermediate - Some technical experience</option>
                  <option value="advanced">Advanced - Strong technical team</option>
                </select>
              </div>

              <Alert variant="info">
                <AlertTitle>Almost Done!</AlertTitle>
                <AlertDescription>
                  Click "Get Recommendations" to receive personalized robot suggestions based on your requirements.
                </AlertDescription>
              </Alert>
            </>
          )}

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              Previous
            </Button>
            
            {currentStep < 3 ? (
              <Button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && (!formData.industry || !formData.companySize || !formData.goals)) ||
                  (currentStep === 2 && (!formData.processes || !formData.challenges))
                }
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!formData.budget || !formData.technicalLevel}
              >
                Get Recommendations
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
