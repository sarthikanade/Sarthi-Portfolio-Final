import { useState, useEffect } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import {
  BarChart3, Database, LineChart, PieChart, TrendingUp, Code,
  Table2, FileSpreadsheet, Mail, Linkedin, Github, Twitter,
  Download, ExternalLink, ArrowLeft, CheckCircle, Users, Zap, Target, Brain
} from 'lucide-react';
import profilePhoto from '../imports/WhatsApp_Image_2026-04-28_at_1.39.52_AM.jpeg';
import svgPaths from '../imports/ModernLogoDesignForSarthi/svg-mymnahrzdj';
import utsTrainLogo from '../imports/LandingScreen4/1a4c78863942e18aee9244115ffb2792c3f1d0ef.png';
import utsRailLine from '../imports/LandingScreen4/fb0b566dbdb3a1ae5c3eae4faec362d0bb68b62a.png';
import LandingScreen from '../imports/LandingScreen4/LandingScreen4';
import HomeScreen from '../imports/HomeScreen/HomeScreen';
import MapStationSelection from '../imports/MapStationSelection/MapStationSelection';
import TicketBoookingInfo from '../imports/TicketBoookingInfo/TicketBoookingInfo';
import NextTrains from '../imports/NextTrains/NextTrains';
import FinalTicket from '../imports/FinalTicket/FinalTicket';
import Profile from '../imports/Profile1/Profile1';
import ShowTicket from '../imports/ShowTicket/ShowTicket';
import CanTicket from '../imports/CanTicket/CanTicket';

type ActiveProject = null | 'sales' | 'customer' | 'uts';

function SHexLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 95 95.3541" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="slogo_blur_outer" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" x="0" y="0" width="95" height="95.3541">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
          <feGaussianBlur stdDeviation="3" result="effect1_foregroundBlur" />
        </filter>
        <filter id="slogo_blur_s" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" x="24.5" y="24.6771" width="46" height="48">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
          <feGaussianBlur stdDeviation="3" result="effect1_foregroundBlur" />
        </filter>
        <linearGradient id="slogo_grad_outer" x1="7.5" y1="7.67705" x2="87.5" y2="87.6771" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id="slogo_grad_s" x1="32.5" y1="32.6771" x2="64.4335" y2="62.6147" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <g filter="url(#slogo_blur_outer)">
        <path d={svgPaths.p136db000} stroke="url(#slogo_grad_outer)" strokeWidth="3" />
      </g>
      <path d={svgPaths.pb095500} opacity="0.4" stroke="#3B82F6" strokeWidth="1.5" />
      <g filter="url(#slogo_blur_s)">
        <path d={svgPaths.p22314680} stroke="url(#slogo_grad_s)" strokeLinecap="round" strokeWidth="4" />
      </g>
      <path d={svgPaths.p22314680} stroke="url(#slogo_grad_s)" strokeLinecap="round" strokeWidth="2" />
      <path d={svgPaths.p180f5900} fill="#3B82F6" />
      <path d={svgPaths.p3d5c0580} fill="#A855F7" />
      <path d={svgPaths.p2546c670} fill="#3B82F6" />
    </svg>
  );
}

function PhoneMockup({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 flex-shrink-0">
      <div
        className="relative rounded-[2.2rem] border-[5px] border-slate-800 overflow-hidden shadow-2xl bg-black"
        style={{ width: '195px', height: '422px' }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[1.6rem]">
          <div style={{ width: '390px', height: '844px', transform: 'scale(0.5)', transformOrigin: 'top left' }}>
            {children}
          </div>
        </div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-800 rounded-full z-10" />
      </div>
      <span className="text-xs font-medium text-slate-500 text-center" style={{ maxWidth: '180px' }}>{label}</span>
    </div>
  );
}

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <button
      onClick={onBack}
      className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors group"
    >
      <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
        <ArrowLeft className="w-5 h-5" />
      </div>
      <span className="font-medium">Back to Portfolio</span>
    </button>
  );
}

