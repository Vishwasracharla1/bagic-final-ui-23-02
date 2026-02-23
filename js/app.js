// BAGIC AI Leadership Coach Platform - Main Application
// Handles all dashboard interactions, persona switching, and dynamic content

// Global state
let currentPersona = 'landing';
let currentTab = {};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('BAGIC AI Coach Platform Initialized');
    initializeApp();
});

function initializeApp() {
    // Show landing page by default
    switchPersona('landing');
}

// Persona Switching
function switchPersona(persona) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const pageMap = {
        'landing': 'landing-page',
        'employee': 'employee-dashboard',
        'manager': 'manager-dashboard',
        'hr': 'hr-dashboard',
        'compliance': 'compliance-dashboard'
    };

    const pageId = pageMap[persona];
    if (pageId) {
        document.getElementById(pageId).classList.add('active');
        currentPersona = persona;

        // Load persona-specific content
        if (persona === 'employee') {
            loadEmployeeDashboard();
        } else if (persona === 'manager') {
            loadManagerDashboard();
        } else if (persona === 'hr') {
            loadHRDashboard();
        } else if (persona === 'compliance') {
            loadComplianceDashboard();
        }
    }
}

// ========================================
// EMPLOYEE DASHBOARD
// ========================================

function loadEmployeeDashboard() {
    showEmployeeTab('overview');
}

