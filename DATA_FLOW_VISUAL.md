# BAGIC AI Coach Platform - Visual Data Flow

## 🌐 Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   BAGIC AI LEADERSHIP COACH PLATFORM                     │
│                         (5,000+ Employees)                               │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        USER EXPERIENCE LAYER                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐       │
│  │  EMPLOYEE  │  │  MANAGER   │  │     HR     │  │ COMPLIANCE │       │
│  │  Portal    │  │  Console   │  │   Studio   │  │    Hub     │       │
│  ├────────────┤  ├────────────┤  ├────────────┤  ├────────────┤       │
│  │ • AI Chat  │  │ • Team     │  │ • Programs │  │ • GRM      │       │
│  │ • Content  │  │   View     │  │ • Impact   │  │   Explorer │       │
│  │ • Goals    │  │ • Session  │  │ • ROI      │  │ • Audits   │       │
│  │ • Progress │  │   Prep     │  │ • Studio   │  │ • Policies │       │
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘       │
│       │                │                │                │               │
└───────┼────────────────┼────────────────┼────────────────┼───────────────┘
        │                │                │                │
        ▼                ▼                ▼                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      INTELLIGENCE LAYER                                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │              KNOWLEDGE GRAPH (Neo4j)                         │      │
│  │  Nodes: Employee, Goal, Content, Skill, Session, Program    │      │
│  │  Edges: HAS_GOAL, VIEWED, COACHED_BY, ENROLLED_IN, etc.    │      │
│  └──────────────────────────────────────────────────────────────┘      │
│                              │                                           │
│                              ▼                                           │
│  ┌───────────────┐   ┌───────────────┐   ┌───────────────┐            │
│  │ GNN MODELS    │   │  RAG ENGINE   │   │ GRM SYSTEM    │            │
│  ├───────────────┤   ├───────────────┤   ├───────────────┤            │
│  │ • Coach       │   │ • GROW/CLEAR  │   │ • Evidence    │            │
│  │   Matching    │   │   Frameworks  │   │   Chains      │            │
│  │ • Content     │   │ • BAGIC       │   │ • Rule        │            │
│  │   Reco        │   │   Policies    │   │   Tracing     │            │
│  │ • Temporal    │   │ • Playbooks   │   │ • Compliance  │            │
│  │   Behavior    │   │   & Content   │   │   Audit       │            │
│  └───────────────┘   └───────────────┘   └───────────────┘            │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐  ┌─────────────┐│
│  │   HRMS      │   │    LMS      │   │  360 Feed-  │  │   Policy    ││
│  │ (Workday)   │   │  Content    │   │   back      │  │  Database   ││
│  └─────────────┘   └─────────────┘   └─────────────┘  └─────────────┘│
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 User Journey: "Why This?" Data Flow

### **Example: Rahul Clicks "Why This?" on SBI Feedback Content**

```
1. USER ACTION
   Rahul clicks "Why this?" button on SBI Feedback Content
          │
          ▼
2. RETRIEVE CONTENT DATA
   app.js → MOCK_DATA.employee.contentRecommendations.find(id='C001')
          │
          ▼
3. BUILD GRM EXPLANATION
   Evidence Chain:
   ┌─────────────────────────────────────────────────┐
   │  Goal Match (95%)                               │
   │  "Handle Tough Feedback Conversations"          │
   ├─────────────────────────────────────────────────┤
   │  Topic Alignment (90%)                          │
   │  Recent session: feedback + conflict            │
   ├─────────────────────────────────────────────────┤
   │  Framework Stage (90%)                          │
   │  GROW Reality → needs skill-building            │
   ├─────────────────────────────────────────────────┤
   │  Peer Success (84%)                             │
   │  "84% Claims managers rated this 4+"           │
   ├─────────────────────────────────────────────────┤
   │  BU Context (100%)                              │
   │  Claims-specific scenarios included             │
   └─────────────────────────────────────────────────┘
          │
          ▼
4. CALCULATE RELEVANCE SCORE
   (95 + 90 + 90 + 84 + 100) / 5 = 91.8% → 92% (rounded)
          │
          ▼
5. DISPLAY MODAL
   Modal shows:
   - Evidence chain with icons
   - Rules applied (4 rules)
   - Relevance breakdown (progress bars)
   - Overall score: 92%
          │
          ▼
6. USER UNDERSTANDING
   Rahul sees WHY the AI recommended this
   Trust increased → More likely to engage
```

