import React from 'react';
import type { HotTubInstallationResult } from '../logic/hotTubInstallationCalculations';

interface BreakdownTableProps {
    result: HotTubInstallationResult;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const rows = [
        { label: 'Hot Tub Unit', low: result.tubCostLow, high: result.tubCostHigh }
    ];

    if (result.electricalCostLow > 0 || result.electricalCostHigh > 0) {
        rows.push({ label: 'Electrical Work', low: result.electricalCostLow, high: result.electricalCostHigh });
    }

    if (result.basePrepCostLow > 0 || result.basePrepCostHigh > 0) {
        rows.push({ label: 'Base / Site Preparation', low: result.basePrepCostLow, high: result.basePrepCostHigh });
    }

    if (result.extrasCostLow > 0 || result.extrasCostHigh > 0) {
        rows.push({ label: 'Extras & Accessories', low: result.extrasCostLow, high: result.extrasCostHigh });
    }

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                Cost Breakdown
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>{row.label}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.low)}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.high)}</td>
                        </tr>
                    ))}
                    <tr style={{ fontWeight: 600 }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Total Installation Cost</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>

            {result.accessModifier > 1 && (
                <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        <strong>Access Adjustment:</strong> Labor costs increased by {Math.round((result.accessModifier - 1) * 100)}% due to site access difficulty.
                    </p>
                </div>
            )}

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-warning)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem' }}>
                <strong>Note:</strong> Costs do not include permits, ongoing maintenance, water fill, or monthly energy expenses. Prices vary by region and dealer.
            </div>
        </div>
    );
};
