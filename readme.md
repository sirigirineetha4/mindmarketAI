# 🧠 MarketMind AI - AI-Powered Marketing Intelligence Platform

## 📋 Project Overview

MarketMind AI is a revolutionary marketing intelligence platform that leverages advanced artificial intelligence to transform how businesses approach marketing. The platform combines machine learning, natural language processing, and predictive analytics to deliver actionable insights that drive real results.

## ✨ Features

### 🎯 AI Campaign Generator
- Create comprehensive marketing campaigns tailored to your product, audience, and budget
- Multi-channel strategy recommendations
- Budget optimization suggestions
- Platform-specific content adaptation

### 💼 Sales Pitch Generator
- Generate persuasive, personalized sales pitches
- Customer persona-based messaging
- Psychology-backed copywriting
- Multiple pitch variations

### 📊 Market Insights Engine
- Real-time trend analysis
- Competitive landscape mapping
- Demand forecasting
- Market gap identification

### ⚡ Predictive Lead Scoring
- AI-powered conversion probability calculation
- Multi-factor scoring algorithm
- Lead quality categorization
- Actionable recommendations

## 🛠️ Technology Stack

**Frontend:**
- React 18.2.0
- React Router DOM 6.14.0
- Tailwind CSS 3.3.2
- Axios 1.4.0
- React Toastify 9.1.3

**Backend:**
- FastAPI
- Python 3.x
- OpenRouter API (Llama 3 8B Instruct)
- CORS middleware

## 📁 Project Structure

```
marketmind/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── Analytics.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── FeaturesPage.js
│   │   │   ├── CampaignPage.js
│   │   │   ├── SalesPitchPage.js
│   │   │   ├── MarketInsightsPage.js
│   │   │   └── LeadScoringPage.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
└── backend/
    ├── main.py
    └── .env
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Python 3.8+
- npm or yarn
- OpenRouter API key

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd marketmind/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd marketmind/backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install fastapi uvicorn httpx python-dotenv pydantic
```

4. Create a `.env` file in the backend directory:
```env
OPENROUTER_API_KEY=your_api_key_here
```

5. Run the backend server:
```bash
uvicorn main:app --reload
```

The backend will run on `http://127.0.0.1:8000`

## 📝 File Placement Guide

### Frontend Files

Place these files in `marketmind/frontend/src/`:

**Main App File:**
- `App.js` → `src/App.js`

**Components (create `components` folder):**
- `Navbar.js` → `src/components/Navbar.js`
- `Footer.js` → `src/components/Footer.js`
- `Analytics.js` → `src/components/Analytics.js`

**Pages (create `pages` folder):**
- `HomePage.js` → `src/pages/HomePage.js`
- `FeaturesPage.js` → `src/pages/FeaturesPage.js`
- `CampaignPage.js` → `src/pages/CampaignPage.js`
- `SalesPitchPage.js` → `src/pages/SalesPitchPage.js`
- `MarketInsightsPage.js` → `src/pages/MarketInsightsPage.js`
- `LeadScoringPage.js` → `src/pages/LeadScoringPage.js`

**Configuration:**
- `package.json` → `frontend/package.json` (replace existing)
- `tailwind.config.js` → `frontend/tailwind.config.js` (keep existing)
- `index.css` → `src/index.css` (keep existing)

### Backend Files
Your existing backend structure is perfect - no changes needed!

## 🎨 Design Features

- ✅ Modern gradient backgrounds
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Professional color schemes per feature
- ✅ Interactive UI elements
- ✅ Clean, formatted output displays
- ✅ Visual score displays with progress indicators
- ✅ Comprehensive example datasets

## 🔌 API Endpoints (Preserved)

All backend connections remain unchanged:

- `POST /generate-campaign` - Campaign generation
- `POST /sales-pitch` - Sales pitch creation
- `POST /market-insights` - Market analysis
- `POST /lead-score` - Lead scoring calculation

## 🎯 Key Improvements

1. **Routing System**: Separate pages for each feature
2. **Enhanced UI**: Professional gradients, shadows, and animations
3. **Formatted Outputs**: Structured display instead of raw text
4. **Rich Content**: Comprehensive information on each page
5. **Mobile Responsive**: Works perfectly on all devices
6. **Better UX**: Examples, tooltips, and guidance throughout
7. **Analytics Dashboard**: Real-time stats and activity feed

## 📱 Pages

- **Home** (`/`) - Overview, stats, and quick access
- **Features** (`/features`) - Detailed feature explanations
- **Campaign Generator** (`/campaign-generator`) - Create marketing campaigns
- **Sales Pitch** (`/sales-pitch`) - Generate sales pitches
- **Market Insights** (`/market-insights`) - Market analysis tool
- **Lead Scoring** (`/lead-scoring`) - Predict conversion rates

## 🎨 Color Themes

- **Campaign Generator**: Blue/Cyan
- **Sales Pitch**: Purple/Pink
- **Market Insights**: Orange/Red
- **Lead Scoring**: Green/Emerald

## 🐛 Troubleshooting

**Issue: Module not found errors**
- Solution: Run `npm install` to install all dependencies

**Issue: Backend connection errors**
- Solution: Ensure backend is running on port 8000
- Check CORS settings in main.py

**Issue: Styling not loading**
- Solution: Ensure Tailwind is properly configured
- Run `npm start` to rebuild

## 📧 Support

For issues or questions, please refer to the project documentation or contact the development team.

## 📄 License

This project is proprietary software. All rights reserved.

---

**Built with using React, FastAPI, and AI**