import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassButton } from '../components/glass/GlassButton';
import { contentRepo } from '../repositories/contentRepository';
import { Check, ArrowLeft, ArrowUpRight } from 'lucide-react';

interface ProductCompareViewProps {
  onNavigate: (href: string) => void;
}

export const ProductCompareView: React.FC<ProductCompareViewProps> = ({ onNavigate }) => {
  const hardwareList = contentRepo.getHardwareProducts();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    hardwareList[0]?.slug || '',
    hardwareList[1]?.slug || ''
  ]);

  const selectedProducts = hardwareList.filter(h => selectedSlugs.includes(h.slug));

  const toggleSelectProduct = (slug: string) => {
    if (selectedSlugs.includes(slug)) {
      if (selectedSlugs.length > 1) {
        setSelectedSlugs(selectedSlugs.filter(s => s !== slug));
      }
    } else {
      if (selectedSlugs.length < 4) {
        setSelectedSlugs([...selectedSlugs, slug]);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-12">
      <Breadcrumbs 
        items={[
          { label: 'Products', href: '/products' },
          { label: 'Specification Matrix' }
        ]} 
        onNavigate={onNavigate} 
      />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <SectionHeading
          number="02"
          category="Hardware Comparison"
          title="Specification Matrix"
          description="Evaluate silicon microcontrollers, galvanic isolation, bus telemetry, and power domains side-by-side."
        />

        <GlassButton
          variant="glass"
          size="sm"
          onClick={() => onNavigate('/products')}
          icon={<ArrowLeft className="w-4 h-4" />}
          iconPosition="left"
        >
          Back to Catalog
        </GlassButton>
      </div>

      {/* Product Checkbox Selector Bar */}
      <div className="p-4 sm:p-5 rounded-[24px] bg-[#f8f8f7] dark:bg-[#121212] border border-black/[0.04] dark:border-white/[0.05] flex flex-wrap items-center gap-2.5">
        <span className="text-xs font-mono text-neutral-400 uppercase mr-1">Select Devices (2-4):</span>
        {hardwareList.map(hw => {
          const isSelected = selectedSlugs.includes(hw.slug);
          return (
            <button
              key={hw.slug}
              onClick={() => toggleSelectProduct(hw.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06] hover:border-black/20'
              }`}
            >
              {isSelected && <Check className="w-3 h-3" />}
              <span>{hw.name}</span>
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Comparison Matrix Table */}
      <div className="overflow-x-auto rounded-[28px] border border-black/[0.05] dark:border-white/[0.06] bg-white dark:bg-[#121212] shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-black/[0.05] dark:border-white/[0.06]">
              <th className="p-6 text-xs font-mono text-neutral-400 uppercase tracking-widest w-1/4">
                SPECIFICATION
              </th>
              {selectedProducts.map(p => (
                <th key={p.id} className="p-6 w-1/3 align-top">
                  <div className="space-y-3">
                    <div className="aspect-[16/10] overflow-hidden rounded-[16px] bg-neutral-100 dark:bg-neutral-800">
                      <img
                        src={p.heroImage}
                        alt={p.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="font-normal text-lg text-black dark:text-white tracking-tight">{p.name}</div>
                    <div className="text-xs font-mono text-neutral-500">{p.priceEstimate} • {p.status}</div>
                    <GlassButton
                      variant="primary"
                      size="sm"
                      onClick={() => onNavigate(`/hardware/${p.slug}`)}
                      icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                    >
                      View Specs
                    </GlassButton>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.05] text-xs font-tech">
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Microcontroller Core</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.mcu}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Connectivity & Buses</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.connectivity.join(', ')}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Power Requirements</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.power}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Operating Temperature</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.operatingTemp}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Physical Dimensions</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.dimensions}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Firmware Microkernel</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.firmware}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">GPIO & Relays</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.gpio}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-5 font-mono text-neutral-400 uppercase">Certifications</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-5 text-black dark:text-neutral-200">
                  {p.specs.certifications.join(', ')}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