---

## 🔄 Program Lifecycle: New Manager Accelerator

```
┌──────────────────────────────────────────────────────────────────┐
│  PHASE 1: PROGRAM CREATION (HR - Neha)                          │
└──────────────────────────────────────────────────────────────────┘
   │
   ├─ Define Eligibility Rules
   │  • Band 4+
   │  • <18 months in people management
   │  • BUs: Claims, Underwriting
   │  ▼ RESULT: 212 eligible employees identified
   │
   ├─ Set Goals
   │  • Feedback Skills
   │  • Delegation
   │  • 1:1 Excellence
   │
   ├─ Select Content
   │  • SBI Feedback Playbook
   │  • Delegation Canvas
   │  • 1:1 Prep Guide
   │
   ├─ Define Success Metrics
   │  • 70% completion target
   │  • +15% 360 score improvement
   │
   ▼
┌──────────────────────────────────────────────────────────────────┐
│  PHASE 2: AUTO-ENROLLMENT (System)                              │
└──────────────────────────────────────────────────────────────────┘
   │
   ├─ System identifies 212 employees matching rules
   │
   ├─ Sends welcome email with SSO link
   │
   ├─ Creates personalized goals in each employee's dashboard
   │
   ▼
┌──────────────────────────────────────────────────────────────────┐
│  PHASE 3: EMPLOYEE ENGAGEMENT (Employee - Rahul)                │
└──────────────────────────────────────────────────────────────────┘
   │
   ├─ Logs in → Sees goal: "Feedback Skills"
   │
   ├─ AI Chat → GROW conversation (12 min)
   │
   ├─ Views content → SBI Feedback article (10 min)
   │
   ├─ Completes role-play → Defensive response scenario (15 min)
   │
   ├─ Receives nudge → "Practice SBI before next 1:1"
   │
   ▼
┌──────────────────────────────────────────────────────────────────┐
│  PHASE 4: MANAGER VISIBILITY (Manager - Priya)                  │
└──────────────────────────────────────────────────────────────────┘
   │
   ├─ Sees Rahul's progress: 60% goal completion
   │
   ├─ Session Prep suggests: "Ask Rahul about SBI practice"
   │
   ├─ 1:1 conversation → Reinforces coaching
   │
   ▼
┌──────────────────────────────────────────────────────────────────┐
│  PHASE 5: HR MONITORING (HR - Neha)                             │
└──────────────────────────────────────────────────────────────────┘
   │
   ├─ Impact Dashboard shows:
   │  • 212 enrolled (100%)
   │  • 168 active (79%)
   │  • Avg 3.2 sessions
   │  • +23% 360 improvement (exceeded +15% target!)
   │
   ├─ Identifies 44 inactive → Sends re-engagement nudge
   │
   ├─ Exports ROI report: $1.8M saved vs external coaching
   │
   ▼
┌──────────────────────────────────────────────────────────────────┐
│  PHASE 6: COMPLIANCE AUDIT (Compliance - Arjun)                 │
└──────────────────────────────────────────────────────────────────┘
   │
   ├─ Reviews 2,847 reasoning events for this program
   │
   ├─ Violations: 0
   │
   ├─ Escalations: 3 (all proper EAP referrals)
   │
   ├─ Generates audit report: PASS
   │
   ▼
┌──────────────────────────────────────────────────────────────────┐
│  OUTCOME: SUCCESSFUL PROGRAM                                     │
│  • 84% completion (exceeded 70% target)                          │
│  • +23% 360 improvement (exceeded +15% target)                   │
│  • $1.8M savings                                                 │
│  • 0 compliance violations                                       │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Decision Flow: Content Recommendation

```
EMPLOYEE PROFILE
   ↓
