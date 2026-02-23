# BAGIC AI Leadership Coach Platform - Mock Website

## Overview
This is a fully functional mock website demonstrating the BAGIC AI Leadership Coach Platform across 4 key personas with complete data flow and mock data.

## Features

### ✅ Completed Personas
1. **Employee/Coachee (Rahul Sharma)** - Claims Team Lead
2. **Manager/Coach (Priya Mehta)** - Senior Claims Manager  
3. **HR Program Owner (Neha Kapoor)** - L&D Head ✨ **NOW WORKING**
4. **Risk/Compliance Officer (Arjun Patel)** ✨ **NOW WORKING**

## What's Included

### Landing Page
- Value propositions ($2.2M savings, +23% effectiveness, 5000 employees, 24/7 access)
- Persona selection cards
- Platform architecture diagram

### Employee Dashboard
- Personal goal tracking with GROW/CLEAR frameworks
- AI chat interface with conversation history
- Personalized content recommendations
- Smart nudges and action items
- Progress visualization
- Session history

### Manager Dashboard
- Team overview with 12 team members
- Risk indicators and alerts
- Team analytics with charts
- AI-powered session prep
- Individualmember progress tracking

### HR Dashboard ✨ **NEWLY IMPLEMENTED**
- **Impact Dashboard**: Real-time metrics, ROI tracking, program performance
- **Active Programs**: 4 programs with detailed metrics (New Manager Accelerator, Feedback Excellence, HiPo Accelerator, Stakeholder Influence)
- **Program Studio**: No-code program builder with templates
- **ROI Calculator**: $6.5M+ value analysis, 8.7x ROI, detailed assumptions
- **GRM Explorer**: Query reasoning events, audit AI decisions

### Compliance Dashboard ✨ **NEWLY IMPLEMENTED**
- **Compliance Overview**: 12,847 events audited, 0 violations, 100% compliant
- **GRM Explorer**: Deep dive into AI reasoning chains with evidence graphs
- **Violation Monitor**: Real-time boundary breach detection
- **Audit Reports**: Q3 & Q4 2023 comprehensive reports
- **Policy Management**: 3 active policies (Clinical Boundary, Confidentiality, BAGIC Guidelines)

## Mock Data Highlights

### Programs (HR)
- New Manager Accelerator: 212 enrolled, 79% active, 84% completion
- Feedback Excellence: 347 enrolled, 86% active, 52% completion
- HiPo Accelerator: 150 enrolled, 95% active, stakeholder influence focus
- Stakeholder Influence: 89 enrolled, 85% active, Underwriting/Finance specific

### Compliance
- 12,847 reasoning events (Q4 2023)
- 0 violations across all categories
- 43 escalations properly handled
- 100% audit trail completeness
- 4 boundary categories: Clinical, Legal, HR, Confidentiality

### Financial Impact
- $2.2M annual savings
- $3.3M external coaching avoided
- 7.3x ROI Year 1
- $60 cost per employee per year
- +23% manager effectiveness improvement
- +18% HiPo retention improvement

## Data Flow & Integration

### Knowledge Graph Cascading Actions
The platform demonstrates how actions cascade between personas:

1. **Employee → Manager**: Rahul's goal progress visible to Priya, triggers 1:1 prep
2. **Manager → HR**: Team analytics aggregate into program metrics
3. **HR → Compliance**: All AI decisions logged and auditable in GRM
4. **Compliance → All**: Policy updates deployed across platform in real-time

### Cross-Persona Scenarios

**Scenario 1: Feedback Goal Progress**
- Rahul (Employee) completes SBI feedback training → 60% progress
- Priya (Manager) sees update in team dashboard → prepares 1:1 with AI suggestions
- Neha (HR) tracks New Manager Program completion → 84% rate
- Arjun (Compliance) audits reasoning event R-2024-001234 → 0 violations

**Scenario 2: At-Risk Detection**
- Vikram (Employee on Priya's team) shows disengagement → 0 sessions for 2 weeks
- System detects stress keywords → generates EAP escalation event
- Priya (Manager) receives alert → schedules immediate 1:1
- Neha (HR) sees program engagement dip → sends bulk nudge
- Arjun (Compliance) reviews escalation → confirms proper duty of care

**Scenario 3: Program Launch**
- Neha (HR) creates "New Manager Accelerator" in Program Studio
- System auto-enrolls 212 employees via eligibility rules (Band 4+, <18mo tenure)
- Rahul (Employee) receives welcome email → starts goal setting
- Priya (Manager) gets team enrollment notification → prepares kickoff
- Arjun (Compliance) audit trail starts tracking all AI recommendations

## Technical Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Charts**: Chart.js for data visualization
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Google Fonts (Inter)
- **Architecture**: Modular JS (app.js, data.js, hr-functions.js, compliance-functions.js)

## File Structure

```
bagic-website/
├── index.html              # Main HTML with all 4 persona dashboards
├── css/
│   └── styles.css          # Complete styling (colors, layouts, components)
├── js/
│   ├── data.js             # Mock data for all personas (5000+ employees)
│   ├── app.js              # Core app logic + Employee + Manager dashboards
│   ├── hr-functions.js     # HR dashboard implementations
│   └── compliance-functions.js # Compliance dashboard implementations
├── README.md               # This file
├── PRESENTATION_SCRIPT.md  # Stakeholder demo script
├── DATA_FLOW_VISUAL.md     # Knowledge graph visualization
└── DEPLOYMENT.md           # Hosting instructions
```

## How to Use

### Local Development
1. Extract the ZIP file
2. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge)
3. No server required - runs completely client-side

