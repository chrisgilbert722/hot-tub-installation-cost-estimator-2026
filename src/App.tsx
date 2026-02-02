import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { AdContainer } from './components/AdContainer';
import { calculateHotTubInstallationCost, type HotTubInstallationInput } from './logic/hotTubInstallationCalculations';

const App: React.FC = () => {
    const [input, setInput] = useState<HotTubInstallationInput>({
        tubType: 'standard-acrylic',
        tubSize: '4-5',
        location: 'patio',
        electricalWork: '220v',
        basePrep: 'existing',
        accessDifficulty: 'easy',
        extras: {
            cover: true,
            steps: false,
            delivery: false
        }
    });

    const handleChange = (field: string, value: string | boolean) => {
        if (field.startsWith('extras.')) {
            const extra = field.split('.')[1] as keyof HotTubInstallationInput['extras'];
            setInput(prev => ({
                ...prev,
                extras: {
                    ...prev.extras,
                    [extra]: value
                }
            }));
        } else {
            setInput(prev => ({ ...prev, [field]: value }));
        }
    };

    const result = useMemo(() => calculateHotTubInstallationCost(input), [input]);

    return (
        <div className="container">
            <Header />
            <main>
                <InputCard values={input} onChange={handleChange} />
                <ResultsPanel result={result} />
                <AdContainer slotId="native-mid" />
                <BreakdownTable result={result} />
                <SEOText />
            </main>
            <Footer />
            <AdContainer slotId="sticky-footer" sticky />
        </div>
    );
};

export default App;
