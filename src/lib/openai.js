import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateRobotRecommendations(userInputs) {
  try {
    const prompt = `
      Based on the following business requirements, recommend 2-3 suitable robotic solutions:
      
      Industry: ${userInputs.industry}
      Company Size: ${userInputs.companySize}
      Primary Goals: ${userInputs.goals}
      Current Processes: ${userInputs.processes}
      Budget Range: ${userInputs.budget}
      Technical Expertise: ${userInputs.technicalLevel}
      
      Please provide recommendations in JSON format with:
      - name: Robot name/type
      - manufacturer: Company name
      - description: Brief description
      - suitability: Why it fits their needs
      - estimatedCost: Cost range
      - implementationTime: Time to deploy
      - roi: Expected ROI timeframe
    `

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a robotics integration expert helping SMEs select appropriate robotic solutions for their business needs.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    })

    return JSON.parse(response.choices[0].message.content)
  } catch (error) {
    console.error('Error generating recommendations:', error)
    throw error
  }
}

export async function generateWorkflowGuide(robotType, industry) {
  try {
    const prompt = `
      Create a comprehensive workflow adaptation guide for integrating ${robotType} in a ${industry} business.
      
      Include:
      1. Pre-integration checklist
      2. Staff training requirements
      3. Process modification steps
      4. Safety considerations
      5. Success metrics to track
      
      Format as a structured guide with clear action items.
    `

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a workflow optimization expert specializing in human-robot collaboration.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.6,
      max_tokens: 2000
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating workflow guide:', error)
    throw error
  }
}