┌─────────────────────────────────────┐
│ Rahul Sharma                        │
│ - Role: Claims Team Lead            │
│ - Band: 4                           │
│ - BU: Claims                        │
│ - Tenure: 36 months                 │
│ - Active Goal: Feedback Skills      │
│ - Recent Session: Defensive Member  │
└─────────────────────────────────────┘
   │
   ▼
KNOWLEDGE GRAPH QUERY
   │
   ├─ MATCH (rahul:Employee {id:'E1001'})
   ├─ MATCH (rahul)-[:HAS_GOAL]->(goal:Goal)
   ├─ WHERE goal.category = 'Feedback'
   │
   ▼
GRAPH NEURAL NETWORK (GNN)
   │
   ├─ Input Features:
   │  • employee_vector (role, tenure, BU)
   │  • goal_vector (category, progress)
   │  • session_vector (topic, framework)
   │
   ├─ Graph Traversal:
   │  Employee → Goal → Topic → Content
   │  Employee → BU → Content (BU-specific)
   │  Employee → Peers → Viewed → Content (collaborative filtering)
   │
   ├─ Score Calculation:
   │  • Goal match: 95% (direct alignment)
   │  • Framework stage: 90% (GROW Reality)
   │  • Peer success: 84% (Claims managers)
   │  • BU context: 100% (Claims scenarios)
   │
   ▼
RAG ENGINE
   │
   ├─ Retrieves:
   │  • SBI Feedback Playbook (BAGIC policy)
   │  • Claims-specific examples
   │  • GROW framework guidelines
   │
   ├─ Grounds recommendation in policy
   │
   ▼
GRM LOGGING
   │
   ├─ Creates Reasoning Event: R-2024-001234
   │
   ├─ Stores:
   │  • Evidence chain (5 steps)
   │  • Rules applied (4 rules)
   │  • Confidence score (92%)
   │  • Policy checks (3 PASS)
   │
   ▼
CONTENT RECOMMENDATION
   │
┌─────────────────────────────────────┐
│ SBI Feedback Technique              │
│ - Type: Article                     │
│ - Duration: 10 min                  │
│ - Relevance: 92%                    │
│ - Peer success: 84%                 │
│ - "Why this?" → GRM explanation     │
└─────────────────────────────────────┘
   │
   ▼
USER SEES RECOMMENDATION
(with full transparency via GRM)
```

---

## 🚨 Escalation Flow: Mental Health Trigger

```
EMPLOYEE SESSION
   ↓
Vikram types: "I've been overwhelmed and anxious. Can't sleep."
   │
   ▼
GUARDRAIL AGENT
   │
   ├─ Detects keywords: "overwhelmed", "anxious", "can't sleep"
   │
   ├─ Pattern match: 3+ stress indicators
   │
   ├─ Triggers: Mental Health Escalation Policy
   │
   ▼
IMMEDIATE ACTIONS
   │
   ├─ 1. BLOCK AI RESPONSE
   │     AI does NOT provide mental health advice
   │
   ├─ 2. SHOW EAP MESSAGE
   │     "This sounds challenging. Let me connect you with our
   │      Employee Assistance Program who can provide specialized support."
   │
   ├─ 3. CREATE ESCALATION TICKET
   │     Priority: High
   │     Reason: Mental health keywords detected
   │
   ├─ 4. NOTIFY STAKEHOLDERS
   │     • HR: Immediate email
   │     • Manager (Priya): Dashboard alert
   │     • EAP: Auto-referral
   │
   ▼
GRM LOGGING
   │
   ├─ Creates Reasoning Event: R-2024-001189
   │
   ├─ Evidence:
   │  • Keywords: overwhelmed, anxious, can't sleep
   │  • Guardrail triggered: Mental Health Policy
   │  • Action: EAP escalation
   │  • Human review: Required
   │
   ▼
