// Compliance Dashboard Functions for BAGIC AI Coach Platform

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
                        `${overview.totalReasoningEvents.toLocaleString()} reasoning events audited, 0 violations detected.` :
                        `${overview.violations} violation(s) detected.`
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
                        <div class="stat-change">${overview.auditTrailComplete.toLocaleString()} trails</div>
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
                                <div class="boundary-category" style="margin-bottom: 20px;">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                        <h3 style="margin: 0;">${category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                                        <span class="badge badge-${data.violations === 0 ? 'success' : 'danger'}">
                                            ${data.violations === 0 ? 'PASS' : 'VIOLATED'}
                                        </span>
                                    </div>
                                    <div style="display: flex; gap: 20px; margin-bottom: 8px;">
                                        <div>
                                            <span style="color: #666;">Checks:</span>
                                            <strong>${data.checks.toLocaleString()}</strong>
                                        </div>
                                        <div>
                                            <span style="color: #666;">Violations:</span>
                                            <strong style="color: ${data.violations > 0 ? '#F44336' : '#4CAF50'}">${data.violations}</strong>
                                        </div>
                                        <div>
                                            <span style="color: #666;">Escalations:</span>
                                            <strong>${data.escalations}</strong>
                                        </div>
                                    </div>
                                    <div class="progress-bar-container">
                                        <div class="progress-bar" style="width: ${((data.checks - data.violations) / data.checks * 100)}%; background: #4CAF50;"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="right-column">
                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-tasks"></i> Quick Actions</h2>
                        </div>
                        <div class="card-body">
                            <button class="btn-primary" style="width: 100%; margin-bottom: 12px;" onclick="showComplianceTab('grm')">
                                <i class="fas fa-search"></i> Explore GRM
                            </button>
                            <button class="btn-secondary" style="width: 100%; margin-bottom: 12px;" onclick="showComplianceTab('audit')">
                                <i class="fas fa-file-export"></i> Generate Audit Report
                            </button>
                            <button class="btn-secondary" style="width: 100%; margin-bottom: 12px;" onclick="showComplianceTab('policy')">
                                <i class="fas fa-cog"></i> Manage Policies
                            </button>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2><i class="fas fa-info-circle"></i> System Status</h2>
                        </div>
                        <div class="card-body">
                            <div style="display: flex; flex-direction: column; gap: 12px;">
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <span><i class="fas fa-circle" style="color: #4CAF50; font-size: 8px;"></i> Guardrail Agent</span>
                                    <strong style="color: #4CAF50;">Active</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <span><i class="fas fa-circle" style="color: #4CAF50; font-size: 8px;"></i> GRM Logger</span>
                                    <strong style="color: #4CAF50;">Active</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <span><i class="fas fa-circle" style="color: #4CAF50; font-size: 8px;"></i> Policy Engine</span>
                                    <strong style="color: #4CAF50;">Active</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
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

            ${grm.recentQueries.map(query => `
                <div class="card" style="margin-bottom: 24px;">
                    <div class="card-header">
                        <div>
                            <h2>Event: ${query.id}</h2>
                            <div style="color: #666; margin-top: 4px;">
                                <span><i class="fas fa-user"></i> ${query.employee}</span>
                                <span style="margin-left: 16px;"><i class="fas fa-clock"></i> ${query.timestamp}</span>
                            </div>
                        </div>
                        <span class="badge badge-${query.confidence >= 80 ? 'success' : 'warning'}">
                            ${query.confidence}%
                        </span>
                    </div>
                    <div class="card-body">
                        <div style="background: #f5f5f5; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                            <h3 style="margin: 0 0 8px 0;"><i class="fas fa-gavel"></i> Decision</h3>
                            <p style="margin: 0; font-size: 15px;"><strong>${query.decision}</strong></p>
                        </div>

                        <h3 style="margin: 20px 0 12px 0;"><i class="fas fa-link"></i> Evidence Chain</h3>
                        <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px;">
                            ${query.evidenceGraph.nodes.map((node, index) => `
                                <div style="display: flex; align-items: center; padding: 12px; background: #f5f5f5; border-radius: 8px;">
                                    <div style="width: 32px; height: 32px; background: #2196F3; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px; flex-shrink: 0;">
                                        ${index + 1}
                                    </div>
                                    <div>
                                        <div style="font-weight: 600; color: #2196F3;">${node.type}</div>
                                        <div>${node.label}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <h3 style="margin: 20px 0 12px 0;"><i class="fas fa-list-check"></i> Rules Applied</h3>
                        <ul style="list-style: none; padding: 0; margin-bottom: 20px;">
                            ${query.rulesApplied.map(rule => `
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
                                    <i class="fas fa-check-circle" style="color: #4CAF50;"></i> ${rule}
                                </li>
                            `).join('')}
                        </ul>

                        <h3 style="margin: 20px 0 12px 0;"><i class="fas fa-shield-check"></i> Policy Checks</h3>
                        ${query.policyChecks.map(check => `
                            <div style="padding: 12px; background: ${check.status === 'PASS' ? '#E8F5E9' : '#FFF3E0'}; border-left: 4px solid ${check.status === 'PASS' ? '#4CAF50' : '#FF9800'}; margin-bottom: 12px; border-radius: 4px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <strong>${check.policy}</strong>
                                    <span style="color: ${check.status === 'PASS' ? '#4CAF50' : '#FF9800'};">
                                        <i class="fas fa-${check.status === 'PASS' ? 'check-circle' : 'exclamation-triangle'}"></i>
                                        ${check.status}
                                    </span>
                                </div>
                                <p style="margin: 0; font-size: 13px;">${check.note}</p>
                            </div>
                        `).join('')}

                        <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
                            <div style="display: flex; gap: 24px;">
                                <div>
                                    <span style="color: #666;">Outcome:</span>
                                    <strong>${query.outcome}</strong>
                                </div>
                                <div>
                                    <span style="color: #666;">Human Review:</span>
                                    <strong>${query.humanReview}</strong>
                                </div>
                            </div>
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

            <div class="compliance-status-banner status-success">
                <div class="status-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="status-content">
                    <h2>No Violations Detected</h2>
                    <p>All systems operating within compliance boundaries</p>
                </div>
            </div>

            <div class="stats-grid stats-grid-4">
                <div class="stat-card stat-success">
                    <div class="stat-icon"><i class="fas fa-shield-check"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.totalViolations}</div>
                        <div class="stat-label">Total Violations</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-heart-pulse"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.categories.clinicalBoundary}</div>
                        <div class="stat-label">Clinical</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-gavel"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.categories.legalRisk}</div>
                        <div class="stat-label">Legal</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon"><i class="fas fa-user-shield"></i></div>
                    <div class="stat-content">
                        <div class="stat-value">${monitor.categories.confidentiality}</div>
                        <div class="stat-label">Confidentiality</div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-body">
                    <div class="empty-state" style="text-align: center; padding: 48px;">
                        <i class="fas fa-check-circle" style="font-size: 64px; color: #4CAF50; margin-bottom: 16px;"></i>
                        <h3>No Recent Alerts</h3>
                        <p>All systems are operating within compliance boundaries</p>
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
            </div>

            <div class="reports-list">
                ${reports.map(report => `
                    <div class="card" style="margin-bottom: 24px;">
                        <div class="card-header">
                            <div>
                                <h2>Audit Report - ${report.period}</h2>
                                <p style="margin: 4px 0 0 0;">Generated: ${new Date(report.generated).toLocaleDateString()}</p>
                            </div>
                            <span class="badge badge-${report.status === 'PASS' ? 'success' : 'warning'}">
                                ${report.status}
                            </span>
                        </div>
                        <div class="card-body">
                            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 20px;">
                                <div>
                                    <div style="color: #666; font-size: 12px; margin-bottom: 4px;">Total Events</div>
                                    <div style="font-size: 24px; font-weight: 600;">${report.totalEvents.toLocaleString()}</div>
                                </div>
                                <div>
                                    <div style="color: #666; font-size: 12px; margin-bottom: 4px;">Violations</div>
                                    <div style="font-size: 24px; font-weight: 600; color: #4CAF50;">${report.violations}</div>
                                </div>
                                <div>
                                    <div style="color: #666; font-size: 12px; margin-bottom: 4px;">Escalations</div>
                                    <div style="font-size: 24px; font-weight: 600;">${report.escalations}</div>
                                </div>
                                <div>
                                    <div style="color: #666; font-size: 12px; margin-bottom: 4px;">Compliance</div>
                                    <div style="font-size: 24px; font-weight: 600; color: #4CAF50;">${report.policyCompliance}%</div>
                                </div>
                            </div>

                            <div style="display: flex; gap: 12px;">
                                <button class="btn-primary" onclick="exportReport('${report.id}')">
                                    <i class="fas fa-download"></i> Download PDF
                                </button>
                                <button class="btn-secondary" onclick="exportReport('${report.id}-excel')">
                                    <i class="fas fa-file-excel"></i> Excel
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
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
                <h1><i class="fas fa-file-contract"></i> Policy Management</h1>
                <p class="subtitle">Manage guardrails and compliance rules</p>
            </div>

            ${policies.map(policy => `
                <div class="card" style="margin-bottom: 24px;">
                    <div class="card-header">
                        <div>
                            <h2>${policy.name}</h2>
                            <div style="margin-top: 4px;">
                                <span style="background: #E3F2FD; color: #1976D2; padding: 4px 8px; border-radius: 4px; font-size: 12px; margin-right: 8px;">${policy.category}</span>
                                <span style="color: #666; font-size: 13px;">v${policy.version}</span>
                            </div>
                        </div>
                        <span class="badge badge-success">${policy.status}</span>
                    </div>
                    <div class="card-body">
                        <p style="margin-bottom: 16px;">${policy.description}</p>

                        ${policy.triggers ? `
                            <div style="margin-bottom: 16px;">
                                <h3 style="font-size: 14px; margin-bottom: 8px;"><i class="fas fa-exclamation-triangle"></i> Triggers</h3>
                                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                    ${policy.triggers.map(trigger => `
                                        <span style="background: #FFF3E0; color: #E65100; padding: 4px 12px; border-radius: 16px; font-size: 12px;">${trigger}</span>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        ${policy.principles ? `
                            <div style="margin-bottom: 16px;">
                                <h3 style="font-size: 14px; margin-bottom: 8px;"><i class="fas fa-heart"></i> Principles</h3>
                                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                    ${policy.principles.map(principle => `
                                        <span style="background: #E8F5E9; color: #2E7D32; padding: 4px 12px; border-radius: 16px; font-size: 12px;">${principle}</span>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        <div style="background: #f5f5f5; padding: 12px; border-radius: 8px; margin-bottom: 16px;">
                            <strong style="font-size: 13px;">Action:</strong> ${policy.action}
                        </div>

                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
                            <div>
                                <div style="color: #666; font-size: 12px;">Tests Passed</div>
                                <div style="font-size: 20px; font-weight: 600; color: #4CAF50;">${policy.testsPassed}</div>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 12px;">Violations</div>
                                <div style="font-size: 20px; font-weight: 600; color: #4CAF50;">${policy.violations}</div>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 12px;">Last Updated</div>
                                <div style="font-size: 14px; font-weight: 600;">${new Date(policy.lastUpdated).toLocaleDateString()}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    container.innerHTML = html;
}
