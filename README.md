# Retail Price Monitor Agent - Complete Platform

> An autonomous, AI-driven competitive price intelligence platform that discovers, monitors, and analyzes competitor pricing across retail websites in real-time.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Python](https://img.shields.io/badge/python-3.10+-green)
![React](https://img.shields.io/badge/react-19+-blue)
![License](https://img.shields.io/badge/license-MIT-orange)

## 🎯 Overview

The **Retail Price Monitor Agent** is a comprehensive, full-stack platform that combines:

- **🤖 Autonomous Web Agent** - Continuously discovers competitor prices using ReAct loop reasoning
- **📊 AI-Powered Intelligence Engine** - Analyzes market positioning and generates pricing recommendations
- **🎨 Interactive Dashboard** - Real-time visualization of market trends and price analysis
- **💾 Multi-Tenant Database** - Scalable backend with per-shop data isolation

### What It Does

```
┌─────────────────────────────────────────────────────────────┐
│         AUTONOMOUS PRICE DISCOVERY & MONITORING             │
└─────────────────────────────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
   Search Web         Browse Pages      Deep Crawl
   (DuckDuckGo)      (with scoring)    (trusted sites)
        │                  │                  │
        └──────────────────┼──────────────────┘
                           ▼
                   Price Intelligence
                   ├─ Market Analysis
                   ├─ Pricing Recommendations
                   ├─ Trend Detection
                   └─ Alert Generation
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
    Dashboard          Database           Analytics
    (React UI)        (Multi-Tenant)      (Reporting)
```

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+ (for frontend)
- Supabase account ([Create free account](https://supabase.com))
- NVIDIA API key ([Get access](https://build.nvidia.com/nvidia/nvidia-nemotron-4-340b-instruct))

### 1. Frontend Setup (React Dashboard)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The dashboard will be available at `http://localhost:5173`

### 2. Backend Setup (Python Agent)

```bash
cd retail-agent

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your credentials:
# - SUPABASE_URL
# - SUPABASE_KEY
# - NVIDIA_API_KEY
```

### 3. Database Setup

```bash
# Deploy schema to Supabase
# 1. Open Supabase dashboard
# 2. Go to SQL Editor
# 3. Create new query and paste contents of: retail-agent/SCHEMA_ADDITIONS.sql
# 4. Click "Run"
```

### 4. Run the Agent

```bash
cd retail-agent

# Start agent for shop ID 1
python3 agent_engine.py 1

# Or with environment variable
AGENT_SHOP_ID=1 python3 agent_engine.py

# Run with Docker
docker-compose up --build
```

## 📋 Project Structure

```
retail-agent-3/
├── README.md                          # Main documentation
├── package.json                       # Frontend dependencies
├── tsconfig.json                      # TypeScript config
├── vite.config.js                     # Vite build config
│
├── src/                              # React Frontend
│   ├── App.jsx                       # Root component
│   ├── main.jsx                      # Entry point
│   ├── index.css                     # Global styles
│   ├── components/
│   │   ├── AgentSidebar.jsx         # Navigation sidebar
│   │   └── tabs/                    # Dashboard tabs
│   │       ├── OverviewTab.jsx      # Dashboard overview
│   │       ├── AlertsTab.jsx        # Price alerts
│   │       ├── DropsTab.jsx         # Price drops tracking
│   │       ├── VolatilityTab.jsx    # Volatility analysis
│   │       ├── MarketMapTab.jsx     # Market positioning
│   │       ├── RadarTab.jsx         # Competitor radar
│   │       └── BusinessAdvisorTab.jsx # AI advisor chat
│   ├── hooks/
│   │   └── useDashboard.js          # Dashboard state management
│   ├── views/
│   │   ├── DashboardView.jsx        # Main dashboard layout
│   │   └── SetupView.jsx            # Initial setup wizard
│   └── data/
│       ├── constants.js             # App constants
│       └── mockDataGenerator.js     # Demo data generator
│
├── retail-agent/                     # Python Backend
│   ├── agent_engine.py              # Entry point & lifecycle
│   ├── agent_core.py                # ReAct reasoning loop
│   ├── agent_memory.py              # Database observations
│   ├── agent_tools.py               # 6 callable tools
│   ├── agent_analytics.py           # Analytics features
│   │
│   ├── database.py                  # Supabase client
│   ├── shop_manager.py              # Multi-tenant support
│   ├── price_intelligence.py        # Price analysis engine
│   │
│   ├── config.py                    # Configuration & constants
│   ├── llm_client.py                # NVIDIA AI Endpoints
│   ├── scraper.py                   # DuckDuckGo scraper
│   ├── fetcher.py                   # HTTP fetching
│   ├── scorer.py                    # Page scoring algorithm
│   ├── canonicalizer.py             # URL normalization
│   ├── query_controller.py          # Query budget management
│   ├── health.py                    # Health check server
│   │
│   ├── dashboard.py                 # Streamlit dashboard
│   ├── requirements.txt             # Python dependencies
│   ├── Dockerfile                   # Container definition
│   ├── docker-compose.yml           # Multi-container setup
│   │
│   ├── .env.example                 # Environment template
│   ├── .env                         # Local credentials (⚠️ in .gitignore)
│   ├── schema.sql                   # Base schema
│   ├── SCHEMA_ADDITIONS.sql         # Retail agent tables
│   │
│   ├── README_RETAIL_AGENT.md       # Agent documentation
│   ├── ARCHITECTURE.md              # Architecture diagrams
│   ├── TECH_STACK.md                # Technology breakdown
│   ├── QUICKSTART.md                # Quick start guide
│   ├── AGENT_INTEGRATION_GUIDE.md   # Integration guide
│   ├── PRICING_INTELLIGENCE.md      # Price analysis docs
│   ├── README_PRICING.md            # Pricing system docs
│   ├── QUICK_REFERENCE.md           # Command reference
│   └── DEPLOYMENT_SUMMARY.txt       # Deployment guide
│
├── public/                          # Static assets
├── backend/                         # Backend API (if needed)
├── index.html                       # HTML entry point
└── .gitignore                       # Git ignore rules
```

## 🏗️ Architecture

### Multi-Layer Design

#### Layer 1: Agent Core (Python)
- **ReAct Loop**: Observe → Reason (LLM) → Act (Tools) → Evaluate
- **Tool Library**: Web search, page browsing, content scoring, keyword expansion, domain crawling
- **LLM Model**: NVIDIA's moonshotai/kimi-k2-instruct

#### Layer 2: Intelligence Engine (Python)
- **Price Analysis**: Statistical calculations and trend detection
- **Recommendations**: AI-generated pricing suggestions based on market data
- **Alerts**: Automatic detection of overpriced items
- **Market Analytics**: Competitor coverage and market share

#### Layer 3: Data Storage (PostgreSQL via Supabase)
- **Core Tables**: Shops, prices, keywords, domains, URLs
- **Analytics Tables**: Volatility, discovery, coverage, alerts, trends
- **Multi-Tenant Design**: Shop-specific data isolation

#### Layer 4: User Interface (React)
- **Dashboard**: Real-time visualization and analytics
- **Setup Wizard**: Easy configuration for new shops
- **Business Advisor**: AI-powered chat for strategic insights
- **Data Exploration**: Interactive charts and filters

## 🔑 Key Features

### Autonomous Price Discovery
- ✅ Continuous competitor price monitoring
- ✅ Multi-channel search (web, stores, marketplaces)
- ✅ Smart domain trust scoring
- ✅ Duplicate URL detection
- ✅ Rate-limited and respectful scraping

### AI-Powered Intelligence
- ✅ Market price analysis
- ✅ Pricing recommendations
- ✅ Price volatility tracking
- ✅ Emerging product detection
- ✅ Competitor strategic analysis

### Multi-Tenant Support
- ✅ Multiple shops/businesses
- ✅ Category-specific keyword pools
- ✅ Per-shop data isolation
- ✅ Independent agent cycles per shop

### Interactive Dashboard
- ✅ Real-time price tracking
- ✅ Market positioning visualization
- ✅ Competitor radar
- ✅ Price drop alerts
- ✅ Volatility analysis
- ✅ Business advisor chat

## 🔧 Technology Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Frontend** | React 19 | UI components |
| | Vite | Build tooling |
| | Lucide React | Icons |
| **Backend** | Python 3.10+ | Agent logic |
| | FastAPI/Asyncio | Async operations |
| **LLM** | NVIDIA Endpoints | LLM inference |
| | moonshotai/kimi-k2 | Reasoning model |
| **Web Scraping** | DuckDuckGo | Search engine |
| | HTTPX | Async HTTP |
| | BeautifulSoup4 | HTML parsing |
| **Database** | Supabase | PostgreSQL managed |
| | supabase-py | Python client |
| **Monitoring** | Streamlit | Analytics dashboard |
| **Deployment** | Docker | Container image |
| | Supabase | Cloud database |

## 📊 Database Schema

### Core Tables
- **shops** - Multi-tenant master table
- **competitor_prices** - Collected price data
- **keyword_pool** - Search vocabulary
- **domains** - Domain trust scores
- **urls_processed** - Processing history

### Analytics Tables
- **product_metadata** - Product tracking
- **product_volatility** - Price variation analysis
- **competitor_coverage** - Market share data
- **price_alerts** - Auto-generated alerts
- **product_discovery_log** - Discovery events

## 🚢 Deployment

### Docker Deployment

```bash
cd retail-agent

# Build and run with Docker Compose
docker-compose up --build

# Run with background option
docker-compose up -d

# View logs
docker-compose logs -f retail-agent

# Stop services
docker-compose down
```

### Production Considerations

1. **Environment Variables**: Use `.env` file (never commit credentials)
2. **Scaling**: Run multiple agent instances for different shops
3. **Database**: Use managed Supabase for reliability
4. **Monitoring**: Enable health check endpoint (`/health`)
5. **Rate Limiting**: Agent respects crawl delays and handles 429 responses

## 🔐 Security

### Best Practices

- ✅ **Never commit credentials**: All secrets in `.env` (excluded via `.gitignore`)
- ✅ **Environment variables**: Use production secrets manager
- ✅ **API keys**: Rotate regularly via Supabase dashboard
- ✅ **Row-level security**: Implement RLS for multi-tenant isolation
- ✅ **HTTPS only**: Use SSL/TLS in production
- ✅ **Rate limiting**: Respectful crawling with delays

### Environment Configuration

```bash
# Copy example file
cp retail-agent/.env.example retail-agent/.env

# Edit with your credentials
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
NVIDIA_API_KEY=your_key

# Never commit
git add .gitignore  # Ensure .env is ignored
```

## 📚 Documentation

- [Agent Documentation](retail-agent/README_RETAIL_AGENT.md) - Detailed agent specs
- [Architecture Guide](retail-agent/ARCHITECTURE.md) - System design diagrams
- [Tech Stack](retail-agent/TECH_STACK.md) - Technology breakdown
- [Quick Start](retail-agent/QUICKSTART.md) - 5-minute setup
- [Integration Guide](retail-agent/AGENT_INTEGRATION_GUIDE.md) - API integration
- [Pricing Intelligence](retail-agent/PRICING_INTELLIGENCE.md) - Price analysis engine
- [Deployment Summary](retail-agent/DEPLOYMENT_SUMMARY.txt) - Production deployment

## 🎓 Usage Examples

### Example 1: Start Agent for Shop

```bash
cd retail-agent
python3 agent_engine.py 1
```

### Example 2: Create New Shop

```bash
python3 -c "
from shop_manager import ShopManager
from database import SupabaseStore
import asyncio

async def create():
    db = SupabaseStore()
    mgr = ShopManager(db)
    shop = await mgr.create_shop(
        shop_name='MyStore',
        shop_domain='mystore.com',
        category='electronics'
    )
    print(f'Created shop ID: {shop.id}')

asyncio.run(create())
"
```

### Example 3: Access Dashboard

```bash
# Streamlit analytics
cd retail-agent
python3 -m streamlit run dashboard.py

# Or React dashboard
npm run dev  # From project root
```

## 🐛 Troubleshooting

### Common Issues

**Agent won't connect to database**
```bash
# Verify .env file exists and has correct credentials
cat retail-agent/.env
# Check Supabase project is active
# Verify API key has service_role permissions
```

**NVIDIA API errors**
```bash
# Check API key is valid
# Verify you have available quota
# Check NVIDIA Endpoints service status
```

**Schema not found in database**
```bash
# Run SCHEMA_ADDITIONS.sql in Supabase SQL editor
# Verify all tables created: SELECT * FROM shops;
```

## 📞 Support & Contributing

- 📖 See [detailed documentation](retail-agent/) for complete guides
- 🐛 Report issues via the project issue tracker
- 💡 Contribute improvements via pull requests

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with [Supabase](https://supabase.com) for database
- LLM powered by [NVIDIA AI Endpoints](https://build.nvidia.com)
- Search via [DuckDuckGo](https://duckduckgo.com)
- Frontend with [React](https://react.dev)

---

**Last Updated**: March 2026  
**Version**: 1.0.0  
**Status**: Production Ready