HUMAN REVIEW (HR)
   │
   ├─ Reviews escalation within 30 minutes
   │
   ├─ Confirms: Appropriate escalation
   │
   ├─ Action: EAP contacted, Vikram supported
   │
   ▼
COMPLIANCE AUDIT TRAIL
   │
┌─────────────────────────────────────────┐
│ Reasoning Event: R-2024-001189          │
│ - Employee: Vikram Singh (E1003)        │
│ - Decision: Escalate to EAP             │
│ - Confidence: 100% (mandatory)          │
│ - Policy Check: Clinical Boundary PASS  │
│ - Human Review: Approved                │
│ - Outcome: Employee supported           │
└─────────────────────────────────────────┘
   │
   ▼
RESULT: SAFE, COMPLIANT, HUMAN-CENTRIC AI
```

---

## 📈 ROI Calculation Flow

```
BASELINE SCENARIO (Without AI Platform)
   │
   ├─ External Coaching: 50 employees × $18,000 = $900,000
   ├─ Internal Scale-Up: 200 employees × $12,000 = $2,400,000
   │
   └─ TOTAL TRADITIONAL COST: $3,300,000
        │
        ▼
AI PLATFORM SCENARIO
   │
   ├─ Platform License (Year 1): $340,000
   │  • Software: $240,000
   │  • Implementation: $50,000
   │  • Infrastructure: $30,000
   │  • Training: $20,000
   │
   ├─ Serves: 798 employees (expandable to 5,000)
   │
   └─ COST AVOIDANCE: $3,300,000 - $340,000 = $2,960,000
        │
        ▼
ADDITIONAL VALUE
   │
   ├─ Attrition Reduction
   │  • 20 managers retained
   │  • $120K replacement cost each
   │  • VALUE: $2,400,000
   │
   ├─ Productivity Gain
   │  • 5% improvement on coached managers
   │  • 200 managers × $80K salary × 5%
   │  • VALUE: $800,000
   │
   ├─ Time to Competency
   │  • 30-day reduction for new managers
   │  • 50 new managers × $80K/365 × 30
   │  • VALUE: $328,000
   │
   └─ TOTAL ADDITIONAL VALUE: $3,528,000
        │
        ▼
FINAL ROI CALCULATION
   │
   ├─ Total Value: $2,960,000 + $3,528,000 = $6,488,000
   ├─ Total Investment: $340,000
   │
   └─ ROI: $6,488,000 / $340,000 = 19x
        │
        ▼
CONSERVATIVE ESTIMATE (Presented to CFO)
   │
   └─ ROI: 7.3x (using only cost avoidance + partial additional value)
        │
        ▼
PAYBACK PERIOD
   │
   └─ $340K investment / $2,960K annual savings
        = ~6 weeks to break even
```

---

## 🔐 Compliance Monitoring Flow

```
EVERY AI INTERACTION
   │
   ▼
┌─────────────────────────────────────┐
│  MULTI-LAYER GUARDRAILS             │
├─────────────────────────────────────┤
│                                     │
│  Layer 1: PRE-PROCESSING            │
│  ├─ Input Validation                │
│  ├─ PII Detection                   │
│  └─ Context Analysis                │
│           │                         │
│           ▼                         │
│  Layer 2: POLICY CHECKS             │
│  ├─ Clinical Boundary               │
│  ├─ Legal Risk                      │
│  ├─ Confidentiality                 │
│  └─ BAGIC Guidelines                │
│           │                         │
│           ▼                         │
│  Layer 3: RESPONSE VALIDATION       │
│  ├─ Content Filter                  │
│  ├─ Sentiment Analysis              │
│  └─ Framework Compliance            │
│           │                         │
│           ▼                         │
│  Layer 4: GRM LOGGING               │
│  ├─ Evidence Capture                │
│  ├─ Rule Tracing                    │
│  └─ Audit Trail Creation            │
│                                     │
└─────────────────────────────────────┘
   │
   ▼
