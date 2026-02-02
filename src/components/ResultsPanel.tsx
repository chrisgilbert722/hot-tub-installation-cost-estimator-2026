import React from 'react';
import type { HotTubInstallationResult } from '../logic/hotTubInstallationCalculations';

interface ResultsPanelProps {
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

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Total Hot Tub Installation Cost
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    {result.sizeNote} • {result.electricalNote}
                </p>
            </div>
        </div>
    );
};
