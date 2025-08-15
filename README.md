# RoboBench - Robotics Integration Platform

A comprehensive platform for SMEs to select, integrate, and track the performance of robotics solutions.

## Features

- **Robot Selection Advisor**: AI-powered recommendations based on business needs
- **Workflow Integration Guide**: Step-by-step guidance for successful robot integration
- **Performance Analytics**: Comprehensive dashboards for tracking robot performance
- **Predictive Maintenance**: Basic alerts for potential issues

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure your API keys
4. Start the development server: `npm run dev`

## Environment Variables

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `VITE_OPENAI_API_KEY`: Your OpenAI API key for AI-powered recommendations
- `VITE_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key for payments

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Backend**: Supabase
- **AI**: OpenAI API
- **Payments**: Stripe

## Business Model

- Basic Plan: $29/month - Basic analytics and robot recommendations
- Advanced Plan: $99/month - Advanced integration tools and predictive maintenance

## Core Components

### Robot Selection Advisor
Guides users through a questionnaire to recommend suitable robotic solutions based on:
- Industry type
- Company size  
- Business goals
- Technical expertise level
- Budget constraints

### Workflow Integration Guide
Provides structured guidance through 6 key phases:
1. Pre-integration assessment
2. Team preparation
3. Infrastructure setup
4. Safety implementation
5. Process integration
6. Performance monitoring

### Performance Analytics
Tracks key metrics including:
- Robot uptime and availability
- Output volume and efficiency
- Error rates and quality metrics
- Cost savings and ROI calculations

### Predictive Maintenance
Basic alerting system for:
- Performance degradation detection
- Maintenance schedule recommendations
- Anomaly detection in robot behavior

## Getting Support

For questions about setup or usage, please refer to the documentation or contact support.