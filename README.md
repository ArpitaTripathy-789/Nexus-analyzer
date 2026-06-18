# Nexus - AI-Driven Competitor Analysis & Lead Generation

Nexus is a strategic tool for founders to analyze their market landscape, identify feature gaps, and generate high-quality sales leads using AI.

## 🔗 Live Link
[PASTE YOUR VERCEL URL HERE]

## 🚀 Key Features
- **Automated Competitor Analysis**: Identifies 5 key competitors with pricing and feature sets.
- **Interactive Visualizations**: Pricing comparison charts and a feature matrix.
- **Lead Generation**: Targets decision-makers with confidence scores.
- **Actionable Insights**: AI-generated "Top 5" recommendations for features and market gaps.
- **Export Functionality**: Download lead data as CSV for CRM integration.

## 🛠️ Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Inference**: Groq (Llama-3.3-70b-versatile) - chosen for ultra-fast response times.
- **Charts**: Recharts
- **Styling**: Tailwind CSS

## 🏗️ Architecture
The application uses a **Serverless Route Handler** as a secure proxy to the Groq API. This ensures API keys are never exposed to the client. We use **TypeScript interfaces** throughout to ensure data consistency between the AI response and the UI components.

## 📝 Assumptions
- Pricing data is normalized to a monthly numeric value for visualization purposes.
- Confidence scores are generated based on the specificity of the product description provided.