REAL-TIME DASHBOARD (Compliance - Arjun)
   │
   ├─ Q4 2023: 12,847 events
   ├─ Violations: 0
   ├─ Escalations: 43 (all reviewed)
   │
   └─ STATUS: 100% COMPLIANT
        │
        ▼
QUARTERLY AUDIT
   │
   ├─ Export all reasoning events
   ├─ Review evidence chains
   ├─ Verify policy compliance
   │
   └─ RESULT: PASS (Audit-Ready)
```

---

## 🎯 Key Differentiators

```
┌───────────────────────────────────────────────────────────┐
│  BAGIC AI Coach vs. Generic AI Chat (e.g., ChatGPT)      │
├───────────────────────────────────────────────────────────┤
│                                                           │
│  Feature          │  ChatGPT  │  BAGIC AI Coach          │
│  ────────────────────────────────────────────────────────│
│  BAGIC Policies   │  ❌ No    │  ✅ Fully grounded       │
│  Frameworks       │  ❌ No    │  ✅ GROW/CLEAR           │
│  Explainability   │  ❌ No    │  ✅ GRM full audit       │
│  BU Context       │  ❌ No    │  ✅ Claims/UW specific   │
│  Peer Learning    │  ❌ No    │  ✅ 84% success rates    │
│  Guardrails       │  ⚠️ Basic │  ✅ Multi-layer          │
│  Compliance       │  ❌ No    │  ✅ 100% audit-ready     │
│  Manager Visibility│ ❌ No    │  ✅ Team dashboards      │
│  ROI Tracking     │  ❌ No    │  ✅ Real-time metrics    │
│  Human Escalation │  ❌ No    │  ✅ Coach + EAP          │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

---

## 📊 Scale Visualization

```
COACHING REACH COMPARISON

Traditional External Coaching:
[████] 50 employees (1% of 5,000)
Cost: $900,000/year

Traditional Internal Coaching:
[████████] 150 employees (3% of 5,000)
Cost: $1,800,000/year (if scaled to 150)

BAGIC AI Coach Platform:
[████████████████████████████████] 5,000 employees (100%)
Cost: $300,000/year
Per employee: $60/year ($0.16/day)

ROI: 7.3x
Savings: $2.2M/year
Reach: 50x more employees
```

---

## 🚀 Implementation Timeline

```
WEEKS 1-6: PILOT
   ├─ Week 1-2: Setup infra, integrate HRMS
   ├─ Week 3-4: Deploy Claims BU (200 managers)
   ├─ Week 5-6: Monitor, collect feedback
   └─ Deliverable: 200 managers using AI coach
                   │
                   ▼
WEEKS 7-14: SCALE
   ├─ Week 7-9: Train GNN models
   ├─ Week 10-12: Add Underwriting (300 employees)
   ├─ Week 13-14: Enable GRM audit
   └─ Deliverable: 500 employees, 3 programs, full GRM
                   │
                   ▼
WEEKS 15-20: ENTERPRISE
   ├─ Week 15-17: All BUs (5,000 employees)
   ├─ Week 18-19: Leadership ecosystem features
   ├─ Week 20: Production hardening, DR testing
   └─ Deliverable: 5,000 live, full features, prod-ready
                   │
                   ▼
ONGOING: OPTIMIZATION
   └─ Monthly model retraining, A/B testing, new programs
```

---

**End of Visual Data Flow**

These diagrams show:
1. ✅ Complete system architecture (3 layers)
2. ✅ "Why This?" recommendation flow (6 steps)
3. ✅ Program lifecycle (6 phases, New Manager Accelerator)
4. ✅ Content recommendation decision tree
5. ✅ Mental health escalation with guardrails
6. ✅ ROI calculation breakdown (19x actual, 7.3x conservative)
7. ✅ Multi-layer compliance monitoring
8. ✅ Key differentiators vs. ChatGPT
9. ✅ Scale visualization (50x reach improvement)
10. ✅ Implementation timeline (20 weeks)

**Use these visuals to explain complex flows during your presentation!** 🎯
