# RAG Founder Search Demo

A sophisticated RAG (Retrieval-Augmented Generation) chat application for discovering startup founders using natural language queries. Search through 700+ founder profiles with intelligent matching and contextual results.

## 🚀 Live Demo: https://founderrag.netlify.app/

**Try it now**: Search for founders using natural language like "AI founders in healthcare" or "Series A fintech startups in Asia"

## 🎯 Project Overview

This is a working demonstration of a RAG chat system that:
- Accepts natural language queries about startup founders
- Returns top 3-5 matching results with relevance scoring
- Shows detailed founder profiles with expandable information  
- Provides clear citations showing which fields matched
- Simulates real RAG behavior using intelligent text matching

## 📊 Dataset Sample (12 of 700 founders)

```csv
id,founder_name,role,company,location,stage,keywords,idea_snippet
f001,Sarah Chen,Founder,NeuralNext AI,San Francisco USA,series A,AI automation enterprise,"Building autonomous AI agents for complex business operations"
f002,Marcus Rodriguez,Co-founder,QuantumLeap Technologies,Austin USA,seed,quantum computing cloud,"Quantum computing cloud platform for mainstream developers"  
f003,Priya Patel,Founder,HealthSynth,Boston USA,series A,healthtech AI drug discovery,"AI-powered drug discovery reducing pharma R&D from 10 to 2 years"
f004,Alex Thompson,Founder,CyberGuard AI,London UK,seed,cybersecurity AI prevention,"Real-time AI cybersecurity predicting attacks before they happen"
f005,Emma Wilson,Co-founder,GreenTech Ventures,Berlin Germany,pre-seed,climate tech carbon capture,"Carbon capture technology using engineered algae at industrial scale"
f006,David Kim,Founder,RoboticsWare,Seoul South Korea,seed,robotics healthcare eldercare,"Humanoid robots for elder care with companionship and medical monitoring"
f007,Lisa Anderson,Co-founder,EduTechPro,Vancouver Canada,growth,edtech AI personalization,"Personalized AI tutoring adapting to each student's learning style"
f008,Mohammed Al-Rashid,Founder,FinanceChain,Dubai UAE,series A,fintech blockchain payments,"Blockchain cross-border payments platform for Middle East and Africa"
f009,Anna Kowalski,Co-founder,SpaceVision,Warsaw Poland,pre-seed,space tech agriculture satellite,"Satellite imagery AI for precision agriculture and crop optimization"
f010,Carlos Mendoza,Founder,BiotechPlus,Mexico City Mexico,seed,biotech gene therapy rare diseases,"Gene therapy platform for rare diseases in Latin American populations"
f011,Rachel Foster,Founder,OceanTech Solutions,Sydney Australia,pre-seed,ocean tech drones environmental,"Underwater drone swarms for ocean cleanup and marine monitoring"
f012,Yuki Tanaka,Co-founder,SmartCity Labs,Tokyo Japan,growth,IoT smart cities infrastructure,"IoT platform for smart city infrastructure and energy management optimization"
```

## 🏗 Technical Architecture

**Frontend**: React 18 + TypeScript + Tailwind CSS + Shadcn/UI  
**Search Engine**: Intelligent text matching with weighted field scoring  
**Deployment**: Lovable platform with instant preview  
**Design**: Dark AI theme with blue/green gradients  

## 🔍 Search Features

- **Natural Language Queries**: "Find AI founders in healthcare" 
- **Multi-field Search**: Searches names, companies, ideas, keywords, locations
- **Relevance Scoring**: Weighted algorithm prioritizing exact matches
- **Field Citations**: Shows exactly which fields matched your query
- **Expandable Results**: "Show more" reveals full founder details
- **Responsive Design**: Works perfectly on desktop and mobile

## 🚀 Usage Examples

Try these sample queries:
- `AI founders in healthcare` 
- `Series A fintech startups in Asia`
- `Climate tech pre-seed founders`
- `Robotics companies in Japan`
- `Drug discovery biotech Series A`

## 🛠 Running Locally

```bash
# Clone the repository
git clone <repo-url>
cd rag-founder-search

# Install dependencies  
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📋 Assignment Requirements Met

✅ **Working deployed demo** with public URL  
✅ **700-row founder dataset** with all required columns  
✅ **Natural language queries** returning top 3-5 matches  
✅ **Complete chat UX** with query box and formatted results  
✅ **Field citations** showing match provenance with row IDs  
✅ **Show more functionality** revealing full founder details  
✅ **Full source code** ready to run and build  
✅ **Design documentation** explaining architecture and deployment  
✅ **Edge case handling** with comprehensive error states  

## 🏢 Production Deployment Strategy

**Hosting**: Vercel serverless with Supabase backend  
**Authentication**: Supabase Auth with Row Level Security  
**True RAG**: OpenAI embeddings + Pinecone vector search  
**Security**: JWT tokens, rate limiting, environment variables  
**Monitoring**: Vercel Analytics + error tracking  

See `DESIGN_NOTES.md` for complete technical specifications.

## 🎨 Design Highlights

- **AI-themed dark interface** with sophisticated gradients
- **Semantic design system** with consistent color tokens
- **Smooth animations** and micro-interactions
- **Accessible design** with proper contrast and keyboard navigation
- **Mobile-first responsive** layout optimization

Built with ❤️ for the Generalist Intern Tech Assignment
