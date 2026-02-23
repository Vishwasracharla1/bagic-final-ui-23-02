// HR Dashboard Functions for BAGIC AI Coach Platform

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
                        <div class="stat-change">${dashboard.totalActive} active</div>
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
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                                <div style="text-align: center; padding: 16px; background: #E3F2FD; border-radius: 8px;">
                                    <i class="fas fa-user-check" style="font-size: 32px; color: #1976D2; margin-bottom: 8px;"></i>
                                    <div style="font-size: 24px; font-weight: 600; color: #1976D2;">+${dashboard.manager360Improvement}%</div>
                                    <div style="font-size: 12px; color: #666;">Manager Effectiveness</div>
                                </div>
                                <div style="text-align: center; padding: 16px; background: #E8F5E9; border-radius: 8px;">
                                    <i class="fas fa-star" style="font-size: 32px; color: #4CAF50; margin-bottom: 8px;"></i>
                                    <div style="font-size: 24px; font-weight: 600; color: #4CAF50;">+${dashboard.hipoRetentionImprovement}%</div>
                                    <div style="font-size: 12px; color: #666;">HiPo Retention</div>
                                </div>
                                <div style="text-align: center; padding: 16px; background: #FFF3E0; border-radius: 8px;">
                                    <i class="fas fa-clock" style="font-size: 32px; color: #FF9800; margin-bottom: 8px;"></i>
                                    <div style="font-size: 24px; font-weight: 600; color: #FF9800;">-${dashboard.timeToCompetencyReduction}%</div>
                                    <div style="font-size: 12px; color: #666;">Time to Competency</div>
                                </div>
                                <div style="text-align: center; padding: 16px; background: #E8F5E9; border-radius: 8px;">
                                    <i class="fas fa-shield-check" style="font-size: 32px; color: #4CAF50; margin-bottom: 8px;"></i>
                                    <div style="font-size: 24px; font-weight: 600; color: #4CAF50;">${dashboard.boundaryViolations}</div>
                                    <div style="font-size: 12px; color: #666;">Boundary Violations</div>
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
                                <div style="padding: 12px; background: #f5f5f5; border-radius: 8px; margin-bottom: 12px;">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                        <strong>${program.name}</strong>
                                        <span class="badge badge-${program.status}">${program.status}</span>
                                    </div>
                                    <div style="display: flex; gap: 20px; font-size: 13px; color: #666; margin-bottom: 8px;">
                                        <div>Enrolled: <strong>${program.enrolled}</strong></div>
                                        <div>Active: <strong>${program.active}</strong></div>
                                        <div>Complete: <strong>${program.metrics.completionRate}%</strong></div>
                                    </div>
                                    <div class="progress-bar-container">
                                        <div class="progress-bar" style="width: ${(program.active/program.enrolled*100)}%; background: #4CAF50;"></div>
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
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eee;">
                                <span>Total Cost Savings</span>
                                <strong style="color: #4CAF50;">${(dashboard.totalCostSavings / 1000000).toFixed(2)}M</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eee;">
                                <span>External Coaching Avoided</span>
                                <strong>${(dashboard.externalCoachingAvoidance / 1000000).toFixed(2)}M</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eee;">
                                <span>Cost Per Employee</span>
                                <strong>$${dashboard.avgCostPerEmployee}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; background: #E8F5E9; margin: 12px -16px -16px; padding: 16px;">
                                <span><strong>ROI</strong></span>
                                <strong style="color: #4CAF50; font-size: 20px;">${dashboard.roi.toFixed(1)}x</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Render chart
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
            <div class="programs-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 24px;">
                <div>
                    <h1><i class="fas fa-list"></i> Active Programs</h1>
                    <p class="subtitle">Manage and monitor all coaching programs</p>
                </div>
                <button class="btn-primary" onclick="showHRTab('studio')">
                    <i class="fas fa-plus"></i> Create New Program
                </button>
            </div>

            ${hr.programs.map(program => `
                <div class="card" style="margin-bottom: 24px;">
                    <div class="card-header">
                        <div>
                            <h2>${program.name}</h2>
                            <p style="margin: 4px 0 0 0; color: #666;">${program.eligibility}</p>
                        </div>
                        <span class="badge badge-${program.status}">${program.status}</span>
                    </div>
                    <div class="card-body">
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 20px;">
                            <div>
                                <div style="color: #666; font-size: 12px; margin-bottom: 4px;">
                                    <i class="fas fa-calendar"></i> Start Date
                                </div>
                                <strong>${new Date(program.startDate).toLocaleDateString()}</strong>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 12px; margin-bottom: 4px;">
                                    <i class="fas fa-clock"></i> Duration
                                </div>
                                <strong>${program.duration} days</strong>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 12px; margin-bottom: 4px;">
                                    <i class="fas fa-users"></i> Enrolled
                                </div>
                                <strong>${program.enrolled}</strong>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 12px; margin-bottom: 4px;">
                                    <i class="fas fa-building"></i> Business Units
                                </div>
                                <strong>${program.targetBUs.join(', ')}</strong>
                            </div>
                        </div>

                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px;">
                            <div style="text-align: center; padding: 12px; background: #E3F2FD; border-radius: 8px;">
                                <div style="font-size: 20px; font-weight: 600; color: #1976D2;">${program.metrics.activeRate}%</div>
                                <div style="font-size: 11px; color: #666;">Active Rate</div>
                            </div>
                            <div style="text-align: center; padding: 12px; background: #E8F5E9; border-radius: 8px;">
                                <div style="font-size: 20px; font-weight: 600; color: #4CAF50;">${program.metrics.completionRate}%</div>
                                <div style="font-size: 11px; color: #666;">Completion</div>
                            </div>
                            <div style="text-align: center; padding: 12px; background: #FFF3E0; border-radius: 8px;">
                                <div style="font-size: 20px; font-weight: 600; color: #FF9800;">${program.metrics.avgSessions}</div>
                                <div style="font-size: 11px; color: #666;">Avg Sessions</div>
                            </div>
                            <div style="text-align: center; padding: 12px; background: #E8F5E9; border-radius: 8px;">
                                <div style="font-size: 20px; font-weight: 600; color: #4CAF50;">$${program.metrics.costPerEmployee}</div>
                                <div style="font-size: 11px; color: #666;">Cost/Employee</div>
                            </div>
                        </div>

                        ${program.goals ? `
                            <div style="margin-bottom: 16px;">
                                <h3 style="font-size: 14px; margin-bottom: 8px;"><i class="fas fa-bullseye"></i> Program Goals</h3>
                                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                    ${program.goals.map(goal => `
                                        <span style="background: #E3F2FD; color: #1976D2; padding: 4px 12px; border-radius: 16px; font-size: 12px;">${goal}</span>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        <div style="display: flex; gap: 12px;">
                            <button class="btn-primary">View Details</button>
                            <button class="btn-secondary">Edit Program</button>
                            <button class="btn-link">Export Report</button>
                        </div>
                    </div>
                </div>
            `).join('')}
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

            <div class="card">
                <div class="card-header">
                    <h2>Create New Program</h2>
                </div>
                <div class="card-body">
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">Program Name *</label>
                        <input type="text" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px;" placeholder="e.g., New Manager Accelerator">
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">Description</label>
                        <textarea style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px;" rows="3" placeholder="Describe the program objectives..."></textarea>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 600;">Start Date *</label>
                            <input type="date" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 600;">Duration (days) *</label>
                            <input type="number" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px;" value="90">
                        </div>
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">Program Template</label>
                        <select style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px;">
                            <option>Create from scratch</option>
                            <option>New Manager Template</option>
                            <option>Feedback Excellence Template</option>
                            <option>HiPo Accelerator Template</option>
                        </select>
                    </div>

                    <div style="display: flex; gap: 12px;">
                        <button class="btn-secondary">Save Draft</button>
                        <button class="btn-primary">Next: Eligibility Rules <i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>
            </div>

            <div class="card" style="margin-top: 24px;">
                <div class="card-header">
                    <h2><i class="fas fa-lightbulb"></i> Quick Start Templates</h2>
                </div>
                <div class="card-body">
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
                        <div style="padding: 16px; background: #f5f5f5; border-radius: 8px;">
                            <h3 style="margin: 0 0 8px 0;">New Manager</h3>
                            <p style="font-size: 13px; color: #666; margin-bottom: 12px;">12-week program for first-time managers</p>
                            <button class="btn-link">Use Template</button>
                        </div>
                        <div style="padding: 16px; background: #f5f5f5; border-radius: 8px;">
                            <h3 style="margin: 0 0 8px 0;">Feedback Excellence</h3>
                            <p style="font-size: 13px; color: #666; margin-bottom: 12px;">8-week intensive on feedback skills</p>
                            <button class="btn-link">Use Template</button>
                        </div>
                        <div style="padding: 16px; background: #f5f5f5; border-radius: 8px;">
                            <h3 style="margin: 0 0 8px 0;">HiPo Accelerator</h3>
                            <p style="font-size: 13px; color: #666; margin-bottom: 12px;">6-month leadership pipeline</p>
                            <button class="btn-link">Use Template</button>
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

            <div class="card" style="background: linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%); color: white; margin-bottom: 24px;">
                <div class="card-body">
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
                        <div style="text-align: center;">
                            <div style="font-size: 36px; font-weight: 700; margin-bottom: 4px;">${roi.calculations.roiYear1.toFixed(1)}x</div>
                            <div style="opacity: 0.9;">Year 1 ROI</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 36px; font-weight: 700; margin-bottom: 4px;">$${(roi.calculations.totalValueYear1 / 1000000).toFixed(2)}M</div>
                            <div style="opacity: 0.9;">Total Value Year 1</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 36px; font-weight: 700; margin-bottom: 4px;">$${(roi.calculations.netSavingsYear1 / 1000000).toFixed(2)}M</div>
                            <div style="opacity: 0.9;">Net Savings Year 1</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="two-column-layout">
                <div class="left-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-chart-pie"></i> Cost Avoidance</h2>
                        </div>
                        <div class="card-body">
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eee;">
                                <span>External Coaching Avoided</span>
                                <strong style="color: #4CAF50;">${(roi.calculations.externalCoachingAvoided / 1000000).toFixed(2)}M</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eee;">
                                <span>Internal Scale-up Avoided</span>
                                <strong style="color: #4CAF50;">${(roi.calculations.internalScaleUpAvoided / 1000000).toFixed(2)}M</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 12px 0; background: #E8F5E9; margin: 12px -16px -16px; padding: 16px;">
                                <span><strong>Total Avoidance</strong></span>
                                <strong style="color: #4CAF50; font-size: 20px;">${(roi.calculations.totalAvoidance / 1000000).toFixed(2)}M</strong>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-plus-circle"></i> Additional Value</h2>
                        </div>
                        <div class="card-body">
                            <div style="padding: 12px; background: #f5f5f5; border-radius: 8px; margin-bottom: 12px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span><i class="fas fa-user-slash"></i> Attrition Savings</span>
                                    <strong>${(roi.calculations.attritionSavings / 1000000).toFixed(2)}M</strong>
                                </div>
                                <p style="font-size: 12px; color: #666; margin: 0;">20 managers retained × $120K cost</p>
                            </div>
                            <div style="padding: 12px; background: #f5f5f5; border-radius: 8px; margin-bottom: 12px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span><i class="fas fa-chart-line"></i> Productivity Gain</span>
                                    <strong>${(roi.calculations.productivityGain / 1000000).toFixed(2)}M</strong>
                                </div>
                                <p style="font-size: 12px; color: #666; margin: 0;">5% improvement × 200 managers</p>
                            </div>
                            <div style="padding: 12px; background: #f5f5f5; border-radius: 8px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span><i class="fas fa-clock"></i> Time to Productivity</span>
                                    <strong>${(roi.calculations.timeToProductivitySavings / 1000).toFixed(0)}K</strong>
                                </div>
                                <p style="font-size: 12px; color: #666; margin: 0;">30-day reduction × 50 new managers</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="right-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-cog"></i> Assumptions</h2>
                        </div>
                        <div class="card-body">
                            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                                <span style="font-size: 13px;">External Coaching Cost</span>
                                <strong>${roi.assumptions.externalCoachingCost.toLocaleString()}/emp</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                                <span style="font-size: 13px;">Platform Cost Year 1</span>
                                <strong>${roi.assumptions.platformCostYear1.toLocaleString()}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                                <span style="font-size: 13px;">Avg Manager Salary</span>
                                <strong>${roi.assumptions.avgManagerSalary.toLocaleString()}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; padding: 8px 0;">
                                <span style="font-size: 13px;">Attrition Reduction</span>
                                <strong>${roi.assumptions.managerAttritionReduction}%</strong>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-file-export"></i> Export Options</h2>
                        </div>
                        <div class="card-body">
                            <p style="margin-bottom: 16px;">Generate ROI reports for executives</p>
                            <button class="btn-primary" style="width: 100%; margin-bottom: 12px;" onclick="exportReport('executive-summary')">
                                <i class="fas fa-file-pdf"></i> Executive Summary (PDF)
                            </button>
                            <button class="btn-secondary" style="width: 100%;" onclick="exportReport('detailed-analysis')">
                                <i class="fas fa-file-excel"></i> Detailed Analysis (Excel)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderHRGRM() {
    const hr = MOCK_DATA.hr;
    const container = document.getElementById('hr-grm');

    const html = `
        <div class="hr-grm-view">
            <div class="grm-header">
                <h1><i class="fas fa-search"></i> GRM Explorer</h1>
                <p class="subtitle">Audit and explain AI decisions</p>
            </div>

            <div class="card" style="margin-bottom: 24px;">
                <div class="card-body">
                    <div style="display: flex; gap: 12px;">
                        <input type="text" style="flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 8px;" placeholder="Ask a question about AI recommendations...">
                        <button class="btn-primary"><i class="fas fa-search"></i> Search</button>
                    </div>
                    <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
                        <strong style="font-size: 13px; width: 100%; color: #666;">Example queries:</strong>
                        <button class="btn-secondary" style="font-size: 12px; padding: 6px 12px;">Why SBI content to Rahul?</button>
                        <button class="btn-secondary" style="font-size: 12px; padding: 6px 12px;">Claims managers with conflict nudges</button>
                    </div>
                </div>
            </div>

            ${hr.grmQueries.map(query => `
                <div class="card" style="margin-bottom: 24px;">
                    <div class="card-header">
                        <div>
                            <h2>${query.query}</h2>
                            <div style="color: #666; margin-top: 4px;">
                                <span><i class="fas fa-user"></i> ${query.user}</span>
                                <span style="margin-left: 16px;"><i class="fas fa-clock"></i> ${query.timestamp}</span>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        ${query.results.reasoningEventId ? `
                            <div style="background: #E3F2FD; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                                <div style="font-weight: 600; margin-bottom: 8px;">Decision:</div>
                                <div>${query.results.decision}</div>
                                <div style="margin-top: 8px; font-size: 13px; color: #666;">
                                    Event ID: <code>${query.results.reasoningEventId}</code> | 
                                    Score: ${query.results.score} | 
                                    Confidence: ${query.results.confidence}
                                </div>
                            </div>

                            <div style="margin-bottom: 16px;">
                                <h3 style="font-size: 14px; margin-bottom: 8px;"><i class="fas fa-link"></i> Evidence Chain</h3>
                                ${query.results.evidenceChain.map((evidence, index) => `
                                    <div style="display: flex; gap: 12px; margin-bottom: 8px;">
                                        <div style="width: 24px; height: 24px; background: #2196F3; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; flex-shrink: 0;">
                                            ${index + 1}
                                        </div>
                                        <div style="flex: 1;">
                                            <strong style="color: #2196F3; font-size: 13px;">${evidence.type}:</strong>
                                            <span style="font-size: 13px;">${evidence.data}</span>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>

                            <div style="background: #E8F5E9; padding: 12px; border-radius: 8px;">
                                <strong style="color: #4CAF50;">
                                    <i class="fas fa-check-circle"></i> ${query.results.policyCompliance}
                                </strong>
                            </div>
                        ` : `
                            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
                                <div style="text-align: center;">
                                    <div style="font-size: 24px; font-weight: 600; color: #2196F3;">${query.results.count}</div>
                                    <div style="font-size: 12px; color: #666;">Employees</div>
                                </div>
                                <div style="text-align: center;">
                                    <div style="font-size: 24px; font-weight: 600; color: #4CAF50;">${query.results.avgNudgeResponseRate}%</div>
                                    <div style="font-size: 12px; color: #666;">Response Rate</div>
                                </div>
                                <div style="text-align: center;">
                                    <div style="font-size: 24px; font-weight: 600; color: #FF9800;">${query.results.completionRate}%</div>
                                    <div style="font-size: 12px; color: #666;">Completion</div>
                                </div>
                            </div>
                        `}
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    container.innerHTML = html;
}
