import React, { useState } from 'react';
import { X, Ruler, CheckCircle2, ZoomIn } from 'lucide-react';
import { Product } from '../../types/product';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose, product }) => {
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  if (!isOpen) return null;

  const hasImage = Boolean(product?.sizeGuideImageUrl);
  const hasText = Boolean(product?.sizeGuideText && product.sizeGuideText.trim());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink-primary/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl z-10 overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-ivory-300 flex items-center justify-between bg-ivory-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-800 shadow-xs">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-ink-primary">
                Size Guide & Measurements
              </h3>
              <p className="text-[11px] text-ink-muted">
                {product?.title ? product.title : 'Garment Measurements'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close size guide"
            className="p-2 rounded-full hover:bg-ivory-200 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* 1. If custom size guide chart image is provided */}
          {hasImage && (
            <div className="relative group rounded-xl overflow-hidden border border-ivory-300 bg-ivory-50/70 flex items-center justify-center p-2.5 sm:p-4">
              <img
                src={product!.sizeGuideImageUrl!}
                alt={`${product?.title || 'Garment'} size guide`}
                className={`max-h-[58vh] w-auto max-w-full rounded-lg object-contain transition-all duration-300 ${
                  isImageZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsImageZoomed(!isImageZoomed)}
              />
              <button
                type="button"
                onClick={() => setIsImageZoomed(!isImageZoomed)}
                className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm border border-ivory-300 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-ink-primary shadow-sm flex items-center gap-1 hover:bg-white"
              >
                <ZoomIn className="w-3.5 h-3.5 text-brand-700" />
                <span>{isImageZoomed ? 'Zoom Out' : 'Tap to Zoom'}</span>
              </button>
            </div>
          )}

          {/* 2. If size guide text is provided (standalone or along with image) */}
          {hasText && (
            <div className="p-4 bg-brand-50/80 border border-brand-200 rounded-xl text-xs text-brand-950 leading-relaxed shadow-xs">
              <div className="font-bold mb-1.5 flex items-center gap-2 text-brand-900 text-sm">
                <CheckCircle2 className="w-4 h-4 text-brand-700 shrink-0" />
                <span>Fitting & Sizing Notes</span>
              </div>
              <div className="whitespace-pre-line text-xs sm:text-sm text-ink-primary/90 pl-6">
                {product!.sizeGuideText}
              </div>
            </div>
          )}

          {/* 3. Standard measurements table shown if no custom image is available */}
          {!hasImage && (
            <>
              <div className="overflow-x-auto border border-ivory-300 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-ivory-100/80 text-ink-primary border-b border-ivory-300">
                      <th className="py-2.5 px-3 font-bold">Size</th>
                      <th className="py-2.5 px-3 font-bold">Bust (in)</th>
                      <th className="py-2.5 px-3 font-bold">Waist (in)</th>
                      <th className="py-2.5 px-3 font-bold">Hip (in)</th>
                      <th className="py-2.5 px-3 font-bold">Kurti / Frock Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory-200 text-ink-secondary">
                    <tr className="hover:bg-ivory-50">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">S (36)</td>
                      <td className="py-2.5 px-3">36"</td>
                      <td className="py-2.5 px-3">32"</td>
                      <td className="py-2.5 px-3">38"</td>
                      <td className="py-2.5 px-3">46" - 48"</td>
                    </tr>
                    <tr className="hover:bg-ivory-50 bg-ivory-50/40">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">M (38)</td>
                      <td className="py-2.5 px-3">38"</td>
                      <td className="py-2.5 px-3">34"</td>
                      <td className="py-2.5 px-3">40"</td>
                      <td className="py-2.5 px-3">46" - 48"</td>
                    </tr>
                    <tr className="hover:bg-ivory-50">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">L (40)</td>
                      <td className="py-2.5 px-3">40"</td>
                      <td className="py-2.5 px-3">36"</td>
                      <td className="py-2.5 px-3">42"</td>
                      <td className="py-2.5 px-3">48" - 50"</td>
                    </tr>
                    <tr className="hover:bg-ivory-50 bg-ivory-50/40">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">XL (42)</td>
                      <td className="py-2.5 px-3">42"</td>
                      <td className="py-2.5 px-3">38"</td>
                      <td className="py-2.5 px-3">44"</td>
                      <td className="py-2.5 px-3">48" - 50"</td>
                    </tr>
                    <tr className="hover:bg-ivory-50">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">XXL (44)</td>
                      <td className="py-2.5 px-3">44"</td>
                      <td className="py-2.5 px-3">40"</td>
                      <td className="py-2.5 px-3">46"</td>
                      <td className="py-2.5 px-3">50" - 52"</td>
                    </tr>
                    <tr className="hover:bg-ivory-50 bg-ivory-50/40">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">Free Size</td>
                      <td className="py-2.5 px-3" colSpan={4}>
                        Standard unstitched / draped sizing (e.g. Sarees: 5.5m + 0.8m blouse piece)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Measuring Guidance */}
              <div className="space-y-2 text-xs text-ink-secondary pt-1">
                <h4 className="font-bold text-ink-primary">How to measure:</h4>
                <ul className="list-disc pl-5 space-y-1 text-[11px] leading-relaxed">
                  <li><strong>Bust:</strong> Measure around the fullest part of your chest, keeping the tape comfortably level.</li>
                  <li><strong>Waist:</strong> Measure around the narrowest part of your natural waistline.</li>
                  <li><strong>Length:</strong> Measured from the highest point of shoulder seam down to bottom hem.</li>
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-ivory-300 bg-ivory-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-brand-700 text-white rounded-xl text-xs font-semibold hover:bg-brand-800 transition-colors cursor-pointer shadow-xs"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