function SalesDashboardPage({ onBack }: { onBack: () => void }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-8 py-4 flex justify-between items-center">
          <BackButton onBack={onBack} />
          <div className="flex items-center gap-2">
            <SHexLogo size={28} />
            <span className="text-slate-600 font-medium">Sarthi Kanade</span>
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-5xl mx-auto px-8">
          <div className="flex gap-3 mb-4">
            {['Power BI', 'SQL', 'Python'].map((t) => (
              <span key={t} className="px-3 py-1 bg-white/20 rounded-full text-sm">{t}</span>
            ))}
          </div>
          <h1 className="text-4xl font-bold mb-4">Sales Performance Dashboard</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            An interactive, multi-region sales analytics platform that transformed raw transactional data into
            strategic intelligence — cutting reporting time by 60% and surfacing patterns invisible to the team.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 -mt-8">
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 h-72">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
            alt="Sales Dashboard"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12 space-y-16">
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Problem Statement</h2>
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
            <p className="text-slate-600 leading-relaxed mb-4">
              The sales team operated with fragmented data spread across 12+ Excel files updated manually each week.
              Regional managers spent 6–8 hours per week compiling reports, and even then the data was 3–5 days old
              by the time decisions were made. Key questions like "Which product lines are underperforming?" had no
              reliable, real-time answer.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Leadership needed a single source of truth: a live dashboard connecting sales data, targets, and
              territory performance in one place, accessible to all stakeholders without requiring SQL expertise.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Approach & Methodology</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Data Pipeline', desc: 'Built an automated ETL pipeline pulling from CRM, ERP, and manual uploads into a central SQL Server data warehouse. Scheduled daily refreshes at 6AM.' },
              { step: '02', title: 'Analysis Layer', desc: 'Wrote 40+ optimized SQL queries and Python scripts for trend analysis, rolling averages, YoY comparisons, and anomaly detection across 18 months of history.' },
              { step: '03', title: 'Visualization', desc: 'Designed interactive Power BI dashboards with drill-through from company → region → rep → product, with mobile-responsive layouts for field teams.' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <div className="text-3xl font-black text-blue-100 mb-2">{item.step}</div>
                <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Key Features</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: BarChart3, title: 'Regional Performance Comparison', desc: 'Side-by-side view of all 8 sales regions against quota, with traffic-light status indicators.' },
              { icon: TrendingUp, title: 'Trend Analysis & Forecasting', desc: 'Rolling 13-week trends with automatic seasonality-adjusted forecasts for each product category.' },
              { icon: Target, title: 'KPI Scorecards', desc: 'Executive-level summary of revenue, margin, win rate, and pipeline health updated daily.' },
              { icon: Zap, title: 'Automated Alerts', desc: 'Email alerts triggered when any region drops below 80% of weekly target, enabling proactive intervention.' },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">{feature.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {['SQL Server', 'Python (pandas, sqlalchemy)', 'Power BI', 'DAX', 'Azure Data Factory', 'Excel (legacy layer)', 'SharePoint'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium shadow-sm text-sm">{tech}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Outcomes & Impact</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { value: '60%', label: 'Reporting time saved', sub: 'From 8 hours to 3 hours/week per manager' },
              { value: '3 days', label: 'Faster data freshness', sub: 'Live data vs. weekly manual exports' },
              { value: '2 regions', label: 'Underperformers caught', sub: '2 months before quarter-end' },
              { value: '35%', label: 'Forecast accuracy gain', sub: 'Vs. previous extrapolation method' },
            ].map((stat) => (
              <div key={stat.value} className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6 text-center shadow-md">
                <div className="text-3xl font-black mb-1">{stat.value}</div>
                <div className="text-blue-100 text-xs font-medium uppercase tracking-wide mb-2">{stat.label}</div>
                <div className="text-blue-200 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Key Learnings</h2>
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm space-y-4">
            {[
              "Stakeholder alignment before building saves more time than any technical optimization. A week on requirements interviews prevented three rounds of design rework.",
              "Data quality issues are discovered late, never early. Investing in automated validation checks paid dividends across every subsequent project.",
              "The most-used feature wasn't planned — the 'compare to last year' toggle was added in week 2 based on a regional manager's offhand comment, and became the most-clicked element.",
            ].map((learning, i) => (
              <div key={i} className="flex gap-4 items-start">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-slate-600 leading-relaxed">{learning}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function CustomerBehaviourPage({ onBack }: { onBack: () => void }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-8 py-4 flex justify-between items-center">
          <BackButton onBack={onBack} />
          <div className="flex items-center gap-2">
            <SHexLogo size={28} />
            <span className="text-slate-600 font-medium">Sarthi Kanade</span>
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-br from-violet-600 to-purple-800 text-white py-16">
        <div className="max-w-5xl mx-auto px-8">
          <div className="flex gap-3 mb-4">
            {['Python', 'Machine Learning', 'Tableau'].map((t) => (
              <span key={t} className="px-3 py-1 bg-white/20 rounded-full text-sm">{t}</span>
            ))}
          </div>
          <h1 className="text-4xl font-bold mb-4">Customer Behaviour Analysis</h1>
          <p className="text-purple-100 text-lg max-w-2xl">
            A machine learning-powered churn prediction system that identified at-risk customers 60 days in advance,
            enabling targeted retention campaigns that recovered $2M in annual recurring revenue.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 -mt-8">
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 h-72">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
            alt="Customer Analysis"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12 space-y-16">
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Problem Statement</h2>
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
            <p className="text-slate-600 leading-relaxed mb-4">
              An e-commerce client was experiencing 15% annual customer churn — well above the 8% industry benchmark.
              The retention team was operating reactively, reaching out to customers only after they had already lapsed.
              By that point, win-back rates were below 5%.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The challenge: identify customers showing early signs of disengagement while there is still a meaningful
              window to intervene, at scale across a 250,000-customer base without overwhelming the retention team.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Approach & Methodology</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { step: '01', title: 'RFM Segmentation', desc: 'Segmented the entire customer base by Recency, Frequency, and Monetary value. Identified 6 behavioural clusters revealing hidden patterns in purchase cycles.' },
              { step: '02', title: 'Feature Engineering', desc: 'Engineered 47 predictive features from raw transaction logs: inter-purchase gap trends, category drift, session frequency decay, and support ticket history.' },
              { step: '03', title: 'ML Model Training', desc: 'Trained and compared Logistic Regression, Random Forest, and XGBoost. Random Forest achieved 89% AUC with high precision on the at-risk segment.' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <div className="text-3xl font-black text-purple-100 mb-2">{item.step}</div>
                <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Key Features</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Brain, title: 'Churn Probability Scoring', desc: 'Each customer receives a daily-updated churn probability score (0–100), with a 60-day forecast horizon.' },
              { icon: Users, title: 'Behavioural Segmentation', desc: 'Automated clustering into 6 segments (Champions, At-Risk, Hibernating, etc.) with recommended actions per segment.' },
              { icon: Target, title: 'Retention Prioritization', desc: 'Prioritized list ranked by churn risk weighted by customer lifetime value — so the team focuses on the highest-impact cases first.' },
              { icon: BarChart3, title: 'Tableau Reporting Suite', desc: 'Live dashboards showing segment migration, campaign effectiveness, and model performance metrics over time.' },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">{feature.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {['Python 3.11', 'scikit-learn', 'XGBoost', 'pandas / NumPy', 'Tableau', 'PostgreSQL', 'Jupyter Notebooks', 'MLflow'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium shadow-sm text-sm">{tech}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Outcomes & Impact</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { value: '89%', label: 'Model AUC', sub: 'Validated on held-out 20% test set' },
              { value: '22%', label: 'Churn reduction', sub: 'Measured over 6-month post-launch period' },
              { value: '$2M', label: 'ARR recovered', sub: 'From targeted retention campaigns' },
              { value: '60 days', label: 'Prediction horizon', sub: 'Vs. 0 days (reactive) previously' },
            ].map((stat) => (
              <div key={stat.value} className="bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-xl p-6 text-center shadow-md">
                <div className="text-3xl font-black mb-1">{stat.value}</div>
                <div className="text-purple-100 text-xs font-medium uppercase tracking-wide mb-2">{stat.label}</div>
                <div className="text-purple-200 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Key Learnings</h2>
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm space-y-4">
            {[
              "Model explainability matters more than raw accuracy. Switching from XGBoost (91% AUC) to Random Forest (89% AUC) was the right call because the retention team could understand and trust the feature importances.",
              "Precision on the at-risk class is more valuable than overall accuracy. An early model had 93% accuracy but low precision, flagging too many low-risk customers and burning out the retention team.",
              "Feedback loops are the hardest part. Measuring whether a retention outreach actually prevented churn requires careful holdout group design — something to build in from day one on future projects.",
            ].map((learning, i) => (
              <div key={i} className="flex gap-4 items-start">
                <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <p className="text-slate-600 leading-relaxed">{learning}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function UTSRedesignPage({ onBack }: { onBack: () => void }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const screens = [
    { component: <LandingScreen />, label: 'Onboarding / Landing' },
    { component: <HomeScreen />, label: 'Home Screen' },
    { component: <MapStationSelection />, label: 'Map Station Selection' },
    { component: <TicketBoookingInfo />, label: 'Ticket Booking Info' },
    { component: <NextTrains />, label: 'Next Trains' },
    { component: <FinalTicket />, label: 'Final Ticket' },
    { component: <ShowTicket />, label: 'My Tickets' },
    { component: <CanTicket />, label: 'Cancel Ticket' },
    { component: <Profile />, label: 'User Profile' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">
          <BackButton onBack={onBack} />
          <div className="flex items-center gap-2">
            <SHexLogo size={28} />
            <span className="text-slate-600 font-medium">Sarthi Kanade</span>
          </div>
        </div>
      </header>

      <div className="py-16 text-white" style={{ backgroundImage: 'linear-gradient(-64.8463deg, rgb(254, 110, 30) 37.682%, rgb(248, 155, 59) 96.354%)' }}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex gap-3 mb-4">
            {['UI/UX Design', 'Mobile App', 'Figma'].map((t) => (
              <span key={t} className="px-3 py-1 bg-white/20 rounded-full text-sm">{t}</span>
            ))}
          </div>
          <h1 className="text-4xl font-bold mb-4">UTS App Redesign</h1>
          <p className="text-orange-100 text-lg max-w-2xl">
            A ground-up redesign of the Indian Railways Unreserved Ticketing System mobile app —
            targeting Mumbai local train commuters who book 2–3 trips daily on a system built in 2014.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12 space-y-16">
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">The Problem with the Old UTS App</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
              <p className="text-slate-600 leading-relaxed mb-4">
                The original UTS app was functional but punishing. To book a single unreserved ticket, a commuter
                needed to navigate 7+ screens, fill in 12 form fields, and deal with an interface unchanged since
                2014. For daily commuters catching a 5:22pm local, every second counts.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Common complaints: cannot find booked tickets quickly, confusing station search, no real-time train
                arrival info, and a cancel flow buried under three menus. The app had a 2.1★ rating on the Play
                Store, with "confusing" and "slow" appearing in 60% of reviews.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">Pain Points Identified</h3>
              <div className="space-y-3">
                {[
                  'Station selection required typing exact names — no search suggestions',
                  'No real-time train arrival information integrated into the booking flow',
                  'Booked ticket was hard to access quickly at the platform gate',
                  'Cancel flow required 4 confirmation screens',
                  'No map view to verify the correct station before booking',
                  'No saved stations or frequent routes',
                ].map((pain, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                    <p className="text-slate-600 text-sm">{pain}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Research Findings</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { title: 'User Interviews', desc: 'Interviewed 12 daily commuters at Ghatkopar and Thane stations. 9 of 12 said they defaulted to buying physical tickets during peak hours because the app "wastes time". Key insight: speed of booking is the #1 priority.', count: '12', unit: 'interviews' },
              { title: 'Usability Testing', desc: 'Ran task-completion tests with 8 participants on the existing app. Average time to book a ticket: 4 min 23 sec. Target for redesign: under 90 seconds. The station search and train type selection were the biggest time sinks.', count: '4m 23s', unit: 'avg booking time' },
              { title: 'Competitive Analysis', desc: "Benchmarked against IRCTC Rail Connect, Paytm Travel, and Singapore's SG Trains. Key opportunity: combining real-time next train info with the booking flow in one place — none of the competitors had this.", count: '3', unit: 'apps analysed' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-black text-orange-500">{item.count}</span>
                  <span className="text-sm text-slate-500">{item.unit}</span>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Redesigned User Journey</h2>
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-0 overflow-x-auto pb-4">
              {[
                { screen: '01', name: 'Landing', desc: 'Fast login & onboarding' },
                { screen: '02', name: 'Home', desc: 'Book, Show, Cancel in 1 tap' },
                { screen: '03', name: 'Map', desc: 'Visual station selection' },
                { screen: '04', name: 'Booking', desc: 'Passenger & class details' },
                { screen: '05', name: 'Next Trains', desc: 'Choose your train live' },
                { screen: '06', name: 'Ticket', desc: 'Paperless ticket issued' },
              ].map((step, i, arr) => (
                <div key={step.screen} className="flex items-center flex-shrink-0">
                  <div className="flex flex-col items-center gap-2 w-28">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white flex items-center justify-center text-sm font-bold shadow-md">
                      {step.screen}
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-slate-800 text-sm">{step.name}</div>
                      <div className="text-slate-500 text-xs">{step.desc}</div>
                    </div>
                  </div>
                  {i < arr.length - 1 && <div className="w-8 h-px bg-orange-200 flex-shrink-0 mb-6" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Key Design Decisions</h2>
          <div className="space-y-4">
            {[
              { title: 'Integrated Next Trains in the Booking Flow', desc: 'The original app forced users to close booking, open a separate screen, check trains, then re-open booking. The redesign shows live next trains after station selection — the most requested feature in interviews.' },
              { title: 'Map-First Station Selection', desc: "Users selecting stations like 'Thane' often boarded the wrong line (Central vs. Trans-Harbour). The map view makes line and direction visually obvious before confirming, reducing wrong-station bookings." },
              { title: 'One-Tap Access to Active Tickets', desc: 'Active tickets are surfaced on the home screen with a single tap. At the gate you need your ticket in under 3 seconds — the redesign makes this possible without navigating menus.' },
              { title: 'Streamlined Cancel to 2 Screens', desc: "The original 4-screen cancel flow was reduced to: view ticket → confirm cancel. Refund info is shown upfront so users aren't surprised, which was a primary frustration in review analysis." },
            ].map((decision, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                  {decision.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">{decision.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Visual Design System</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">Color System</h3>
              <div className="space-y-3">
                {[
                  { color: '#FE6E1E', name: 'Primary Orange', desc: 'Indian Railways brand; warm, action-oriented' },
                  { color: '#F89B3B', name: 'Secondary Amber', desc: 'Gradient partner for depth and warmth' },
                  { color: '#0072DC', name: 'Train Blue', desc: 'From/To selection and train status cards' },
                  { color: '#FF2D20', name: 'Alert Red', desc: 'Delayed trains, cancellations, warnings' },
                  { color: '#159400', name: 'On-Time Green', desc: 'On-schedule trains, successful bookings' },
                ].map((c) => (
                  <div key={c.color} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg shadow-sm flex-shrink-0" style={{ backgroundColor: c.color }} />
                    <div>
                      <div className="font-medium text-slate-800 text-sm">{c.name} <span className="text-slate-400 font-normal">{c.color}</span></div>
                      <div className="text-slate-500 text-xs">{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">Typography</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-2xl font-black text-slate-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>Montserrat</div>
                  <p className="text-slate-500 text-sm mt-1">Primary typeface — geometric sans-serif, high legibility at small sizes, excellent bold weights for hierarchy</p>
                  <div className="mt-3 space-y-1">
                    <div className="font-bold text-slate-700 text-base" style={{ fontFamily: 'Montserrat, sans-serif' }}>Bold — Screen titles, CTAs, key data</div>
                    <div className="font-semibold text-slate-600 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>SemiBold — Navigation labels</div>
                    <div className="font-normal text-slate-600 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>Regular — Body text, labels, captions</div>
                  </div>
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Montserrat was chosen for its strong performance across the range of sizes used in the app
                    (11px–28px) and its clean, authoritative character — universally legible at commuter speed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Screen Showcase</h2>
          <p className="text-slate-500 mb-8">All 9 screens designed in Figma. Scroll horizontally to see the complete flow.</p>
          <div className="overflow-x-auto pb-6 -mx-8 px-8">
            <div className="flex gap-8 w-max">
              {screens.map((screen, i) => (
                <PhoneMockup key={i} label={screen.label}>
                  {screen.component}
                </PhoneMockup>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState<ActiveProject>(null);

  if (activeProject === 'sales') return <SalesDashboardPage onBack={() => setActiveProject(null)} />;
  if (activeProject === 'customer') return <CustomerBehaviourPage onBack={() => setActiveProject(null)} />;
  if (activeProject === 'uts') return <UTSRedesignPage onBack={() => setActiveProject(null)} />;

  const skills = [
    { icon: BarChart3, name: 'Data Visualization', color: 'bg-blue-100 text-blue-600' },
    { icon: Database, name: 'SQL & Databases', color: 'bg-blue-100 text-blue-600' },
    { icon: LineChart, name: 'Statistical Analysis', color: 'bg-blue-100 text-blue-600' },
    { icon: Code, name: 'Python & R', color: 'bg-blue-100 text-blue-600' },
    { icon: PieChart, name: 'Business Intelligence', color: 'bg-blue-100 text-blue-600' },
    { icon: TrendingUp, name: 'Predictive Modeling', color: 'bg-blue-100 text-blue-600' },
    { icon: Table2, name: 'Excel & Power BI', color: 'bg-blue-100 text-blue-600' },
    { icon: FileSpreadsheet, name: 'Data Mining', color: 'bg-blue-100 text-blue-600' },
  ];

  const projects = [
    {
      id: 'sales' as const,
      title: 'Sales Performance Dashboard',
      description: 'Interactive dashboard analyzing quarterly sales trends across multiple regions, cutting reporting time by 60% and surfacing patterns invisible to the team.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['Power BI', 'SQL', 'Python'],
      accent: 'blue' as const,
    },
    {
      id: 'customer' as const,
      title: 'Customer Behaviour Analysis',
      description: 'ML-powered churn prediction system identifying at-risk customers 60 days in advance — recovering $2M in annual recurring revenue.',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['Python', 'scikit-learn', 'Tableau'],
      accent: 'purple' as const,
    },
    {
      id: 'uts' as const,
      title: 'UTS App Redesign',
      description: "Ground-up UI/UX redesign of the Indian Railways unreserved ticketing app — from 2.1★ to a frictionless booking flow for Mumbai's daily commuters.",
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['UI/UX', 'Figma', 'Mobile Design'],
      accent: 'orange' as const,
    },
  ];

  const accentMap = {
    blue: { hover: 'hover:border-blue-300', tag: 'bg-blue-50 text-blue-700' },
    purple: { hover: 'hover:border-violet-300', tag: 'bg-violet-50 text-violet-700' },
    orange: { hover: 'hover:border-orange-300', tag: 'bg-orange-50 text-orange-700' },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <SHexLogo size={36} />
            <span className="text-xl font-semibold text-slate-800">Sarthi Kanade</span>
          </div>
          <nav className="flex gap-8">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-8 flex gap-16 items-center">
          <div className="flex-1">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm mb-6">
              Data Analyst | UI/UX | Business Intelligence
            </div>
            <h1 className="text-5xl font-bold text-slate-800 mb-6 leading-tight">
              Turning Data Into<br />
              <span className="text-blue-600">Actionable Insights</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Experienced data analyst specializing in business intelligence, statistical modeling, and data visualization.
              Passionate about uncovering patterns that drive strategic decision-making.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-md">
                <Download className="w-5 h-5" />
                Download Resume
              </button>
              <button
                onClick={() => { const el = document.getElementById('projects'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View Projects
              </button>
            </div>
          </div>
          <div className="w-96 h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white flex-shrink-0">
            <img src={profilePhoto} alt="Sarthi Kanade" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">About Me</span>
            <h2 className="text-4xl font-bold text-slate-800 mt-2">Background & Experience</h2>
          </div>
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                With experience in data analytics and UI/UX design, I specialize in transforming complex problems —
                whether in datasets or in user flows — into clear, actionable outcomes. My approach combines
                analytical rigor with design thinking.
              </p>
              <p>
                I work with cross-functional teams, present findings to stakeholders, and build solutions that save
                time while delivering measurable results. My technical expertise spans Python, SQL, R, Power BI,
                Tableau, and end-to-end Figma product design.
              </p>
              <p>
                Currently focused on leveraging machine learning and predictive analytics to solve real-world
                business challenges, while also applying UX research to design products that people actually want to use.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-8 border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-800 mb-6">Key Achievements</h3>
              <div className="space-y-6">
                {[
                  { icon: TrendingUp, stat: '35%', label: 'Increase in forecast accuracy' },
                  { icon: BarChart3, stat: '50+', label: 'Dashboards created' },
                  { icon: Database, stat: '10M+', label: 'Records analyzed' },
                ].map(({ icon: Icon, stat, label }) => (
                  <div key={stat} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{stat}</div>
                      <div className="text-sm text-slate-600">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-12 text-center">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Expertise</span>
            <h2 className="text-4xl font-bold text-slate-800 mt-2">Skills & Tools</h2>
          </div>
          <div className="grid grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 flex flex-col items-center gap-4 hover:shadow-lg transition-all border border-slate-200 hover:border-blue-300 cursor-pointer group">
                  <div className={`w-16 h-16 rounded-lg ${skill.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-center text-sm font-medium text-slate-700">{skill.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-12 text-center">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Portfolio</span>
            <h2 className="text-4xl font-bold text-slate-800 mt-2">Featured Projects</h2>
            <p className="text-slate-500 mt-3">Click any project to explore the full case study</p>
          </div>
          <div className="grid grid-cols-3 gap-8">
            {projects.map((project) => {
              const a = accentMap[project.accent];
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveProject(project.id)}
                  className={`bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all group text-left ${a.hover}`}
                >
                  <div className="overflow-hidden h-52 bg-slate-100">
                    {project.id === 'uts' ? (
                      <div
                        className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                        style={{ backgroundImage: 'linear-gradient(155.048deg, rgb(248, 155, 59) 8.1052%, rgb(254, 110, 30) 68.503%, rgb(239, 65, 99) 91.857%)' }}
                      >
                        <div className="flex flex-col items-center gap-1">
                          <div className="relative flex items-end">
                            <div className="bg-white rounded-tl-[4px] px-5 py-1 flex items-center">
                              <span className="font-black text-[#fe6e1e] text-5xl leading-none tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>UTS</span>
                            </div>
                            <img src={utsTrainLogo} alt="" className="h-14 w-auto object-contain pointer-events-none -ml-1" />
                          </div>
                          <div className="flex gap-1 mt-1">
                            <img src={utsRailLine} alt="" className="h-4 w-auto object-contain pointer-events-none opacity-90" />
                            <img src={utsRailLine} alt="" className="h-4 w-auto object-contain pointer-events-none opacity-90" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center justify-between">
                      {project.title}
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all" />
                    </h3>
                    <p className="text-slate-600 mb-4 leading-relaxed text-sm">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag) => (
                        <span key={tag} className={`px-3 py-1 ${a.tag} rounded-full text-xs font-medium`}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-12 text-center">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Get In Touch</span>
            <h2 className="text-4xl font-bold text-slate-800 mt-2">{"Let's Connect"}</h2>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                <input type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <input type="email" placeholder="your.email@example.com" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none" />
              </div>
              <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md">Send Message</button>
            </form>
            <div className="bg-white rounded-xl p-8 border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-800 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'sarthi.kanade@email.com' },
                  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/sarthikanade' },
                  { icon: Github, label: 'GitHub', value: 'github.com/sarthikanade' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4 items-center group cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">{label}</div>
                      <div className="font-medium text-slate-800">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="text-slate-400">© 2026 Sarthi Kanade. All rights reserved.</div>
          <div className="flex gap-4">
            {[Linkedin, Github, Twitter, Mail].map((Icon, index) => (
              <a key={index} href="#" className="w-10 h-10 rounded-lg bg-slate-700 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
