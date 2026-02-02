import React from 'react';
import type { HotTubInstallationInput } from '../logic/hotTubInstallationCalculations';

interface InputCardProps {
    values: HotTubInstallationInput;
    onChange: (field: string, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    const handleExtraChange = (extra: keyof HotTubInstallationInput['extras'], checked: boolean) => {
        onChange(`extras.${extra}`, checked);
    };

    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="tubType">Hot Tub Type</label>
                    <select
                        id="tubType"
                        value={values.tubType}
                        onChange={(e) => onChange('tubType', e.target.value)}
                    >
                        <option value="inflatable">Inflatable</option>
                        <option value="plug-and-play">Plug-and-Play (110V)</option>
                        <option value="standard-acrylic">Standard Acrylic (220V)</option>
                        <option value="luxury">Luxury / Swim Spa</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="tubSize">Size</label>
                    <select
                        id="tubSize"
                        value={values.tubSize}
                        onChange={(e) => onChange('tubSize', e.target.value)}
                    >
                        <option value="2-3">2-3 Person</option>
                        <option value="4-5">4-5 Person</option>
                        <option value="6-8">6-8 Person</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="location">Installation Location</label>
                    <select
                        id="location"
                        value={values.location}
                        onChange={(e) => onChange('location', e.target.value)}
                    >
                        <option value="patio">Patio / Slab</option>
                        <option value="deck">Deck</option>
                        <option value="backyard">Backyard (Ground-Level)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="electricalWork">Electrical Work Needed</label>
                    <select
                        id="electricalWork"
                        value={values.electricalWork}
                        onChange={(e) => onChange('electricalWork', e.target.value)}
                    >
                        <option value="none">None</option>
                        <option value="110v">New 110V Outlet</option>
                        <option value="220v">New 220V Dedicated Circuit</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="basePrep">Base Preparation</label>
                    <select
                        id="basePrep"
                        value={values.basePrep}
                        onChange={(e) => onChange('basePrep', e.target.value)}
                    >
                        <option value="existing">Existing Surface</option>
                        <option value="concrete">Concrete Pad Required</option>
                        <option value="reinforced-deck">Reinforced Deck Required</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="accessDifficulty">Access Difficulty</label>
                    <select
                        id="accessDifficulty"
                        value={values.accessDifficulty}
                        onChange={(e) => onChange('accessDifficulty', e.target.value)}
                    >
                        <option value="easy">Easy</option>
                        <option value="moderate">Moderate</option>
                        <option value="difficult">Difficult</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <label style={{ marginBottom: 'var(--space-3)', display: 'block' }}>Extras & Accessories</label>
                <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="cover"
                            checked={values.extras.cover}
                            onChange={(e) => handleExtraChange('cover', e.target.checked)}
                        />
                        <label htmlFor="cover">Cover ($150-$400)</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="steps"
                            checked={values.extras.steps}
                            onChange={(e) => handleExtraChange('steps', e.target.checked)}
                        />
                        <label htmlFor="steps">Steps ($100-$300)</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="delivery"
                            checked={values.extras.delivery}
                            onChange={(e) => handleExtraChange('delivery', e.target.checked)}
                        />
                        <label htmlFor="delivery">Crane / Special Delivery ($500-$1,500)</label>
                    </div>
                </div>
            </div>
        </div>
    );
};
