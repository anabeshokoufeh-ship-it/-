/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoreServicesSection } from './components/CoreServicesSection';
import { EquipmentShowcase } from './components/EquipmentShowcase';
import { FactoryGallerySection } from './components/FactoryGallerySection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { TechnicalMatrixSection } from './components/TechnicalMatrixSection';
import { TrackRecordSection } from './components/TrackRecordSection';
import { Footer } from './components/Footer';
import { RfqModal } from './components/RfqModal';

export default function App() {
  const [selectedVoltage, setSelectedVoltage] = useState<'all' | '11kV' | '20kV' | '33kV'>('all');
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqPreset, setRfqPreset] = useState('20kV');

  const handleOpenRfq = (preset = '20kV') => {
    setRfqPreset(preset);
    setRfqOpen(true);
  };

  const handleSelectVoltage = (voltage: '11kV' | '20kV' | '33kV') => {
    setSelectedVoltage(voltage);
    const el = document.getElementById('specs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-sra-ink">
      <Navbar onOpenRfq={handleOpenRfq} />
      <main>
        <HeroSection onOpenRfq={handleOpenRfq} />
        <CoreServicesSection />
        <EquipmentShowcase
          onSelectVoltage={handleSelectVoltage}
          onOpenRfq={handleOpenRfq}
        />
        <FactoryGallerySection />
        <AdvantagesSection />
        <TechnicalMatrixSection
          selectedVoltage={selectedVoltage}
          onChangeVoltage={setSelectedVoltage}
        />
        <TrackRecordSection onOpenRfq={handleOpenRfq} />
      </main>
      <Footer onOpenRfq={handleOpenRfq} />
      <RfqModal
        isOpen={rfqOpen}
        initialPreset={rfqPreset}
        onClose={() => setRfqOpen(false)}
      />
    </div>
  );
}
