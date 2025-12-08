'use client';

import { useCallback, useState } from 'react';
import { ModelParams } from '../generator/page';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface STLGeneratorProps {
  params: ModelParams;
  onGenerated: (data: ArrayBuffer) => void;
  onError: (error: string) => void;
  isGenerating: boolean;
  setIsGenerating: (value: boolean) => void;
}

// Generate OpenSCAD code for shoe blocker
function generateScadCode(params: ModelParams): string {
  // Pre-calculate the label numbers
  const sizeMin = params.targetSize - 1;
  const sizeMax = params.targetSize + 1;
  
  return `
// =========================================
// --- AUTOMATIC SCALING INPUT ---
// =========================================

target_size = ${params.targetSize}; 

// =========================================
// --- SCALING LOGIC ---
// =========================================

ref_size   = 28;
ref_length = 168;
ref_toe    = 64;
ref_heel   = 60;
ref_waist  = 58;

step_length = 6.3333;
step_toe    = 2.4000;
step_heel   = 2.2667;
step_waist  = 2.2000;

size_diff    = target_size - ref_size;
total_length = ref_length + (size_diff * step_length);
toe_width    = ref_toe    + (size_diff * step_toe);
heel_width   = ref_heel   + (size_diff * step_heel);
waist_width  = ref_waist  + (size_diff * step_waist);

thickness    = ${params.thickness};

// =========================================
// --- DESIGN SETTINGS ---
// =========================================

waist_pos    = ${params.waistPos};   
waist_curve  = ${params.waistCurve};   

show_text     = ${params.showText ? 'true' : 'false'};
label_height  = 0.8;
label_scale   = 0.55;

heart_size    = 3.5;  

border_width = ${params.borderWidth};     
$fn = 48;             

circle_rad     = ${params.circleRad};
circle_spacing = ${params.circleSpacing};

// =========================================
// --- GEOMETRY CALCULATIONS ---
// =========================================

r_toe = toe_width / 2;
r_heel = heel_width / 2;
center_dist = total_length - r_toe - r_heel;

y_toe_center  = center_dist / 2;
y_heel_center = -center_dist / 2;

y_toe_tip = y_toe_center + r_toe; 
y_waist   = y_toe_tip - (total_length * waist_pos);
x_cutout  = (waist_width / 2) + waist_curve;

y_text_pos  = y_toe_tip - border_width/2 - 1.5;
y_heel_tip  = y_heel_center - r_heel;
y_heart_pos = y_heel_tip + border_width/2 + 1.5;

// =========================================
// --- SIMPLIFIED GEOMETRIC DIGITS ---
// =========================================

// Each digit on a 4x6 grid for faster rendering
module digit_0(s=1) {
    scale([s,s,1]) 
        difference() {
            square([4,6]);
            translate([1,1]) square([2,4]);
        }
}

module digit_1(s=1) {
    scale([s,s,1]) 
        union() {
            translate([1.5,0]) square([1.5,6]);
            polygon([[1.5,4.5],[0,3.5],[1.5,3.5]]);
        }
}

module digit_2(s=1) {
    scale([s,s,1]) 
        union() {
            translate([0,5]) square([4,1]);
            translate([3,3]) square([1,2]);
            translate([0,2]) square([4,1]);
            translate([0,0]) square([1,2]);
            translate([0,0]) square([4,1]);
        }
}

module digit_3(s=1) {
    scale([s,s,1]) 
        union() {
            translate([0,5]) square([4,1]);
            translate([3,0]) square([1,6]);
            translate([0,2.5]) square([4,1]);
            translate([0,0]) square([4,1]);
        }
}

module digit_4(s=1) {
    scale([s,s,1]) 
        union() {
            translate([3,0]) square([1,6]);
            translate([0,3]) square([1,3]);
            translate([0,2.5]) square([4,1]);
        }
}

module digit_5(s=1) {
    scale([s,s,1]) 
        union() {
            translate([0,5]) square([4,1]);
            translate([0,3]) square([1,2]);
            translate([0,2.5]) square([4,1]);
            translate([3,0]) square([1,2.5]);
            translate([0,0]) square([4,1]);
        }
}

module digit_6(s=1) {
    scale([s,s,1]) 
        union() {
            translate([0,5]) square([4,1]);
            translate([0,0]) square([1,6]);
            translate([0,2.5]) square([4,1]);
            translate([3,0]) square([1,2.5]);
            translate([0,0]) square([4,1]);
        }
}

module digit_7(s=1) {
    scale([s,s,1]) 
        union() {
            translate([0,5]) square([4,1]);
            translate([3,0]) square([1,6]);
        }
}

module digit_8(s=1) {
    scale([s,s,1]) 
        difference() {
            square([4,6]);
            translate([1,3.5]) square([2,1.5]);
            translate([1,1]) square([2,1.5]);
        }
}

module digit_9(s=1) {
    scale([s,s,1]) 
        union() {
            translate([0,5]) square([4,1]);
            translate([0,3]) square([1,3]);
            translate([0,2.5]) square([4,1]);
            translate([3,0]) square([1,6]);
            translate([0,0]) square([4,1]);
        }
}

module dash(s=1) {
    scale([s,s,1]) 
        translate([0.5,2.5]) square([2,1]);
}

// Render a single digit by number
module render_digit(d, s=1) {
    if (d == 0) digit_0(s);
    else if (d == 1) digit_1(s);
    else if (d == 2) digit_2(s);
    else if (d == 3) digit_3(s);
    else if (d == 4) digit_4(s);
    else if (d == 5) digit_5(s);
    else if (d == 6) digit_6(s);
    else if (d == 7) digit_7(s);
    else if (d == 8) digit_8(s);
    else if (d == 9) digit_9(s);
}

// Render a two-digit number
module two_digit_number(n, s=1) {
    tens = floor(n / 10);
    ones = n % 10;
    spacing = 5 * s;
    
    translate([0, 0]) render_digit(tens, s);
    translate([spacing, 0]) render_digit(ones, s);
}

// Size label: "XX-XX" format  
module size_label_2d(size_min, size_max, s=1) {
    spacing = 5 * s;
    dash_offset = spacing * 2;
    second_num_offset = dash_offset + 3*s;
    total_width = second_num_offset + spacing * 2;
    
    translate([-total_width/2, -3*s]) {
        two_digit_number(size_min, s);
        translate([dash_offset, 0]) dash(s);
        translate([second_num_offset, 0]) two_digit_number(size_max, s);
    }
}

// Geometric heart shape
module heart_2d(size) {
    scale([size/10, size/10, 1]) {
        union() {
            translate([-2.5, 0]) circle(r=3, $fn=24);
            translate([2.5, 0]) circle(r=3, $fn=24);
            polygon(points=[[-5.5, -0.5], [5.5, -0.5], [0, -8]]);
        }
    }
}

// =========================================
// --- MAIN MODULES ---
// =========================================

module blocker_outline_2d() {
    offset(r = 2) offset(r = -2) {
        difference() {
            hull() {
                translate([0, y_toe_center]) circle(r = r_toe);
                translate([0, y_heel_center]) circle(r = r_heel);
            }
            translate([x_cutout, y_waist]) circle(r = waist_curve);
            translate([-x_cutout, y_waist]) circle(r = waist_curve);
        }
    }
}

module pattern_circles() {
    step_x = (circle_rad * 2) + circle_spacing;
    step_y = step_x * 0.866; 
    grid_w = toe_width * 1.5;
    grid_l = total_length * 1.5;

    translate([-grid_w/2, -grid_l/2])
    for (x = [0 : grid_w / step_x]) {
        for (y = [0 : grid_l / step_y]) {
            x_offset = (y % 2 == 0) ? 0 : step_x / 2;
            translate([x * step_x + x_offset, y * step_y])
                circle(r = circle_rad);
        }
    }
}

// =========================================
// --- MAIN RENDER ---
// =========================================

union() {
    // 1. Main Body
    linear_extrude(thickness) {
        difference() {
            blocker_outline_2d();
            intersection() {
                offset(r = -border_width) blocker_outline_2d();
                pattern_circles(); 
            }
        }
    }

    // 2. Size Label (using geometric digits)
    if (show_text) {
        translate([0, y_text_pos, thickness]) 
            linear_extrude(label_height)
                size_label_2d(${sizeMin}, ${sizeMax}, label_scale);
    }

    // 3. Heart Shape (Heel)
    if (show_text) {
        translate([0, y_heart_pos, thickness]) 
            linear_extrude(label_height)
                heart_2d(heart_size);
    }
}
`;
}

