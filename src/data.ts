import { GearItem } from './types';

export const INITIAL_GEAR_ITEMS: GearItem[] = [
  {
    id: 'gear-1',
    title: 'Meta Quest 3 VR Headset',
    description: 'Experience mixed reality with the advanced 128GB Meta Quest 3. Perfect for immersive gaming, interactive simulations, and virtual meetings. Comes with dual Touch Plus controllers and charging dock.',
    specs: [
      'Dual-panel LCD displays (2064 x 2208 per eye)',
      'Snapdragon XR2 Gen 2 processor',
      '120Hz maximum refresh rate supported',
      'Dual color cameras for high-fidelity MR passthrough',
      'Spatial 3D audio built directly into straps',
      '128GB onboard secure storage'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=600',
    category: 'Gaming',
    dailyPrice: 24,
    isAvailable: true,
    ownerName: 'Vance_Netrunner',
    ownerRating: 4.9,
    ownerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-2',
    title: 'Sony Alpha 7 IV Mirrorless Camera',
    description: 'Flagship photo and video creator camera featuring a 33MP sensor, advanced real-time autofocus, and cinematic color rendering. Rental includes a premium 24-70mm f/2.8 GM zoom lens, battery charger, and 128GB high-speed SD card.',
    specs: [
      '33MP Full-Frame Exmor R CMOS Sensor',
      'Up to 10 fps continuous shooting with AF/AE',
      '4K 60p video recording in 10-bit 4:2:2',
      '759-point real-time phase-detection autofocus',
      '5-axis in-body image stabilization (IBIS)',
      'High-speed CFexpress Type A & SD card slots'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=600',
    category: 'Photography',
    dailyPrice: 48,
    isAvailable: true,
    ownerName: 'ApexLens_Kyoto',
    ownerRating: 4.8,
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-3',
    title: 'MacBook Pro 16" (M3 Max, 64GB)',
    description: 'Ultimate portable workstation built for heavy compilation, AI model fine-tuning, and heavy 3D rendering. Fitted with 64GB unified memory, 2TB extreme NVMe SSD, and the stunning Liquid Retina XDR screen.',
    specs: [
      'Apple M3 Max Chip (16-core CPU, 40-core GPU)',
      '64GB fast unified memory',
      '2TB blazing-fast PCIe SSD storage',
      '16.2" Liquid Retina XDR display (3024 x 1964)',
      'Stunning 120Hz ProMotion adaptive refresh',
      'Over 18 hours of real-world battery performance'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600',
    category: 'Computers',
    dailyPrice: 65,
    isAvailable: true,
    ownerName: 'ByteSlingerX',
    ownerRating: 5.0,
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-4',
    title: 'Shure SM7B Cardioid Studio Mic',
    description: 'The standard podcasting and vocal studio microphone. Incredible at shielding ambient fans and room noise to deliver pristine warm broadcast tones. Rental package comes with Cloudlifter CL-1 preamp, heavy-duty desk boom arm, and high-quality XLR cabling.',
    specs: [
      'Flat, wide-range frequency response vocal mic',
      'State-of-the-art electromagnetic hum shielding',
      'Built-in highly effective wind pop filter',
      'Classic cardioid polar pick up pattern',
      'Bundled with original Cloudlifter CL-1 (+25dB gain)',
      'Premium metal alloy design with pivot desk mount'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600',
    category: 'Audio',
    dailyPrice: 18,
    isAvailable: true,
    ownerName: 'AudioFiend_99',
    ownerRating: 4.7,
    ownerAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-5',
    title: 'ASUS ROG Ally Handheld Gaming PC',
    description: 'Play your PC steam library on-the-go with the powerful Windows 11 handheld console. Comes preloaded with standard diagnostic utilities and customized performance presets. Charger and protective hard travel shell case included.',
    specs: [
      'AMD Ryzen Z1 Extreme processor (8 cores / 16 threads)',
      '7" IPS touchscreen display with 120Hz refresh speed',
      '1080p FHD resolution with adaptive AMD FreeSync Premium',
      '16GB LPDDS5 high speed system RAM',
      '512GB PCIe 4.0 NVMe SSD expanded with microSD slot',
      'Custom ergonomic layout with quiet dual-cooling fans'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&q=80&w=600',
    category: 'Gaming',
    dailyPrice: 19,
    isAvailable: true,
    ownerName: 'Vance_Netrunner',
    ownerRating: 4.9,
    ownerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-6',
    title: 'DJI Mavic 3 Pro Cine Drone',
    description: 'Industrial-grade cinematic photography drone. Armed with three optical cameras enabling incredible creative focal lengths. Rental package includes the premium DJI RC Remote Controller with build-in crisp display, 3 battery cells, multi-charging bay, and ND filters.',
    specs: [
      'Triple-camera optical system with signature Hasselblad',
      '4/3 CMOS main sensor, fine 3x and 7x zoom secondary cameras',
      'Up to 43 minutes of reliable wind-resistant flight time',
      'Omnidirectional active obstacle sensing protection',
      'High speed DJI RC controller with 5.5" screen bundle',
      'Incredible 15km HD video signal transmission'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=600',
    category: 'Photography',
    dailyPrice: 55,
    isAvailable: false,
    ownerName: 'ApexLens_Kyoto',
    ownerRating: 4.8,
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-7',
    title: 'Pioneer DDJ-FLX4 DJ Controller',
    description: 'The standard entry and gig control pad for emerging and touring club DJs. Featuring custom cueing channels, loops, beat-sinking buttons, and simple USB-C connectivity. Comes bundled with rugged deck-saver shield and professional studio monitor cables.',
    specs: [
      'Standard 2-channel mechanical layout with jog wheels',
      'Full compatibility with Rekordbox and Serato Lite',
      'Intuitive Smart Fader & Smart Color FX controls',
      'USB-C powered with built-in master sound card',
      'Direct mic entry jack with audio mix-through card',
      'Lightweight and highly portable performance chassis'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=600',
    category: 'Audio',
    dailyPrice: 22,
    isAvailable: true,
    ownerName: 'AudioFiend_99',
    ownerRating: 4.7,
    ownerAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&h=150&w=150'
  },
  {
    id: 'gear-8',
    title: 'Sennheiser HD 800 S Reference Headphones',
    description: 'Iconic open-back reference studio audiophile headphones. They offer absolute frequency response accuracy, expansive concert-hall acoustics, and lightweight velvet ear-cups. Comes set up with customized balanced XLR and 6.3mm headphone cords.',
    specs: [
      'Unmatched open-back circumaural visual design',
      'Class-leading 56mm Ring Radiator transducer dome',
      'Unique sound absorber core preserves acoustic spacing',
      'Aerospace grade luxury acoustic high-absorption chassis',
      'Extremely wide 4 - 51,000 Hz responsive range',
      'Individually measured signature sheet inside custom box'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=600',
    category: 'Audio',
    dailyPrice: 40,
    isAvailable: true,
    ownerName: 'ByteSlingerX',
    ownerRating: 5.0,
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&h=150&w=150'
  }
];