### Navigation
- **Landing Page**: Click any persona card to enter that dashboard
- **Dashboards**: Use left sidebar to navigate between tabs
- **Home Button**: Top-right corner returns to landing page
- **Cross-Links**: Buttons like "View All" navigate between related sections

### Demo Flow for Stakeholders

**5-Minute Demo**:
1. Start on **Landing Page** → Show value props
2. Click **Employee (Rahul)** → Show AI chat + goal progress
3. Click **Home** → Click **Manager (Priya)** → Show team view + at-risk alerts
4. Click **Home** → Click **HR (Neha)** → Show impact dashboard + ROI (7.3x)
5. Click **Home** → Click **Compliance (Arjun)** → Show 0 violations + GRM reasoning

**15-Minute Deep Dive**:
- Employee: Goals → Chat with GROW framework → Content feed → "Why This?" explainability
- Manager: Team grid → Session prep with AI suggestions → Team analytics charts
- HR: Programs list → New Manager Accelerator details → ROI calculator → GRM queries
- Compliance: Boundary protection → Evidence graphs → Policy management → Audit export

## Key Differentiators

### vs Generic Coaching Platforms
✅ **BAGIC-Specific**: Claims SLA breach scenarios, Underwriting pricing influence
✅ **Graph-Powered**: Knowledge Graph connects employees, content, skills, programs
✅ **100% Explainable**: Every AI decision has full audit trail with evidence chain
✅ **Enterprise-Grade**: ROI calculator, compliance dashboard, bulk operations

### For BAGIC Stakeholders
✅ **Cost**: $60/employee/year vs $18,000 external coaching
✅ **Scale**: 5,000 employees vs 50 with external coaches
✅ **Compliance**: 0 violations, 100% auditable for IRDAI/regulators
✅ **Speed**: 90-day rollout vs 12-month traditional programs

## Mock Data Realism

### Employee Data
- 5,000 employees across 5 BUs (Claims 1847, Underwriting 1523, Distribution 982, Finance 423, IT 225)
- 12 detailed team members under Priya with realistic progress/risk levels
- Full chat history with GROW/CLEAR framework stages
- 4 content items with peer success rates and BU-specific scenarios

### Program Data
- 4 active programs with 798 total enrollments
- Realistic completion rates (21%-52%)
- Week-by-week component tracking
- Multi-dimensional metrics (360 improvement, cost/employee, sessions)

### Compliance Data
- 12,847 reasoning events across Q3-Q4 2023
- 43 escalations with human review approval
- Detailed evidence graphs with 5-6 nodes per event
- 3 comprehensive policies with trigger keywords and test results

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Performance

- **Load Time**: < 1 second (local)
- **Data Size**: ~100KB total (HTML + CSS + JS + mock data)
- **Charts**: Rendered client-side with Chart.js
- **Responsive**: Works on desktop (optimized for 1366x768+)

## Future Enhancements (Not Implemented)

- Mobile responsive design
- Interactive GRM graph visualization (D3.js)
- Animated transitions between personas
- PDF export functionality (currently shows alerts)
- Video/audio content playback
- Real-time collaboration features

## Security Note

This is a **mock website with fake data** for demo purposes only:
- No backend server or database
- No authentication system
- No real AI or ML models
- Data is static JavaScript objects
- Not suitable for production use

## Support & Feedback

For questions about this demo:
- Technical: Check console for any errors (F12 in browser)
- Content: Refer to BAGIC AI Coaching Platform.docx for full spec
- Presentation: Use PRESENTATION_SCRIPT.md for stakeholder demos

## Credits

Designed for: Bajaj Allianz General Insurance Company (BAGIC)
Platform: BAGIC AI Leadership Coach
Purpose: Stakeholder Demo & Proof of Concept
Version: 1.0 (Complete with HR & Compliance)
Date: February 2024

---

**Ready to Present!** 🚀

All 4 personas are fully functional with realistic mock data and proper data flow demonstrating the complete platform capabilities.