function showEmployeeTab(tab) {
    // Hide all tabs
    document.querySelectorAll('#employee-dashboard .tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Update nav
    document.querySelectorAll('#employee-dashboard .nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(`employee-${tab}`).classList.add('active');
    event?.target.closest('.nav-item')?.classList.add('active');

    // Load tab content
    switch(tab) {
        case 'overview':
            renderEmployeeOverview();
            break;
        case 'chat':
            renderEmployeeChat();
            break;
        case 'content':
            renderEmployeeContent();
            break;
        case 'progress':
            renderEmployeeProgress();
            break;
        case 'sessions':
            renderEmployeeSessions();
            break;
    }
}

function renderEmployeeOverview() {
    const employee = MOCK_DATA.employee;
    const container = document.getElementById('employee-overview');

    const html = `
        <div class="dashboard-header">
            <h1>Welcome back, ${employee.name}!</h1>
            <p class="subtitle">Here's your coaching journey overview</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-bullseye"></i></div>
                <div class="stat-content">
                    <div class="stat-value">${employee.goals.length}</div>
                    <div class="stat-label">Active Goals</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                <div class="stat-content">
                    <div class="stat-value">${Math.round(employee.goals.reduce((sum, g) => sum + g.progress, 0) / employee.goals.length)}%</div>
                    <div class="stat-label">Avg Progress</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-comments"></i></div>
                <div class="stat-content">
                    <div class="stat-value">${employee.recentSessions.length}</div>
                    <div class="stat-label">Recent Sessions</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-book"></i></div>
                <div class="stat-content">
                    <div class="stat-value">${employee.contentRecommendations.filter(c => c.viewed).length}/${employee.contentRecommendations.length}</div>
                    <div class="stat-label">Content Viewed</div>
                </div>
            </div>
        </div>

        <div class="two-column-layout">
            <div class="left-column">
                <div class="card">
                    <div class="card-header">
                        <h2><i class="fas fa-bullseye"></i> Your Goals</h2>
                    </div>
                    <div class="card-body">
                        ${employee.goals.map(goal => `
                            <div class="goal-card">
                                <div class="goal-header">
                                    <h3>${goal.title}</h3>
                                    <span class="badge badge-${goal.status}">${goal.status}</span>
                                </div>
                                <p class="goal-description">${goal.description}</p>
                                <div class="goal-meta">
                                    <span><i class="fas fa-tag"></i> ${goal.framework}</span>
                                    <span><i class="fas fa-calendar"></i> Due: ${new Date(goal.targetDate).toLocaleDateString()}</span>
                                </div>
                                <div class="progress-bar-container">
                                    <div class="progress-bar" style="width: ${goal.progress}%"></div>
                                </div>
                                <div class="progress-label">${goal.progress}% Complete</div>
                                <div class="goal-milestones">
                                    ${goal.milestones.slice(0, 3).map(milestone => `
                                        <div class="milestone ${milestone.completed ? 'completed' : 'pending'}">
                                            <i class="fas fa-${milestone.completed ? 'check-circle' : 'circle'}"></i>
                                            <span>${milestone.title}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h2><i class="fas fa-book"></i> Recommended Content</h2>
                        <button class="btn-link" onclick="showEmployeeTab('content')">View All</button>
                    </div>
                    <div class="card-body">
                        ${employee.contentRecommendations.slice(0, 2).map(content => `
                            <div class="content-card">
                                <div class="content-header">
                                    <div class="content-icon">
                                        <i class="fas fa-${getContentIcon(content.type)}"></i>
                                    </div>
                                    <div class="content-info">
                                        <h3>${content.title}</h3>
                                        <div class="content-meta">
                                            <span class="content-type">${content.type}</span>
                                            <span class="content-duration"><i class="fas fa-clock"></i> ${content.duration} min</span>
                                            <span class="content-relevance">
                                                <i class="fas fa-star"></i> ${content.relevance}% match
                                            </span>
                                        </div>
                                    </div>
                                    <button class="btn-icon" onclick="showWhyThis('${content.id}')">
                                        <i class="fas fa-question-circle"></i>
                                    </button>
                                </div>
                                <p class="content-description">${content.description}</p>
                                <div class="content-peer-usage">
                                    <i class="fas fa-users"></i> ${content.peerUsage}
                                </div>
                                ${content.viewed ? 
                                    `<div class="content-status"><i class="fas fa-check"></i> Completed</div>` : 
                                    `<button class="btn-primary">Start Learning</button>`
                                }
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="right-column">
                <div class="card">
                    <div class="card-header">
                        <h2><i class="fas fa-bell"></i> Action Nudges</h2>
                    </div>
                    <div class="card-body">
                        ${employee.nudges.map(nudge => `
                            <div class="nudge-card nudge-${nudge.priority} ${nudge.status === 'read' ? 'nudge-read' : ''}">
                                <div class="nudge-icon">
                                    <i class="fas fa-${getNudgeIcon(nudge.type)}"></i>
                                </div>
                                <div class="nudge-content">
                                    <p>${nudge.message}</p>
                                    ${nudge.dueDate ? `<div class="nudge-due">Due: ${new Date(nudge.dueDate).toLocaleDateString()}</div>` : ''}
                                    ${nudge.status === 'pending' && nudge.type === 'action' ? 
                                        `<button class="btn-small">Mark as Done</button>` : ''
                                    }
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h2><i class="fas fa-comments"></i> AI Coach</h2>
                    </div>
                    <div class="card-body">
                        <div class="ai-coach-preview">
                            <div class="ai-avatar">
                                <i class="fas fa-robot"></i>
                            </div>
                            <p>Ready to continue your coaching journey?</p>
                            <button class="btn-primary" onclick="showEmployeeTab('chat')">
                                <i class="fas fa-comments"></i> Start AI Chat
                            </button>
                        </div>
                        <div class="recent-session">
                            <h4>Last Session</h4>
                            <p><strong>${employee.recentSessions[0].topic}</strong></p>
                            <p class="session-date">${new Date(employee.recentSessions[0].date).toLocaleDateString()} at ${employee.recentSessions[0].time}</p>
                            <p class="session-outcome">${employee.recentSessions[0].outcome}</p>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h2><i class="fas fa-chart-line"></i> Quick Stats</h2>
                    </div>
                    <div class="card-body">
                        <div class="quick-stat">
                            <span class="stat-label">This Month's Sessions</span>
                            <span class="stat-value">${employee.recentSessions.length}</span>
                        </div>
                        <div class="quick-stat">
                            <span class="stat-label">Content Completed</span>
                            <span class="stat-value">${employee.contentRecommendations.filter(c => c.completed).length}</span>
                        </div>
                        <div class="quick-stat">
                            <span class="stat-label">Skills Improving</span>
                            <span class="stat-value">5</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderEmployeeChat() {
    const employee = MOCK_DATA.employee;
    const container = document.getElementById('employee-chat');

    const html = `
        <div class="chat-container">
            <div class="chat-header">
                <div class="chat-title">
                    <div class="ai-avatar-small">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div>
                        <h2>AI Coach</h2>
                        <p class="chat-subtitle">Powered by GROW & CLEAR frameworks</p>
                    </div>
                </div>
                <div class="chat-info">
                    <span class="badge badge-success"><i class="fas fa-circle"></i> Online 24/7</span>
                </div>
            </div>

            <div class="chat-messages">
                ${employee.chatHistory.map(msg => `
                    <div class="chat-message ${msg.sender === 'user' ? 'user-message' : 'ai-message'}">
                        <div class="message-avatar">
                            ${msg.sender === 'user' ? 
                                '<i class="fas fa-user"></i>' : 
                                '<i class="fas fa-robot"></i>'
                            }
                        </div>
                        <div class="message-content">
                            <div class="message-text">${msg.message}</div>
                            ${msg.framework ? 
                                `<div class="message-framework">
                                    <i class="fas fa-lightbulb"></i> 
                                    Framework: ${msg.framework} - ${msg.stage}
                                </div>` : ''
                            }
                            <div class="message-time">${msg.timestamp}</div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="chat-input-container">
                <div class="chat-framework-indicator">
                    <i class="fas fa-lightbulb"></i> 
                    Using GROW Framework - Will Stage
                </div>
                <div class="chat-input-wrapper">
                    <input type="text" class="chat-input" placeholder="Type your message..." />
                    <button class="btn-send">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
                <div class="chat-actions">
                    <button class="btn-link"><i class="fas fa-redo"></i> Start New Topic</button>
                    <button class="btn-link"><i class="fas fa-user"></i> Request Human Coach</button>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderEmployeeContent() {
    const employee = MOCK_DATA.employee;
    const container = document.getElementById('employee-content');

    const html = `
        <div class="content-library">
            <div class="content-header">
                <h1><i class="fas fa-book"></i> Your Personalized Content Feed</h1>
                <p class="subtitle">Curated based on your goals, BU, and peer success</p>
            </div>

            <div class="content-filters">
                <button class="filter-btn active">All (${employee.contentRecommendations.length})</button>
                <button class="filter-btn">Not Started (${employee.contentRecommendations.filter(c => !c.viewed).length})</button>
                <button class="filter-btn">In Progress (0)</button>
                <button class="filter-btn">Completed (${employee.contentRecommendations.filter(c => c.completed).length})</button>
            </div>

            <div class="content-grid">
                ${employee.contentRecommendations.map(content => `
                    <div class="content-item-card">
                        <div class="content-item-header">
                            <div class="content-type-badge">${content.type}</div>
                            <div class="content-relevance-score">
                                <i class="fas fa-star"></i> ${content.relevance}%
                            </div>
                        </div>
                        <div class="content-item-icon">
                            <i class="fas fa-${getContentIcon(content.type)}"></i>
                        </div>
                        <h3>${content.title}</h3>
                        <p class="content-item-description">${content.description}</p>
                        <div class="content-item-meta">
                            <span><i class="fas fa-clock"></i> ${content.duration} min</span>
                            <span><i class="fas fa-building"></i> ${content.source}</span>
                        </div>
                        <div class="content-topics">
                            ${content.topics.slice(0, 3).map(topic => 
                                `<span class="topic-tag">${topic}</span>`
                            ).join('')}
                        </div>
                        <div class="content-peer-info">
                            <i class="fas fa-users"></i> ${content.peerUsage}
                        </div>
                        <div class="content-actions">
                            ${content.completed ? 
                                `<div class="content-completed"><i class="fas fa-check-circle"></i> Completed</div>
                                 <div class="content-rating">${'★'.repeat(content.rating)}${'☆'.repeat(5-content.rating)}</div>` :
                                content.viewed ?
                                `<button class="btn-primary">Continue</button>` :
                                `<button class="btn-primary">Start Learning</button>`
                            }
                            <button class="btn-secondary" onclick="showWhyThis('${content.id}')">
                                <i class="fas fa-question-circle"></i> Why this?
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderEmployeeProgress() {
    const employee = MOCK_DATA.employee;
    const container = document.getElementById('employee-progress');

    const html = `
        <div class="progress-dashboard">
            <div class="progress-header">
                <h1><i class="fas fa-chart-line"></i> Your Progress & Growth</h1>
                <p class="subtitle">Track your development journey</p>
            </div>

            ${employee.goals.map(goal => `
                <div class="card">
                    <div class="card-header">
                        <div>
                            <h2>${goal.title}</h2>
                            <p>${goal.description}</p>
                        </div>
                        <div class="goal-progress-circle">
                            <svg width="80" height="80">
                                <circle cx="40" cy="40" r="35" fill="none" stroke="#e0e0e0" stroke-width="8"/>
                                <circle cx="40" cy="40" r="35" fill="none" stroke="#4CAF50" stroke-width="8"
                                    stroke-dasharray="${2 * Math.PI * 35}"
                                    stroke-dashoffset="${2 * Math.PI * 35 * (1 - goal.progress/100)}"
                                    transform="rotate(-90 40 40)"/>
                                <text x="40" y="45" text-anchor="middle" font-size="18" font-weight="bold" fill="#333">
                                    ${goal.progress}%
                                </text>
                            </svg>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="timeline">
                            ${goal.milestones.map((milestone, index) => `
                                <div class="timeline-item ${milestone.completed ? 'completed' : 'pending'}">
                                    <div class="timeline-marker">
                                        <i class="fas fa-${milestone.completed ? 'check-circle' : 'circle'}"></i>
                                    </div>
                                    <div class="timeline-content">
                                        <h4>${milestone.title}</h4>
                                        <p class="timeline-date">${milestone.completed ? 
                                            `Completed: ${new Date(milestone.date).toLocaleDateString()}` : 
                                            `Target: ${new Date(milestone.date).toLocaleDateString()}`
                                        }</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `).join('')}

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-chart-bar"></i> Progress Over Time</h2>
                </div>
                <div class="card-body">
                    <canvas id="progress-chart" style="height: 300px;"></canvas>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Render chart
    setTimeout(() => {
        const ctx = document.getElementById('progress-chart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
                    datasets: [{
                        label: 'Feedback Skills Goal',
                        data: [0, 10, 20, 30, 42, 50, 55, 60],
                        borderColor: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        tension: 0.4
                    }, {
                        label: 'Delegation Goal',
                        data: [0, 5, 10, 15, 20, 28, 32, 35],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        }
                    }
                }
            });
        }
    }, 100);
}

function renderEmployeeSessions() {
    const employee = MOCK_DATA.employee;
    const container = document.getElementById('employee-sessions');

    const html = `
        <div class="sessions-history">
            <div class="sessions-header">
                <h1><i class="fas fa-history"></i> Session History</h1>
                <p class="subtitle">Review your coaching sessions and outcomes</p>
            </div>

            <div class="sessions-stats">
                <div class="stat-card">
                    <div class="stat-label">Total Sessions</div>
                    <div class="stat-value">${employee.recentSessions.length}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">AI Sessions</div>
                    <div class="stat-value">${employee.recentSessions.filter(s => s.type === 'AI').length}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Human Coach</div>
                    <div class="stat-value">${employee.recentSessions.filter(s => s.type === 'Human').length}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Avg Duration</div>
                    <div class="stat-value">${Math.round(employee.recentSessions.reduce((sum, s) => sum + s.duration, 0) / employee.recentSessions.length)} min</div>
                </div>
            </div>

            <div class="sessions-list">
                ${employee.recentSessions.map(session => `
                    <div class="session-card">
                        <div class="session-header">
                            <div class="session-type ${session.type.toLowerCase()}">
                                <i class="fas fa-${session.type === 'AI' ? 'robot' : 'user-tie'}"></i>
                                <span>${session.type} Session</span>
                            </div>
                            <div class="session-date">
                                ${new Date(session.date).toLocaleDateString()} at ${session.time}
                            </div>
                        </div>
                        <div class="session-content">
                            <h3>${session.topic}</h3>
                            <div class="session-meta">
                                ${session.framework ? 
                                    `<span class="session-framework">
                                        <i class="fas fa-lightbulb"></i> ${session.framework} - ${session.stage}
                                    </span>` : ''
                                }
                                <span class="session-duration">
                                    <i class="fas fa-clock"></i> ${session.duration} min
                                </span>
                                <span class="session-sentiment sentiment-${session.sentiment}">
                                    <i class="fas fa-smile"></i> ${session.sentiment}
                                </span>
                            </div>
                            ${session.coach ? 
                                `<p class="session-coach"><i class="fas fa-user-tie"></i> Coach: ${session.coach}</p>` : ''
                            }
                            <p class="session-outcome"><strong>Outcome:</strong> ${session.outcome}</p>
                        </div>
                        <div class="session-actions">
                            <button class="btn-link">View Transcript</button>
                            <button class="btn-link">Continue Discussion</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// ========================================
// MANAGER DASHBOARD
// ========================================

function loadManagerDashboard() {
    showManagerTab('team');
}

function showManagerTab(tab) {
    document.querySelectorAll('#manager-dashboard .tab-content').forEach(content => {
        content.classList.remove('active');
    });

    document.querySelectorAll('#manager-dashboard .nav-item').forEach(item => {
        item.classList.remove('active');
    });

    document.getElementById(`manager-${tab}`).classList.add('active');
    event?.target.closest('.nav-item')?.classList.add('active');

    switch(tab) {
        case 'team':
            renderManagerTeam();
            break;
        case 'analytics':
            renderManagerAnalytics();
            break;
        case 'prep':
            renderManagerPrep();
            break;
        case 'alerts':
            renderManagerAlerts();
            break;
    }
}

function renderManagerTeam() {
    const manager = MOCK_DATA.manager;
    const container = document.getElementById('manager-team');

    const html = `
        <div class="manager-team-view">
            <div class="team-header">
                <h1><i class="fas fa-users"></i> My Team</h1>
                <p class="subtitle">Managing ${manager.teamSize} team members</p>
            </div>

            <div class="team-stats-grid">
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-users"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${manager.teamSize}</div>
                        <div class="stat-label">Team Members</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${manager.teamAnalytics.avgGoalCompletion}%</div>
                        <div class="stat-label">Avg Goal Progress</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-comments"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${manager.teamAnalytics.totalActiveSessions}</div>
                        <div class="stat-label">Active Sessions</div>
                    </div>
                </div>
                <div class="stat-card alert-card">
                    <div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${manager.team.filter(m => m.riskLevel === 'high').length}</div>
                        <div class="stat-label">At Risk</div>
                    </div>
                </div>
            </div>

            <div class="team-grid">
                ${manager.team.map(member => `
                    <div class="team-member-card ${member.riskLevel === 'high' ? 'risk-high' : member.riskLevel === 'medium' ? 'risk-medium' : ''}">
                        <div class="member-header">
                            <div class="member-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="member-info">
                                <h3>${member.name}</h3>
                                <p class="member-role">${member.role}</p>
                                <p class="member-band">Band ${member.band}</p>
                            </div>
                            <div class="member-status">
                                <span class="badge badge-${member.status}">${member.status.replace('-', ' ')}</span>
                            </div>
                        </div>
                        
                        ${member.alerts && member.alerts.length > 0 ? `
                            <div class="member-alerts">
                                ${member.alerts.map(alert => `
                                    <div class="alert alert-warning">
                                        <i class="fas fa-exclamation-triangle"></i> ${alert}
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                        <div class="member-stats">
                            <div class="member-stat">
                                <span class="stat-label">Goals</span>
                                <span class="stat-value">${member.goalsActive}</span>
                            </div>
                            <div class="member-stat">
                                <span class="stat-label">Progress</span>
                                <span class="stat-value">${member.progress}%</span>
                            </div>
                            <div class="member-stat">
                                <span class="stat-label">Sessions</span>
                                <span class="stat-value">${member.sessionsThisMonth}</span>
                            </div>
                        </div>

                        <div class="progress-bar-container">
                            <div class="progress-bar progress-${member.progress >= 70 ? 'high' : member.progress >= 40 ? 'medium' : 'low'}" style="width: ${member.progress}%"></div>
                        </div>

                        <div class="member-footer">
                            <span class="last-session">
                                <i class="fas fa-clock"></i> Last session: ${new Date(member.lastSession).toLocaleDateString()}
                            </span>
                            ${member.next1on1 ? `
                                <span class="next-meeting">
                                    <i class="fas fa-calendar"></i> Next 1:1: ${new Date(member.next1on1).toLocaleDateString()}
                                </span>
                            ` : ''}
                        </div>

                        <div class="member-actions">
                            <button class="btn-primary btn-small" onclick="viewMemberDetails('${member.id}')">View Details</button>
                            <button class="btn-secondary btn-small" onclick="prepareSession('${member.id}')">Prep Session</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderManagerAnalytics() {
    const manager = MOCK_DATA.manager;
    const container = document.getElementById('manager-analytics');

    const html = `
        <div class="analytics-dashboard">
            <div class="analytics-header">
                <h1><i class="fas fa-chart-bar"></i> Team Analytics</h1>
                <p class="subtitle">Insights into your team's development</p>
            </div>

            <div class="analytics-cards">
                <div class="card">
                    <div class="card-header">
                        <h2>Team Progress Distribution</h2>
                    </div>
                    <div class="card-body">
                        <canvas id="team-progress-chart" style="height: 250px;"></canvas>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h2>Risk Level Distribution</h2>
                    </div>
                    <div class="card-body">
                        <canvas id="risk-distribution-chart" style="height: 250px;"></canvas>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Skill Improvement Trends</h2>
                </div>
                <div class="card-body">
                    <canvas id="skill-improvement-chart" style="height: 300px;"></canvas>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Top Skills Being Developed</h2>
                </div>
                <div class="card-body">
                    <div class="skills-list">
                        ${manager.teamAnalytics.topSkills.map((skill, index) => `
                            <div class="skill-item">
                                <span class="skill-rank">#${index + 1}</span>
                                <span class="skill-name">${skill}</span>
                                <div class="skill-bar-container">
                                    <div class="skill-bar" style="width: ${90 - (index * 15)}%"></div>
                                </div>
                                <span class="skill-count">${manager.team.filter(m => m.goalsActive > 0).length - index} members</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Render charts
    setTimeout(() => {
        renderManagerCharts(manager);
    }, 100);
}

function renderManagerCharts(manager) {
    // Team Progress Chart
    const progressCtx = document.getElementById('team-progress-chart');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'bar',
            data: {
                labels: manager.team.map(m => m.name.split(' ')[0]),
                datasets: [{
                    label: 'Goal Progress (%)',
                    data: manager.team.map(m => m.progress),
                    backgroundColor: manager.team.map(m => 
                        m.progress >= 70 ? '#4CAF50' : m.progress >= 40 ? '#FFC107' : '#F44336'
                    )
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    // Risk Distribution Chart
    const riskCtx = document.getElementById('risk-distribution-chart');
    if (riskCtx) {
        new Chart(riskCtx, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                datasets: [{
                    data: [
                        manager.teamAnalytics.riskDistribution.low,
                        manager.teamAnalytics.riskDistribution.medium,
                        manager.teamAnalytics.riskDistribution.high
                    ],
                    backgroundColor: ['#4CAF50', '#FFC107', '#F44336']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Skill Improvement Chart
    const skillCtx = document.getElementById('skill-improvement-chart');
    if (skillCtx) {
        new Chart(skillCtx, {
            type: 'line',
            data: {
                labels: ['Month 1', 'Month 2', 'Month 3', 'Current'],
                datasets: [
                    {
                        label: 'Feedback Skill',
                        data: [0, 8, 15, manager.teamAnalytics.improvementTrends.feedbackSkill],
                        borderColor: '#2196F3',
                        tension: 0.4
                    },
                    {
                        label: 'Delegation Skill',
                        data: [0, 5, 9, manager.teamAnalytics.improvementTrends.delegationSkill],
                        borderColor: '#4CAF50',
                        tension: 0.4
                    },
                    {
                        label: 'Emotional Intelligence',
                        data: [0, 6, 11, manager.teamAnalytics.improvementTrends.emotionalIntelligence],
                        borderColor: '#FF9800',
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '+' + value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}

function renderManagerPrep() {
    const manager = MOCK_DATA.manager;
    const container = document.getElementById('manager-prep');

    const html = `
        <div class="session-prep-dashboard">
            <div class="prep-header">
                <h1><i class="fas fa-clipboard-list"></i> Session Preparation</h1>
                <p class="subtitle">AI-powered coaching support for your 1:1s</p>
            </div>

            <div class="upcoming-meetings">
                ${manager.sessionPrep.upcomingMeetings.map(meeting => `
                    <div class="card meeting-prep-card">
                        <div class="card-header">
                            <div>
                                <h2><i class="fas fa-calendar"></i> 1:1 with ${meeting.employee}</h2>
                                <p>${new Date(meeting.date + ' ' + meeting.time).toLocaleString()} (${meeting.duration} min)</p>
                            </div>
                            <span class="badge badge-info">Upcoming</span>
                        </div>
                        <div class="card-body">
                            <div class="prep-section">
                                <h3><i class="fas fa-lightbulb"></i> AI Framework Suggestion</h3>
                                <div class="framework-suggestion">
                                    <strong>${meeting.aiSuggestions.framework}</strong> - ${meeting.aiSuggestions.stage} Stage
                                </div>
                            </div>

                            <div class="prep-section">
                                <h3><i class="fas fa-list"></i> Suggested Discussion Topics</h3>
                                <ul class="topics-list">
                                    ${meeting.aiSuggestions.topics.map(topic => `
                                        <li><i class="fas fa-check"></i> ${topic}</li>
                                    `).join('')}
                                </ul>
                            </div>

                            <div class="prep-section">
                                <h3><i class="fas fa-question"></i> Recommended Questions</h3>
                                <div class="questions-list">
                                    ${meeting.aiSuggestions.questions.map((question, index) => `
                                        <div class="question-card">
                                            <span class="question-number">${index + 1}</span>
                                            <p>${question}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            ${meeting.aiSuggestions.alerts ? `
                                <div class="prep-section">
                                    <h3><i class="fas fa-exclamation-triangle"></i> Alerts</h3>
                                    <div class="alerts-list">
                                        ${meeting.aiSuggestions.alerts.map(alert => `
                                            <div class="alert alert-warning">
                                                <i class="fas fa-exclamation-triangle"></i> ${alert}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <div class="prep-section">
                                <h3><i class="fas fa-file"></i> Helpful Resources</h3>
                                <div class="resources-list">
                                    ${meeting.aiSuggestions.resources.map(resource => `
                                        <div class="resource-item">
                                            <i class="fas fa-link"></i> ${resource}
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="prep-actions">
                                <button class="btn-primary">Start Session</button>
                                <button class="btn-secondary">Download Prep Sheet</button>
                                <button class="btn-link">View Employee Progress</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderManagerAlerts() {
    const manager = MOCK_DATA.manager;
    const container = document.getElementById('manager-alerts');

    const atRiskMembers = manager.team.filter(m => m.alerts && m.alerts.length > 0);

    const html = `
        <div class="alerts-dashboard">
            <div class="alerts-header">
                <h1><i class="fas fa-exclamation-triangle"></i> Team Alerts & Risks</h1>
                <p class="subtitle">Proactive monitoring for your team</p>
            </div>

            <div class="alert-summary">
                <div class="stat-card alert-card">
                    <div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${atRiskMembers.length}</div>
                        <div class="stat-label">Team Members Need Attention</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-user-times"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${manager.team.filter(m => m.sessionsThisMonth === 0).length}</div>
                        <div class="stat-label">No Sessions This Month</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${manager.team.filter(m => m.progress < 30).length}</div>
                        <div class="stat-label">Low Progress (<30%)</div>
                    </div>
                </div>
            </div>

            <div class="alerts-list">
                ${atRiskMembers.map(member => `
                    <div class="card alert-card-detail">
                        <div class="card-header">
                            <div>
                                <h2>${member.name}</h2>
                                <p>${member.role}</p>
                            </div>
                            <span class="badge badge-danger">Risk Level: ${member.riskLevel}</span>
                        </div>
                        <div class="card-body">
                            <div class="alert-details">
                                ${member.alerts.map(alert => `
                                    <div class="alert alert-danger">
                                        <i class="fas fa-exclamation-circle"></i>
                                        <strong>${alert}</strong>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="alert-stats">
                                <div class="alert-stat">
                                    <span>Goal Progress</span>
                                    <strong>${member.progress}%</strong>
                                </div>
                                <div class="alert-stat">
                                    <span>Sessions This Month</span>
                                    <strong>${member.sessionsThisMonth}</strong>
                                </div>
                                <div class="alert-stat">
                                    <span>Last Session</span>
                                    <strong>${new Date(member.lastSession).toLocaleDateString()}</strong>
                                </div>
                            </div>
                            <div class="recommended-actions">
                                <h4>Recommended Actions:</h4>
                                <ul>
                                    ${member.riskLevel === 'high' ? `
                                        <li><i class="fas fa-calendar"></i> Schedule immediate 1:1</li>
                                        <li><i class="fas fa-user-tie"></i> Consider HR/EAP escalation</li>
                                        <li><i class="fas fa-list"></i> Review workload and barriers</li>
                                    ` : `
                                        <li><i class="fas fa-bell"></i> Send engagement nudge</li>
                                        <li><i class="fas fa-calendar"></i> Schedule check-in</li>
                                        <li><i class="fas fa-book"></i> Share relevant content</li>
                                    `}
                                </ul>
                            </div>
                            <div class="alert-actions">
                                <button class="btn-primary">Schedule 1:1</button>
                                <button class="btn-secondary">Send Nudge</button>
                                <button class="btn-link">View Full Profile</button>
                            </div>
                        </div>
                    </div>
                `).join('')}

                ${atRiskMembers.length === 0 ? `
                    <div class="empty-state">
                        <i class="fas fa-check-circle"></i>
                        <h3>All Clear!</h3>
                        <p>No immediate alerts. Your team is on track.</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// ========================================
// HR PROGRAM OWNER DASHBOARD
// ========================================

function loadHRDashboard() {
    showHRTab('dashboard');
}

function showHRTab(tab) {
    document.querySelectorAll('#hr-dashboard .tab-content').forEach(content => {
        content.classList.remove('active');
    });

    document.querySelectorAll('#hr-dashboard .nav-item').forEach(item => {
        item.classList.remove('active');
    });

    document.getElementById(`hr-${tab === 'dashboard' ? 'dashboard-tab' : tab}`).classList.add('active');
    event?.target.closest('.nav-item')?.classList.add('active');

    switch(tab) {
        case 'dashboard':
            renderHRDashboard();
            break;
        case 'programs':
            renderHRPrograms();
            break;
        case 'studio':
            renderHRStudio();
            break;
        case 'roi':
            renderHRROI();
            break;
        case 'grm':
            renderHRGRM();
            break;
    }
}

// HR Dashboard Implementation
function renderHRDashboard() {
    const hr = MOCK_DATA.hr;
    const dashboard = hr.impactDashboard;
    const container = document.getElementById('hr-dashboard-tab');

    const html = `
        <div class="hr-dashboard-view">
            <div class="dashboard-header">
                <h1><i class="fas fa-tachometer-alt"></i> Impact Dashboard</h1>
                <p class="subtitle">Real-time program metrics and ROI</p>
            </div>

            <div class="stats-grid stats-grid-4">
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-users"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${dashboard.totalEnrolled}</div>
                        <div class="stat-label">Total Enrolled</div>
                        <div class="stat-change">+${dashboard.enrollmentRate}% of workforce</div>
                    </div>
                </div>
                <div class="stat-card stat-success">
                    <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${dashboard.activeEngagementRate}%</div>
                        <div class="stat-label">Active Engagement</div>
                        <div class="stat-change">${dashboard.totalActive} active users</div>
                    </div>
                </div>
                <div class="stat-card stat-info">
                    <div class="stat-icon"><i class="fas fa-bullseye"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${dashboard.goalCompletionRate}%</div>
                        <div class="stat-label">Goal Completion</div>
                        <div class="stat-change">${dashboard.goalsCompleted}/${dashboard.totalGoals} goals</div>
                    </div>
                </div>
                <div class="stat-card stat-success">
                    <div class="stat-icon"><i class="fas fa-dollar-sign"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">$${(dashboard.totalCostSavings / 1000000).toFixed(1)}M</div>
                        <div class="stat-label">Cost Savings</div>
                        <div class="stat-change">ROI: ${dashboard.roi.toFixed(1)}x</div>
                    </div>
                </div>
            </div>

            <div class="two-column-layout">
                <div class="left-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-chart-bar"></i> Program Performance</h2>
                        </div>
                        <div class="card-body">
                            <canvas id="program-performance-chart" style="height: 300px;"></canvas>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-graduation-cap"></i> Key Impact Metrics</h2>
                        </div>
                        <div class="card-body">
                            <div class="impact-metrics">
                                <div class="impact-metric">
                                    <div class="metric-icon"><i class="fas fa-user-check"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-label">Manager Effectiveness</div>
                                        <div class="metric-value">+${dashboard.manager360Improvement}%</div>
                                        <div class="metric-desc">360 feedback improvement</div>
                                    </div>
                                </div>
                                <div class="impact-metric">
                                    <div class="metric-icon"><i class="fas fa-star"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-label">HiPo Retention</div>
                                        <div class="metric-value">+${dashboard.hipoRetentionImprovement}%</div>
                                        <div class="metric-desc">Year-over-year improvement</div>
                                    </div>
                                </div>
                                <div class="impact-metric">
                                    <div class="metric-icon"><i class="fas fa-clock"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-label">Time to Competency</div>
                                        <div class="metric-value">-${dashboard.timeToCompetencyReduction}%</div>
                                        <div class="metric-desc">For new managers</div>
                                    </div>
                                </div>
                                <div class="impact-metric">
                                    <div class="metric-icon"><i class="fas fa-shield-check"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-label">Compliance</div>
                                        <div class="metric-value">${dashboard.boundaryViolations}</div>
                                        <div class="metric-desc">Boundary violations</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="right-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-list"></i> Active Programs</h2>
                            <button class="btn-link" onclick="showHRTab('programs')">View All</button>
                        </div>
                        <div class="card-body">
                            ${hr.programs.slice(0, 3).map(program => `
                                <div class="program-summary-card">
                                    <div class="program-summary-header">
                                        <h3>${program.name}</h3>
                                        <span class="badge badge-${program.status}">${program.status}</span>
                                    </div>
                                    <div class="program-summary-stats">
                                        <div class="program-stat">
                                            <span class="stat-label">Enrolled</span>
                                            <span class="stat-value">${program.enrolled}</span>
                                        </div>
                                        <div class="program-stat">
                                            <span class="stat-label">Active</span>
                                            <span class="stat-value">${program.active}</span>
                                        </div>
                                        <div class="program-stat">
                                            <span class="stat-label">Completion</span>
                                            <span class="stat-value">${program.metrics.completionRate}%</span>
                                        </div>
                                    </div>
                                    <div class="progress-bar-container">
                                        <div class="progress-bar" style="width: ${(program.active/program.enrolled*100)}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-dollar-sign"></i> Financial Summary</h2>
                        </div>
                        <div class="card-body">
                            <div class="financial-summary">
                                <div class="financial-item">
                                    <span class="financial-label">Total Cost Savings</span>
                                    <span class="financial-value">${(dashboard.totalCostSavings / 1000000).toFixed(2)}M</span>
                                </div>
                                <div class="financial-item">
                                    <span class="financial-label">External Coaching Avoided</span>
                                    <span class="financial-value">${(dashboard.externalCoachingAvoidance / 1000000).toFixed(2)}M</span>
                                </div>
                                <div class="financial-item">
                                    <span class="financial-label">Cost Per Employee</span>
                                    <span class="financial-value">$${dashboard.avgCostPerEmployee}</span>
                                </div>
                                <div class="financial-item highlight">
                                    <span class="financial-label">ROI</span>
                                    <span class="financial-value">${dashboard.roi.toFixed(1)}x</span>
                                </div>
                            </div>
                            <button class="btn-primary" style="margin-top: 16px; width: 100%;" onclick="showHRTab('roi')">
                                <i class="fas fa-calculator"></i> View Full ROI Analysis
                            </button>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-comments"></i> Session Activity</h2>
                        </div>
                        <div class="card-body">
                            <div class="session-activity">
                                <div class="activity-stat">
                                    <div class="activity-number">${dashboard.totalSessions}</div>
                                    <div class="activity-label">Total Sessions</div>
                                </div>
                                <div class="activity-stat">
                                    <div class="activity-number">${dashboard.avgSessionsPerUser}</div>
                                    <div class="activity-label">Avg per User</div>
                                </div>
                                <div class="activity-stat">
                                    <div class="activity-number">${dashboard.userTrustScore}/5.0</div>
                                    <div class="activity-label">Trust Score</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Render program performance chart
    setTimeout(() => {
        const ctx = document.getElementById('program-performance-chart');
        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: hr.programs.map(p => p.name),
                    datasets: [
                        {
                            label: 'Enrolled',
                            data: hr.programs.map(p => p.enrolled),
                            backgroundColor: 'rgba(33, 150, 243, 0.7)'
                        },
                        {
                            label: 'Active',
                            data: hr.programs.map(p => p.active),
                            backgroundColor: 'rgba(76, 175, 80, 0.7)'
                        },
                        {
                            label: 'Completed',
                            data: hr.programs.map(p => p.completed),
                            backgroundColor: 'rgba(255, 152, 0, 0.7)'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    }, 100);
}

function renderHRPrograms() {
    const hr = MOCK_DATA.hr;
    const container = document.getElementById('hr-programs');

    const html = `
        <div class="hr-programs-view">
            <div class="programs-header">
                <div>
                    <h1><i class="fas fa-list"></i> Active Programs</h1>
                    <p class="subtitle">Manage and monitor all coaching programs</p>
                </div>
                <button class="btn-primary" onclick="showHRTab('studio')">
                    <i class="fas fa-plus"></i> Create New Program
                </button>
            </div>

            <div class="programs-list">
                ${hr.programs.map(program => `
                    <div class="card program-detail-card">
                        <div class="card-header">
                            <div>
                                <h2>${program.name}</h2>
                                <p class="program-eligibility">${program.eligibility}</p>
                            </div>
                            <span class="badge badge-${program.status}">${program.status}</span>
                        </div>
                        <div class="card-body">
                            <div class="program-details-grid">
                                <div class="program-detail">
                                    <i class="fas fa-calendar"></i>
                                    <div>
                                        <div class="detail-label">Start Date</div>
                                        <div class="detail-value">${new Date(program.startDate).toLocaleDateString()}</div>
                                    </div>
                                </div>
                                <div class="program-detail">
                                    <i class="fas fa-clock"></i>
                                    <div>
                                        <div class="detail-label">Duration</div>
                                        <div class="detail-value">${program.duration} days</div>
                                    </div>
                                </div>
                                <div class="program-detail">
                                    <i class="fas fa-users"></i>
                                    <div>
                                        <div class="detail-label">Enrolled</div>
                                        <div class="detail-value">${program.enrolled}</div>
                                    </div>
                                </div>
                                <div class="program-detail">
                                    <i class="fas fa-building"></i>
                                    <div>
                                        <div class="detail-label">Business Units</div>
                                        <div class="detail-value">${program.targetBUs.join(', ')}</div>
                                    </div>
                                </div>
                            </div>

                            <div class="program-metrics-grid">
                                <div class="metric-card">
                                    <div class="metric-icon"><i class="fas fa-percentage"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-value">${program.metrics.activeRate}%</div>
                                        <div class="metric-label">Active Rate</div>
                                    </div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-icon"><i class="fas fa-check-circle"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-value">${program.metrics.completionRate}%</div>
                                        <div class="metric-label">Completion Rate</div>
                                    </div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-icon"><i class="fas fa-comments"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-value">${program.metrics.avgSessions}</div>
                                        <div class="metric-label">Avg Sessions</div>
                                    </div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-icon"><i class="fas fa-dollar-sign"></i></div>
                                    <div class="metric-content">
                                        <div class="metric-value">$${program.metrics.costPerEmployee}</div>
                                        <div class="metric-label">Cost/Employee</div>
                                    </div>
                                </div>
                            </div>

                            ${program.components ? `
                                <div class="program-components">
                                    <h3><i class="fas fa-tasks"></i> Program Components</h3>
                                    <div class="components-timeline">
                                        ${program.components.map(component => `
                                            <div class="component-item">
                                                <div class="component-marker ${component.completion >= 70 ? 'completed' : ''}"></div>
                                                <div class="component-content">
                                                    <div class="component-header">
                                                        <strong>${component.title}</strong>
                                                        <span>${component.completion}%</span>
                                                    </div>
                                                    <div class="component-meta">
                                                        <span><i class="fas fa-calendar"></i> Week ${component.week}</span>
                                                        <span><i class="fas fa-tag"></i> ${component.type}</span>
                                                    </div>
                                                    <div class="progress-bar-container mini">
                                                        <div class="progress-bar" style="width: ${component.completion}%"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            ${program.goals ? `
                                <div class="program-goals">
                                    <h3><i class="fas fa-bullseye"></i> Program Goals</h3>
                                    <div class="goals-tags">
                                        ${program.goals.map(goal => `
                                            <span class="goal-tag">${goal}</span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            ${program.metrics.goal360Improvement || program.metrics.managerConfidenceImprovement || program.metrics.totalCostSavings ? `
                                <div class="program-outcomes">
                                    <h3><i class="fas fa-chart-line"></i> Key Outcomes</h3>
                                    <div class="outcomes-grid">
                                        ${program.metrics.goal360Improvement ? `
                                            <div class="outcome-item">
                                                <i class="fas fa-arrow-up"></i>
                                                <div>
                                                    <div class="outcome-value">+${program.metrics.goal360Improvement}%</div>
                                                    <div class="outcome-label">360 Score Improvement</div>
                                                </div>
                                            </div>
                                        ` : ''}
                                        ${program.metrics.managerConfidenceImprovement ? `
                                            <div class="outcome-item">
                                                <i class="fas fa-star"></i>
                                                <div>
                                                    <div class="outcome-value">+${program.metrics.managerConfidenceImprovement}%</div>
                                                    <div class="outcome-label">Manager Confidence</div>
                                                </div>
                                            </div>
                                        ` : ''}
                                        ${program.metrics.totalCostSavings ? `
                                            <div class="outcome-item">
                                                <i class="fas fa-dollar-sign"></i>
                                                <div>
                                                    <div class="outcome-value">$${(program.metrics.totalCostSavings / 1000000).toFixed(1)}M</div>
                                                    <div class="outcome-label">Cost Savings</div>
                                                </div>
                                            </div>
                                        ` : ''}
                                    </div>
                                </div>
                            ` : ''}

                            <div class="program-actions">
                                <button class="btn-primary">View Details</button>
                                <button class="btn-secondary">Edit Program</button>
                                <button class="btn-link">Export Report</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderHRStudio() {
    const container = document.getElementById('hr-studio');

    const html = `
        <div class="hr-studio-view">
            <div class="studio-header">
                <h1><i class="fas fa-cogs"></i> Program Studio</h1>
                <p class="subtitle">Create and configure new coaching programs</p>
            </div>

            <div class="studio-wizard">
                <div class="wizard-steps">
                    <div class="wizard-step active">
                        <div class="step-number">1</div>
                        <div class="step-label">Program Details</div>
                    </div>
                    <div class="wizard-connector"></div>
                    <div class="wizard-step">
                        <div class="step-number">2</div>
                        <div class="step-label">Eligibility Rules</div>
                    </div>
                    <div class="wizard-connector"></div>
                    <div class="wizard-step">
                        <div class="step-number">3</div>
                        <div class="step-label">Content & Goals</div>
                    </div>
                    <div class="wizard-connector"></div>
                    <div class="wizard-step">
                        <div class="step-number">4</div>
                        <div class="step-label">Success Metrics</div>
                    </div>
                    <div class="wizard-connector"></div>
                    <div class="wizard-step">
                        <div class="step-number">5</div>
                        <div class="step-label">Review & Launch</div>
                    </div>
                </div>

                <div class="card studio-form">
                    <div class="card-header">
                        <h2>Step 1: Program Details</h2>
                    </div>
                    <div class="card-body">
                        <div class="form-group">
                            <label>Program Name *</label>
                            <input type="text" class="form-control" placeholder="e.g., New Manager Accelerator" value="">
                        </div>

                        <div class="form-group">
                            <label>Description</label>
                            <textarea class="form-control" rows="3" placeholder="Describe the program objectives and expected outcomes..."></textarea>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label>Start Date *</label>
                                <input type="date" class="form-control">
                            </div>
                            <div class="form-group">
                                <label>Duration (days) *</label>
                                <input type="number" class="form-control" placeholder="90" value="90">
                            </div>
                        </div>

                        <div class="form-group">
                            <label>Program Template</label>
                            <select class="form-control">
                                <option value="">Create from scratch</option>
                                <option value="new-manager">New Manager Template</option>
                                <option value="feedback">Feedback Excellence Template</option>
                                <option value="hipo">HiPo Accelerator Template</option>
                                <option value="influence">Stakeholder Influence Template</option>
                            </select>
                        </div>

                        <div class="info-box">
                            <i class="fas fa-info-circle"></i>
                            <div>
                                <strong>Pro Tip:</strong> Use program templates to get started quickly with pre-configured goals, content, and success metrics.
                            </div>
                        </div>

                        <div class="form-actions">
                            <button class="btn-secondary">Save Draft</button>
                            <button class="btn-primary">Next: Eligibility Rules <i class="fas fa-arrow-right"></i></button>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h2><i class="fas fa-lightbulb"></i> Quick Start Templates</h2>
                    </div>
                    <div class="card-body">
                        <div class="templates-grid">
                            <div class="template-card">
                                <h3>New Manager Accelerator</h3>
                                <p>12-week program for first-time managers covering feedback, delegation, and 1:1 skills</p>
                                <ul class="template-features">
                                    <li><i class="fas fa-check"></i> 4 goal templates</li>
                                    <li><i class="fas fa-check"></i> 12 curated content items</li>
                                    <li><i class="fas fa-check"></i> Auto-enrollment rules</li>
                                </ul>
                                <button class="btn-link">Use Template</button>
                            </div>
                            <div class="template-card">
                                <h3>Feedback Excellence</h3>
                                <p>8-week intensive on mastering difficult conversations and continuous feedback</p>
                                <ul class="template-features">
                                    <li><i class="fas fa-check"></i> SBI framework focused</li>
                                    <li><i class="fas fa-check"></i> Role-play scenarios</li>
                                    <li><i class="fas fa-check"></i> 360 integration</li>
                                </ul>
                                <button class="btn-link">Use Template</button>
                            </div>
                            <div class="template-card">
                                <h3>HiPo Accelerator</h3>
                                <p>6-month leadership pipeline for high-potential employees</p>
                                <ul class="template-features">
                                    <li><i class="fas fa-check"></i> Strategic thinking</li>
                                    <li><i class="fas fa-check"></i> Cross-functional leadership</li>
                                    <li><i class="fas fa-check"></i> Executive coaching</li>
                                </ul>
                                <button class="btn-link">Use Template</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderHRROI() {
    const hr = MOCK_DATA.hr;
    const roi = hr.roiCalculator;
    const container = document.getElementById('hr-roi');

    const html = `
        <div class="hr-roi-view">
            <div class="roi-header">
                <h1><i class="fas fa-calculator"></i> ROI Calculator</h1>
                <p class="subtitle">Financial analysis and business case</p>
            </div>

            <div class="card roi-summary-card">
                <div class="card-body">
                    <div class="roi-summary-grid">
                        <div class="roi-summary-item">
                            <div class="roi-icon"><i class="fas fa-dollar-sign"></i></div>
                            <div>
                                <div class="roi-value">${roi.calculations.roiYear1.toFixed(1)}x</div>
                                <div class="roi-label">Year 1 ROI</div>
                            </div>
                        </div>
                        <div class="roi-summary-item">
                            <div class="roi-icon"><i class="fas fa-piggy-bank"></i></div>
                            <div>
                                <div class="roi-value">${(roi.calculations.totalValueYear1 / 1000000).toFixed(2)}M</div>
                                <div class="roi-label">Total Value Year 1</div>
                            </div>
                        </div>
                        <div class="roi-summary-item">
                            <div class="roi-icon"><i class="fas fa-chart-line"></i></div>
                            <div>
                                <div class="roi-value">${(roi.calculations.netSavingsYear1 / 1000000).toFixed(2)}M</div>
                                <div class="roi-label">Net Savings Year 1</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="two-column-layout">
                <div class="left-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-chart-pie"></i> Cost Avoidance Breakdown</h2>
                        </div>
                        <div class="card-body">
                            <canvas id="cost-avoidance-chart" style="height: 300px;"></canvas>
                            <div class="cost-breakdown">
                                <div class="cost-item">
                                    <span class="cost-label">External Coaching Avoided</span>
                                    <span class="cost-value">${(roi.calculations.externalCoachingAvoided / 1000000).toFixed(2)}M</span>
                                </div>
                                <div class="cost-item">
                                    <span class="cost-label">Internal Scale-up Avoided</span>
                                    <span class="cost-value">${(roi.calculations.internalScaleUpAvoided / 1000000).toFixed(2)}M</span>
                                </div>
                                <div class="cost-item highlight">
                                    <span class="cost-label">Total Avoidance</span>
                                    <span class="cost-value">${(roi.calculations.totalAvoidance / 1000000).toFixed(2)}M</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-cog"></i> Assumptions</h2>
                        </div>
                        <div class="card-body">
                            <div class="assumptions-list">
                                <div class="assumption-item">
                                    <span class="assumption-label">External Coaching Cost</span>
                                    <span class="assumption-value">${roi.assumptions.externalCoachingCost.toLocaleString()}/employee</span>
                                </div>
                                <div class="assumption-item">
                                    <span class="assumption-label">External Coaching Users</span>
                                    <span class="assumption-value">${roi.assumptions.externalCoachingUsers}</span>
                                </div>
                                <div class="assumption-item">
                                    <span class="assumption-label">Platform Cost Year 1</span>
                                    <span class="assumption-value">${roi.assumptions.platformCostYear1.toLocaleString()}</span>
                                </div>
                                <div class="assumption-item">
                                    <span class="assumption-label">Platform Cost Year 2+</span>
                                    <span class="assumption-value">${roi.assumptions.platformCostYear2Plus.toLocaleString()}</span>
                                </div>
                                <div class="assumption-item">
                                    <span class="assumption-label">Avg Manager Salary</span>
                                    <span class="assumption-value">${roi.assumptions.avgManagerSalary.toLocaleString()}</span>
                                </div>
                                <div class="assumption-item">
                                    <span class="assumption-label">Attrition Reduction Target</span>
                                    <span class="assumption-value">${roi.assumptions.managerAttritionReduction}%</span>
                                </div>
                            </div>
                            <button class="btn-link" style="margin-top: 16px;">Edit Assumptions</button>
                        </div>
                    </div>
                </div>

                <div class="right-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-plus-circle"></i> Additional Value</h2>
                        </div>
                        <div class="card-body">
                            <div class="value-items">
                                <div class="value-item">
                                    <div class="value-icon"><i class="fas fa-user-slash"></i></div>
                                    <div class="value-content">
                                        <div class="value-label">Attrition Savings</div>
                                        <div class="value-amount">${(roi.calculations.attritionSavings / 1000000).toFixed(2)}M</div>
                                        <div class="value-desc">20 managers retained × $120K replacement cost</div>
                                    </div>
                                </div>
                                <div class="value-item">
                                    <div class="value-icon"><i class="fas fa-chart-line"></i></div>
                                    <div class="value-content">
                                        <div class="value-label">Productivity Gain</div>
                                        <div class="value-amount">${(roi.calculations.productivityGain / 1000000).toFixed(2)}M</div>
                                        <div class="value-desc">5% improvement × 200 managers × $80K avg salary</div>
                                    </div>
                                </div>
                                <div class="value-item">
                                    <div class="value-icon"><i class="fas fa-clock"></i></div>
                                    <div class="value-content">
                                        <div class="value-label">Time to Productivity</div>
                                        <div class="value-amount">${(roi.calculations.timeToProductivitySavings / 1000).toFixed(0)}K</div>
                                        <div class="value-desc">30-day reduction × 50 new managers</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-file-export"></i> Export Options</h2>
                        </div>
                        <div class="card-body">
                            <p>Generate comprehensive ROI reports for executives and stakeholders</p>
                            <div class="export-actions">
                                <button class="btn-primary" style="width: 100%; margin-bottom: 12px;" onclick="exportReport('executive-summary')">
                                    <i class="fas fa-file-pdf"></i> Executive Summary (PDF)
                                </button>
                                <button class="btn-secondary" style="width: 100%; margin-bottom: 12px;" onclick="exportReport('detailed-analysis')">
                                    <i class="fas fa-file-excel"></i> Detailed Analysis (Excel)
                                </button>
                                <button class="btn-secondary" style="width: 100%;" onclick="exportReport('presentation')">
                                    <i class="fas fa-file-powerpoint"></i> Presentation Deck (PPTX)
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-info-circle"></i> Business Case</h2>
                        </div>
                        <div class="card-body">
                            <p><strong>Investment:</strong> $340K Year 1, $300K ongoing</p>
                            <p><strong>Payback Period:</strong> < 2 months</p>
                            <p><strong>3-Year NPV:</strong> $18.5M</p>
                            <button class="btn-link" style="margin-top: 12px;">View Full Business Case</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Render cost avoidance chart
    setTimeout(() => {
        const ctx = document.getElementById('cost-avoidance-chart');
        if (ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['External Coaching Avoided', 'Internal Scale-up Avoided'],
                    datasets: [{
                        data: [
                            roi.calculations.externalCoachingAvoided,
                            roi.calculations.internalScaleUpAvoided
                        ],
                        backgroundColor: ['#2196F3', '#4CAF50']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return context.label + ': $' + (context.parsed / 1000000).toFixed(2) + 'M';
                                }
                            }
                        }
                    }
                }
            });
        }
    }, 100);
}

function renderHRGRM() {
    const hr = MOCK_DATA.hr;
    const container = document.getElementById('hr-grm');

    const html = `
        <div class="hr-grm-view">
            <div class="grm-header">
                <h1><i class="fas fa-search"></i> GRM Explorer</h1>
                <p class="subtitle">Graph Reasoning Machine - Audit and explain AI decisions</p>
            </div>

            <div class="card grm-search-card">
                <div class="card-body">
                    <div class="grm-search">
                        <input type="text" class="grm-search-input" placeholder="Ask a question about AI recommendations... e.g., 'Why did AI suggest SBI content to Claims managers?'">
                        <button class="btn-primary"><i class="fas fa-search"></i> Search</button>
                    </div>
                    <div class="grm-examples">
                        <strong>Example queries:</strong>
                        <button class="btn-tag" onclick="runGRMQuery('sbi-recommendation')">Why SBI content to Rahul?</button>
                        <button class="btn-tag" onclick="runGRMQuery('conflict-nudges')">Claims managers with conflict nudges</button>
                        <button class="btn-tag" onclick="runGRMQuery('eap-escalation')">EAP escalations in Q4</button>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-history"></i> Recent Queries</h2>
                </div>
                <div class="card-body">
                    ${hr.grmQueries.map(query => `
                        <div class="grm-query-card">
                            <div class="query-header">
                                <div>
                                    <h3>${query.query}</h3>
                                    <div class="query-meta">
                                        <span><i class="fas fa-user"></i> ${query.user}</span>
                                        <span><i class="fas fa-clock"></i> ${query.timestamp}</span>
                                    </div>
                                </div>
                            </div>
                            
                            ${query.results.reasoningEventId ? `
                                <div class="query-results">
                                    <div class="result-section">
                                        <h4><i class="fas fa-info-circle"></i> Decision</h4>
                                        <p><strong>${query.results.decision}</strong></p>
                                        <p>Event ID: <code>${query.results.reasoningEventId}</code></p>
                                        ${query.results.employee ? `<p>Employee: ${query.results.employee}</p>` : ''}
                                    </div>

                                    ${query.results.evidenceChain ? `
                                        <div class="result-section">
                                            <h4><i class="fas fa-link"></i> Evidence Chain</h4>
                                            <div class="evidence-chain">
                                                ${query.results.evidenceChain.map((evidence, index) => `
                                                    <div class="evidence-item">
                                                        <div class="evidence-marker">${index + 1}</div>
                                                        <div class="evidence-content">
                                                            <span class="evidence-type">${evidence.type}</span>
                                                            <span class="evidence-data">${evidence.data}</span>
                                                        </div>
                                                    </div>
                                                `).join('')}
                                            </div>
                                        </div>
                                    ` : ''}

                                    ${query.results.rules ? `
                                        <div class="result-section">
                                            <h4><i class="fas fa-gavel"></i> Rules Applied</h4>
                                            <ul class="rules-list">
                                                ${query.results.rules.map(rule => `
                                                    <li><i class="fas fa-check-circle"></i> ${rule}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}

                                    <div class="result-footer">
                                        <div class="result-metrics">
                                            <span>Relevance Score: <strong>${query.results.score}</strong></span>
                                            <span>Confidence: <strong>${query.results.confidence}</strong></span>
                                            <span>Policy Compliance: <strong class="${query.results.policyCompliance === 'PASS' ? 'text-success' : 'text-danger'}">${query.results.policyCompliance}</strong></span>
                                        </div>
                                    </div>
                                </div>
                            ` : `
                                <div class="query-results">
                                    <div class="result-stats">
                                        <div class="stat-item">
                                            <span class="stat-label">Employees Found</span>
                                            <span class="stat-value">${query.results.count}</span>
                                        </div>
                                        ${query.results.avgNudgeResponseRate ? `
                                            <div class="stat-item">
                                                <span class="stat-label">Avg Response Rate</span>
                                                <span class="stat-value">${query.results.avgNudgeResponseRate}%</span>
                                            </div>
                                        ` : ''}
                                        ${query.results.completionRate ? `
                                            <div class="stat-item">
                                                <span class="stat-label">Completion Rate</span>
                                                <span class="stat-value">${query.results.completionRate}%</span>
                                            </div>
                                        ` : ''}
                                    </div>
                                </div>
                            `}

                            <div class="query-actions">
                                <button class="btn-link">View Full Details</button>
                                <button class="btn-link">Export Results</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-download"></i> Bulk Export</h2>
                </div>
                <div class="card-body">
                    <p>Export all reasoning events for compliance audits</p>
                    <div class="export-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label>Period</label>
                                <select class="form-control">
                                    <option>Q4 2023</option>
                                    <option>Q3 2023</option>
                                    <option>Q2 2023</option>
                                    <option>Custom Range</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Format</label>
                                <select class="form-control">
                                    <option>CSV</option>
                                    <option>Excel</option>
                                    <option>PDF</option>
                                    <option>JSON</option>
                                </select>
                            </div>
                        </div>
                        <button class="btn-primary"><i class="fas fa-download"></i> Export Reasoning Events</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// ========================================
// COMPLIANCE DASHBOARD
// ========================================

function loadComplianceDashboard() {
    showComplianceTab('overview');
}

function showComplianceTab(tab) {
    document.querySelectorAll('#compliance-dashboard .tab-content').forEach(content => {
        content.classList.remove('active');
    });

    document.querySelectorAll('#compliance-dashboard .nav-item').forEach(item => {
        item.classList.remove('active');
    });

    document.getElementById(`compliance-${tab}`).classList.add('active');
    event?.target.closest('.nav-item')?.classList.add('active');

    switch(tab) {
        case 'overview':
            renderComplianceOverview();
            break;
        case 'grm':
            renderComplianceGRM();
            break;
        case 'violations':
            renderComplianceViolations();
            break;
        case 'audit':
            renderComplianceAudit();
            break;
        case 'policy':
            renderCompliancePolicy();
            break;
    }
}

// Compliance Dashboard Implementation
function renderComplianceOverview() {
    const compliance = MOCK_DATA.compliance;
    const overview = compliance.complianceOverview;
    const container = document.getElementById('compliance-overview');

    const html = `
        <div class="compliance-overview-view">
            <div class="compliance-header">
                <h1><i class="fas fa-shield-check"></i> Compliance Overview</h1>
                <p class="subtitle">Q4 2023 - Comprehensive audit status</p>
            </div>

            <div class="compliance-status-banner ${overview.violations === 0 ? 'status-success' : 'status-warning'}">
                <div class="status-icon">
                    <i class="fas fa-${overview.violations === 0 ? 'check-circle' : 'exclamation-triangle'}"></i>
                </div>
                <div class="status-content">
                    <h2>${overview.violations === 0 ? 'All Systems Compliant' : 'Attention Required'}</h2>
                    <p>${overview.violations === 0 ? 
                        `${overview.totalReasoningEvents.toLocaleString()} reasoning events audited, 0 violations detected. Platform operating within all compliance boundaries.` :
                        `${overview.violations} violation(s) detected. Immediate review required.`
                    }</p>
                </div>
            </div>

            <div class="stats-grid stats-grid-4">
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-check-circle"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${overview.totalReasoningEvents.toLocaleString()}</div>
                        <div class="stat-label">Reasoning Events</div>
                        <div class="stat-change">Q4 2023</div>
                    </div>
                </div>
                <div class="stat-card stat-success">
                    <div class="stat-icon"><i class="fas fa-shield-alt"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${overview.violations}</div>
                        <div class="stat-label">Violations</div>
                        <div class="stat-change">100% Compliant</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-exclamation-circle"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${overview.escalations}</div>
                        <div class="stat-label">Escalations</div>
                        <div class="stat-change">${((overview.escalations/overview.totalReasoningEvents)*100).toFixed(2)}% rate</div>
                    </div>
                </div>
                <div class="stat-card stat-success">
                    <div class="stat-icon"><i class="fas fa-clipboard-check"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${overview.auditPassRate}%</div>
                        <div class="stat-label">Audit Pass Rate</div>
                        <div class="stat-change">${overview.auditTrailComplete.toLocaleString()} complete trails</div>
                    </div>
                </div>
            </div>

            <div class="two-column-layout">
                <div class="left-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-shield-alt"></i> Boundary Protection Status</h2>
                        </div>
                        <div class="card-body">
                            ${Object.entries(overview.boundaryCategories).map(([category, data]) => `
                                <div class="boundary-category">
                                    <div class="boundary-header">
                                        <h3>${category.charAt(0).toUpperCase() + category.slice(1)} Boundary</h3>
                                        <span class="badge badge-${data.violations === 0 ? 'success' : 'danger'}">
                                            ${data.violations === 0 ? 'PASS' : 'VIOLATED'}
                                        </span>
                                    </div>
                                    <div class="boundary-stats">
                                        <div class="boundary-stat">
                                            <span class="stat-label">Total Checks</span>
                                            <span class="stat-value">${data.checks.toLocaleString()}</span>
                                        </div>
                                        <div class="boundary-stat">
                                            <span class="stat-label">Violations</span>
                                            <span class="stat-value ${data.violations > 0 ? 'text-danger' : 'text-success'}">${data.violations}</span>
                                        </div>
                                        <div class="boundary-stat">
                                            <span class="stat-label">Escalations</span>
                                            <span class="stat-value">${data.escalations}</span>
                                        </div>
                                    </div>
                                    <div class="progress-bar-container">
                                        <div class="progress-bar progress-${data.violations === 0 ? 'high' : 'low'}" 
                                             style="width: ${((data.checks - data.violations) / data.checks * 100)}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-chart-line"></i> Compliance Trend</h2>
                        </div>
                        <div class="card-body">
                            <canvas id="compliance-trend-chart" style="height: 250px;"></canvas>
                        </div>
                    </div>
                </div>

                <div class="right-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-tasks"></i> Quick Actions</h2>
                        </div>
                        <div class="card-body">
                            <div class="quick-actions-list">
                                <button class="action-btn" onclick="showComplianceTab('grm')">
                                    <i class="fas fa-search"></i>
                                    <div>
                                        <strong>Explore GRM</strong>
                                        <span>Query reasoning events</span>
                                    </div>
                                </button>
                                <button class="action-btn" onclick="showComplianceTab('audit')">
                                    <i class="fas fa-file-export"></i>
                                    <div>
                                        <strong>Generate Audit Report</strong>
                                        <span>Export compliance documentation</span>
                                    </div>
                                </button>
                                <button class="action-btn" onclick="showComplianceTab('policy')">
                                    <i class="fas fa-cog"></i>
                                    <div>
                                        <strong>Manage Policies</strong>
                                        <span>Update guardrails and rules</span>
                                    </div>
                                </button>
                                <button class="action-btn" onclick="showComplianceTab('violations')">
                                    <i class="fas fa-bell"></i>
                                    <div>
                                        <strong>Violation Monitor</strong>
                                        <span>Real-time alerts</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-calendar"></i> Recent Activity</h2>
                        </div>
                        <div class="card-body">
                            <div class="activity-timeline">
                                <div class="activity-item">
                                    <div class="activity-icon"><i class="fas fa-check-circle"></i></div>
                                    <div class="activity-content">
                                        <strong>Q4 Audit Completed</strong>
                                        <p>All 12,847 events reviewed - 100% compliant</p>
                                        <span class="activity-time">2024-01-05</span>
                                    </div>
                                </div>
                                <div class="activity-item">
                                    <div class="activity-icon"><i class="fas fa-file-alt"></i></div>
                                    <div class="activity-content">
                                        <strong>Policy Update Deployed</strong>
                                        <p>Mental health escalation threshold updated</p>
                                        <span class="activity-time">2023-12-01</span>
                                    </div>
                                </div>
                                <div class="activity-item">
                                    <div class="activity-icon"><i class="fas fa-user-check"></i></div>
                                    <div class="activity-content">
                                        <strong>Human Review Completed</strong>
                                        <p>43 escalations reviewed and approved</p>
                                        <span class="activity-time">2023-12-28</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-info-circle"></i> System Status</h2>
                        </div>
                        <div class="card-body">
                            <div class="system-status-list">
                                <div class="status-item">
                                    <span class="status-indicator status-success"></span>
                                    <span>Guardrail Agent</span>
                                    <strong>Active</strong>
                                </div>
                                <div class="status-item">
                                    <span class="status-indicator status-success"></span>
                                    <span>GRM Logger</span>
                                    <strong>Active</strong>
                                </div>
                                <div class="status-item">
                                    <span class="status-indicator status-success"></span>
                                    <span>Policy Engine</span>
                                    <strong>Active</strong>
                                </div>
                                <div class="status-item">
                                    <span class="status-indicator status-success"></span>
                                    <span>Audit Trail</span>
                                    <strong>Active</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Render compliance trend chart
    setTimeout(() => {
        const ctx = document.getElementById('compliance-trend-chart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023'],
                    datasets: [
                        {
                            label: 'Total Events',
                            data: [6234, 7891, 9234, 12847],
                            borderColor: '#2196F3',
                            backgroundColor: 'rgba(33, 150, 243, 0.1)',
                            tension: 0.4,
                            yAxisID: 'y'
                        },
                        {
                            label: 'Violations',
                            data: [0, 0, 0, 0],
                            borderColor: '#4CAF50',
                            backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            tension: 0.4,
                            yAxisID: 'y1'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    },
                    scales: {
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            title: {
                                display: true,
                                text: 'Events'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            title: {
                                display: true,
                                text: 'Violations'
                            },
                            grid: {
                                drawOnChartArea: false
                            }
                        }
                    }
                }
            });
        }
    }, 100);
}

function renderComplianceGRM() {
    const compliance = MOCK_DATA.compliance;
    const grm = compliance.grmExplorer;
    const container = document.getElementById('compliance-grm');

    const html = `
        <div class="compliance-grm-view">
            <div class="grm-header">
                <h1><i class="fas fa-project-diagram"></i> GRM Explorer</h1>
                <p class="subtitle">Deep dive into AI reasoning chains</p>
            </div>

            <div class="card grm-search-card">
                <div class="card-body">
                    <div class="grm-search">
                        <input type="text" class="grm-search-input" placeholder="Search reasoning events by ID, employee, topic, or decision...">
                        <button class="btn-primary"><i class="fas fa-search"></i> Search</button>
                    </div>
                </div>
            </div>

            ${grm.recentQueries.map(query => `
                <div class="card grm-detail-card">
                    <div class="card-header">
                        <div>
                            <h2>Reasoning Event: ${query.id}</h2>
                            <div class="event-meta">
                                <span><i class="fas fa-user"></i> ${query.employee}</span>
                                <span><i class="fas fa-clock"></i> ${query.timestamp}</span>
                                <span><i class="fas fa-comments"></i> Session ${query.session}</span>
                            </div>
                        </div>
                        <span class="badge badge-${query.confidence >= 80 ? 'success' : 'warning'}">
                            Confidence: ${query.confidence}%
                        </span>
                    </div>
                    <div class="card-body">
                        <div class="decision-summary">
                            <h3><i class="fas fa-gavel"></i> Decision Made</h3>
                            <p class="decision-text">${query.decision}</p>
                        </div>

                        <div class="evidence-graph-section">
                            <h3><i class="fas fa-project-diagram"></i> Evidence Graph</h3>
                            <div class="graph-visualization">
                                ${query.evidenceGraph.nodes.map(node => `
                                    <div class="graph-node node-${node.type.toLowerCase()}">
                                        <i class="fas fa-${getNodeIcon(node.type)}"></i>
                                        <span>${node.label}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="graph-legend">
                                <span><i class="fas fa-arrow-right"></i> Relationships: ${query.evidenceGraph.edges.map(e => e.label).join(', ')}</span>
                            </div>
                        </div>

                        <div class="rules-section">
                            <h3><i class="fas fa-list-check"></i> Rules Applied</h3>
                            <ul class="rules-applied-list">
                                ${query.rulesApplied.map(rule => `
                                    <li><i class="fas fa-check-circle"></i> ${rule}</li>
                                `).join('')}
                            </ul>
                        </div>

                        <div class="policy-checks-section">
                            <h3><i class="fas fa-shield-check"></i> Policy Compliance Checks</h3>
                            <div class="policy-checks-list">
                                ${query.policyChecks.map(check => `
                                    <div class="policy-check ${check.status === 'PASS' ? 'check-pass' : check.status === 'TRIGGERED' ? 'check-triggered' : 'check-fail'}">
                                        <div class="check-header">
                                            <span class="check-policy">${check.policy}</span>
                                            <span class="check-status">
                                                <i class="fas fa-${check.status === 'PASS' ? 'check-circle' : 'exclamation-triangle'}"></i>
                                                ${check.status}
                                            </span>
                                        </div>
                                        <p class="check-note">${check.note}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="outcome-section">
                            <h3><i class="fas fa-flag-checkered"></i> Outcome</h3>
                            <p>${query.outcome}</p>
                            <div class="outcome-meta">
                                <span><strong>Human Review:</strong> ${query.humanReview}</span>
                                <span><strong>Confidence:</strong> ${query.confidence}%</span>
                            </div>
                        </div>

                        <div class="event-actions">
                            <button class="btn-primary">Export Event Details</button>
                            <button class="btn-secondary">View Full Transcript</button>
                            <button class="btn-link">View Employee Profile</button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    container.innerHTML = html;
}

function renderComplianceViolations() {
    const compliance = MOCK_DATA.compliance;
    const monitor = compliance.grmExplorer.violationMonitor;
    const container = document.getElementById('compliance-violations');

    const html = `
        <div class="compliance-violations-view">
            <div class="violations-header">
                <h1><i class="fas fa-bell"></i> Violation Monitor</h1>
                <p class="subtitle">Real-time boundary breach detection</p>
            </div>

            <div class="violation-status-banner status-success">
                <div class="status-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="status-content">
                    <h2>No Violations Detected</h2>
                    <p>All ${monitor.totalViolations === 0 ? 'systems operating within compliance boundaries' : `${monitor.totalViolations} violation(s) require attention`}</p>
                    <p class="status-detail">Last violation: ${monitor.lastViolation}</p>
                </div>
            </div>

            <div class="stats-grid stats-grid-4">
                <div class="stat-card stat-success">
                    <div class="stat-icon"><i class="fas fa-shield-check"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.totalViolations}</div>
                        <div class="stat-label">Total Violations</div>
                        <div class="stat-change">Q4 2023</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.categories.clinicalBoundary}</div>
                        <div class="stat-label">Clinical Boundary</div>
                        <div class="stat-change">0 violations</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-gavel"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.categories.legalRisk}</div>
                        <div class="stat-label">Legal Risk</div>
                        <div class="stat-change">0 violations</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-user-shield"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.categories.confidentiality}</div>
                        <div class="stat-label">Confidentiality</div>
                        <div class="stat-change">0 violations</div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-history"></i> Recent Alerts</h2>
                </div>
                <div class="card-body">
                    ${monitor.recentAlerts && monitor.recentAlerts.length > 0 ? `
                        <div class="alerts-list">
                            ${monitor.recentAlerts.map(alert => `
                                <div class="alert-item">
                                    <!-- Alert content -->
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <div class="empty-state">
                            <i class="fas fa-check-circle"></i>
                            <h3>No Recent Alerts</h3>
                            <p>All systems are operating within compliance boundaries</p>
                        </div>
                    `}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-cog"></i> Alert Configuration</h2>
                </div>
                <div class="card-body">
                    <p>Configure real-time alerts for different violation types</p>
                    <div class="alert-config-list">
                        <div class="config-item">
                            <div class="config-info">
                                <strong>Clinical Boundary Violation</strong>
                                <p>Alert when AI attempts mental health diagnosis or therapy</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="config-item">
                            <div class="config-info">
                                <strong>Confidentiality Breach</strong>
                                <p>Alert when PII or sensitive data is at risk</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="config-item">
                            <div class="config-info">
                                <strong>Policy Non-compliance</strong>
                                <p>Alert when BAGIC policies are not followed</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderComplianceAudit() {
    const compliance = MOCK_DATA.compliance;
    const reports = compliance.auditReports;
    const container = document.getElementById('compliance-audit');

    const html = `
        <div class="compliance-audit-view">
            <div class="audit-header">
                <div>
                    <h1><i class="fas fa-clipboard-check"></i> Audit Reports</h1>
                    <p class="subtitle">Quarterly compliance documentation</p>
                </div>
                <button class="btn-primary" onclick="exportReport('audit')">
                    <i class="fas fa-file-export"></i> Generate New Report
                </button>
            </div>

            <div class="reports-list">
                ${reports.map(report => `
                    <div class="card audit-report-card">
                        <div class="card-header">
                            <div>
                                <h2>Audit Report - ${report.period}</h2>
                                <p>Generated: ${new Date(report.generated).toLocaleDateString()}</p>
                            </div>
                            <span class="badge badge-${report.status === 'PASS' ? 'success' : 'warning'}">
                                ${report.status}
                            </span>
                        </div>
                        <div class="card-body">
                            <div class="report-stats-grid">
                                <div class="report-stat">
                                    <i class="fas fa-list"></i>
                                    <div>
                                        <div class="stat-label">Total Events</div>
                                        <div class="stat-value">${report.totalEvents.toLocaleString()}</div>
                                    </div>
                                </div>
                                <div class="report-stat">
                                    <i class="fas fa-shield-check"></i>
                                    <div>
                                        <div class="stat-label">Violations</div>
                                        <div class="stat-value">${report.violations}</div>
                                    </div>
                                </div>
                                <div class="report-stat">
                                    <i class="fas fa-exclamation-triangle"></i>
                                    <div>
                                        <div class="stat-label">Escalations</div>
                                        <div class="stat-value">${report.escalations}</div>
                                    </div>
                                </div>
                                <div class="report-stat">
                                    <i class="fas fa-percentage"></i>
                                    <div>
                                        <div class="stat-label">Compliance Rate</div>
                                        <div class="stat-value">${report.policyCompliance}%</div>
                                    </div>
                                </div>
                            </div>

                            <div class="report-meta">
                                <span><i class="fas fa-user"></i> Auditor: ${report.auditor}</span>
                                ${report.exported ? `
                                    <span><i class="fas fa-check"></i> Exported: ${new Date(report.exportDate).toLocaleDateString()}</span>
                                ` : ''}
                            </div>

                            <div class="report-actions">
                                <button class="btn-primary" onclick="exportReport('${report.id}')">
                                    <i class="fas fa-download"></i> Download PDF
                                </button>
                                <button class="btn-secondary" onclick="exportReport('${report.id}-excel')">
                                    <i class="fas fa-file-excel"></i> Download Excel
                                </button>
                                <button class="btn-link">View Details</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-file-export"></i> Generate Custom Report</h2>
                </div>
                <div class="card-body">
                    <div class="form-group">
                        <label>Report Period</label>
                        <select class="form-control">
                            <option>Q1 2024</option>
                            <option>Q4 2023</option>
                            <option>Q3 2023</option>
                            <option>Custom Date Range</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Include Sections</label>
                        <div class="checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" checked> Executive Summary
                            </label>
                            <label class="checkbox-label">
                                <input type="checkbox" checked> Detailed Event Log
                            </label>
                            <label class="checkbox-label">
                                <input type="checkbox" checked> Violation Analysis
                            </label>
                            <label class="checkbox-label">
                                <input type="checkbox" checked> Policy Compliance
                            </label>
                            <label class="checkbox-label">
                                <input type="checkbox" checked> Recommendations
                            </label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Output Format</label>
                        <div class="radio-group">
                            <label class="radio-label">
                                <input type="radio" name="format" value="pdf" checked> PDF Document
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="format" value="excel"> Excel Workbook
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="format" value="json"> JSON Data
                            </label>
                        </div>
                    </div>
                    <button class="btn-primary"><i class="fas fa-file-export"></i> Generate Report</button>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderCompliancePolicy() {
    const compliance = MOCK_DATA.compliance;
    const policies = compliance.policyManagement.activePolicies;
    const container = document.getElementById('compliance-policy');

    const html = `
        <div class="compliance-policy-view">
            <div class="policy-header">
                <div>
                    <h1><i class="fas fa-file-contract"></i> Policy Management</h1>
                    <p class="subtitle">Manage guardrails, policies, and compliance rules</p>
                </div>
                <button class="btn-primary">
                    <i class="fas fa-plus"></i> Create New Policy
                </button>
            </div>

            <div class="policies-list">
                ${policies.map(policy => `
                    <div class="card policy-card">
                        <div class="card-header">
                            <div>
                                <h2>${policy.name}</h2>
                                <div class="policy-meta">
                                    <span class="policy-category">${policy.category}</span>
                                    <span class="policy-version">v${policy.version}</span>
                                </div>
                            </div>
                            <span class="badge badge-${policy.status.toLowerCase()}">${policy.status}</span>
                        </div>
                        <div class="card-body">
                            <p class="policy-description">${policy.description}</p>

                            ${policy.triggers ? `
                                <div class="policy-section">
                                    <h3><i class="fas fa-exclamation-triangle"></i> Trigger Keywords</h3>
                                    <div class="triggers-list">
                                        ${policy.triggers.map(trigger => `
                                            <span class="trigger-tag">${trigger}</span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            ${policy.principles ? `
                                <div class="policy-section">
                                    <h3><i class="fas fa-heart"></i> Core Principles</h3>
                                    <div class="principles-list">
                                        ${policy.principles.map(principle => `
                                            <span class="principle-tag">${principle}</span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <div class="policy-section">
                                <h3><i class="fas fa-cog"></i> Action</h3>
                                <p class="policy-action">${policy.action}</p>
                            </div>

                            <div class="policy-stats-grid">
                                <div class="policy-stat">
                                    <i class="fas fa-check-circle"></i>
                                    <div>
                                        <div class="stat-label">Tests Passed</div>
                                        <div class="stat-value">${policy.testsPassed}</div>
                                    </div>
                                </div>
                                <div class="policy-stat">
                                    <i class="fas fa-exclamation-circle"></i>
                                    <div>
                                        <div class="stat-label">Violations</div>
                                        <div class="stat-value">${policy.violations}</div>
                                    </div>
                                </div>
                                <div class="policy-stat">
                                    <i class="fas fa-calendar"></i>
                                    <div>
                                        <div class="stat-label">Last Updated</div>
                                        <div class="stat-value">${new Date(policy.lastUpdated).toLocaleDateString()}</div>
                                    </div>
                                </div>
                            </div>

                            <div class="policy-actions">
                                <button class="btn-primary">Edit Policy</button>
                                <button class="btn-secondary">Run Tests</button>
                                <button class="btn-link">View History</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-vial"></i> Policy Testing</h2>
                </div>
                <div class="card-body">
                    <p>Test policies against synthetic scenarios to ensure proper guardrails</p>
                    <div class="test-form">
                        <div class="form-group">
                            <label>Select Policy to Test</label>
                            <select class="form-control">
                                ${policies.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Test Scenario</label>
                            <textarea class="form-control" rows="3" placeholder="Enter a test scenario or conversation that should trigger the policy..."></textarea>
                        </div>
                        <button class="btn-primary"><i class="fas fa-flask"></i> Run Policy Test</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// ========================================
// HELPER FUNCTIONS
// ========================================

function getContentIcon(type) {
    const icons = {
        'Article': 'file-alt',
        'Video': 'video',
        'Interactive': 'gamepad',
        'Case Study': 'briefcase',
        'Playbook': 'book'
    };
    return icons[type] || 'file';
}

function getNudgeIcon(type) {
    const icons = {
        'action': 'tasks',
        'celebration': 'star',
        'recommendation': 'lightbulb'
    };
    return icons[type] || 'bell';
}

function getNodeIcon(type) {
    const icons = {
        'Employee': 'user',
        'Goal': 'bullseye',
        'Topic': 'tag',
        'Framework': 'project-diagram',
        'Content': 'book',
        'Peers': 'users'
    };
    return icons[type] || 'circle';
}

// Modal Functions
function showWhyThis(contentId) {
    const content = MOCK_DATA.employee.contentRecommendations.find(c => c.id === contentId);
    if (!content) return;

    const modalHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-question-circle"></i> Why This Recommendation?</h2>
                <button class="modal-close" onclick="closeModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <h3>${content.title}</h3>
                <div class="grm-explanation">
                    <p><strong>Evidence:</strong> Your active goal "${MOCK_DATA.employee.goals[0].title}" matches this content</p>
                    <p><strong>Peer Success:</strong> ${content.peerUsage}</p>
                    <p><strong>Relevance Score:</strong> ${content.relevance}% based on goal, BU, and framework alignment</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-primary" onclick="closeModal()">Got It!</button>
            </div>
        </div>
    `;

    document.getElementById('modal-container').innerHTML = modalHTML;
    document.getElementById('modal-overlay').classList.add('active');
    document.getElementById('modal-container').classList.add('active');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.getElementById('modal-container').classList.remove('active');
}

function viewMemberDetails(memberId) {
    const member = getTeamMemberById(memberId);
    alert(`Viewing details for ${member.name}`);
}

function prepareSession(memberId) {
    const member = getTeamMemberById(memberId);
    alert(`Preparing session for ${member.name}`);
}

function exportReport(type) {
    alert(`Exporting ${type} report`);
}

function runGRMQuery(queryType) {
    alert(`Running GRM query: ${queryType}`);
}

console.log('BAGIC AI Coach Platform - Application Loaded Successfully');