export default function STLGenerator({
  params,
  onGenerated,
  onError,
  isGenerating,
  setIsGenerating,
}: STLGeneratorProps) {
  const { t } = useLanguage();
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const generateSTL = useCallback(async () => {
    setIsGenerating(true);
    
    // Revoke old URL before generating new one
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    try {
      const { createOpenSCAD } = await import('openscad-wasm-prebuilt');

      // Create a fresh instance each time to avoid state corruption
      const openscad = await createOpenSCAD({
        print: (text: string) => console.log('[OpenSCAD]', text),
        printErr: (text: string) => console.error('[OpenSCAD Error]', text),
      });

      const scadCode = generateScadCode(params);

      // Use renderToStl for cleaner API
      const stlString = await openscad.renderToStl(scadCode);

      // Convert string to ArrayBuffer
      const encoder = new TextEncoder();
      const buffer = encoder.encode(stlString).buffer;

      // Create download URL
      const blob = new Blob([stlString], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      
      setDownloadUrl(url);
      onGenerated(buffer);

    } catch (err) {
      console.error('STL generation failed:', err);
      const errorMessage = err instanceof Error 
        ? err.message 
        : typeof err === 'number' 
          ? `OpenSCAD WASM error (code: ${err}). Try refreshing the page.`
          : 'Unknown error during STL generation';
      onError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  }, [params, onGenerated, onError, setIsGenerating, downloadUrl]);

  // Generate filename based on size
  const filename = `blocker-${params.targetSize - 1}-${params.targetSize + 1}.stl`;

  return (
    <div className="bg-white rounded-2xl p-6 border border-cream-200 shadow-sm">
      <h2 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        {t('export.title')}
      </h2>
      
      <div className="space-y-3">
        <button
          onClick={generateSTL}
          disabled={isGenerating}
          className="w-full px-6 py-3 bg-terracotta-500 hover:bg-terracotta-600 disabled:bg-slate-300 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-terracotta-500/20 hover:shadow-terracotta-600/30 disabled:shadow-none flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{t('export.generating')}</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>{t('export.generateSTL')}</span>
            </>
          )}
        </button>

        {downloadUrl && (
          <a
            href={downloadUrl}
            download={filename}
            className="w-full px-6 py-3 bg-sage-500 hover:bg-sage-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>{t('export.download')} {filename}</span>
          </a>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-cream-200">
        <details className="text-sm">
          <summary className="cursor-pointer text-slate-500 hover:text-slate-700 transition-colors">
            {t('export.showCode')}
          </summary>
          <pre className="mt-3 p-3 bg-cream-50 rounded-xl overflow-x-auto text-xs text-slate-600 font-mono max-h-64 overflow-y-auto border border-cream-200">
            {generateScadCode(params)}
          </pre>
        </details>
      </div>
    </div>
  );
}
