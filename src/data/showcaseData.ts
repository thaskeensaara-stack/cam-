import { ShowcaseItem, ProductCategory, Testimonial } from '../types';

// High resolution premium editorial images from Unsplash photography/cinematography
export const IMAGES = {
  heroCamera: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=85&w=1200",
  showroomInterior: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=85&w=1200",
  cinemaProduction: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=85&w=1200",
  leicaMasterpiece: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=85&w=1200",
  lensGlass: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&q=85&w=1200",
  studioLighting: "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&q=85&w=1200",
  audioGear: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=85&w=1200",
  droneCinema: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=85&w=1200",
  bagsAccessories: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=85&w=1200",
  macroLens: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=85&w=1200",
  studioBackdrop: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=85&w=1200",
  creatorsAtWork: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=85&w=1200",
  filmmakerSet: "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&q=85&w=1200"
};

export const SHOWCASE_PRODUCTS: ShowcaseItem[] = [
  {
    id: 'leica-m11-p',
    name: 'Leica M11-P Rangefinder',
    brand: 'Leica',
    categoryGroup: 'cameras',
    subCategory: 'Mirrorless Cameras',
    description: 'The world’s first camera with Content Credentials digital authenticity. Handcrafted rangefinder housing a 60MP triple-resolution sensor.',
    tagline: 'Handcrafted Precision from Wetzlar, Germany',
    specs: {
      'Sensor': '60MP BSI CMOS Full Frame',
      'Processor': 'Maestro III Engine',
      'Viewfinder': 'Optical Rangefinder (0.73x)',
      'Storage': '256GB Internal + SD Card',
      'Body Material': 'Precision Aluminum & Brass'
    },
    imageUrl: IMAGES.leicaMasterpiece,
    isFlagship: true,
    badge: 'Heritage Masterpiece',
    highlights: ['Content Authentication Chip', 'Sapphire Glass Touch Display', 'Hand-crafted Wetzlar Assembly']
  },
  {
    id: 'arri-alexa-35',
    name: 'ARRI ALEXA 35 Production Set',
    brand: 'ARRI',
    categoryGroup: 'cameras',
    subCategory: 'Cinema Cameras',
    description: 'Super 35 cinema camera with 17 stops of dynamic range, REVEAL Color Science, and unparalleled low-light performance for feature film production.',
    tagline: 'The Gold Standard of Hollywood Cinematography',
    specs: {
      'Sensor': 'Super 35 4.6K CMOS',
      'Dynamic Range': '17 Stops Dynamic Latitude',
      'Max Frame Rate': '120 fps @ 4.6K',
      'Lens Mount': 'ARRI LPL / PL Mount',
      'Recording': 'ARRIRAW & Apple ProRes'
    },
    imageUrl: IMAGES.cinemaProduction,
    isFlagship: true,
    badge: 'Cinema Benchmark',
    highlights: ['REVEAL Color Engine', 'Custom Textures Control', 'Extreme Low-Light Latitudes']
  },
  {
    id: 'sony-a1-ii',
    name: 'Sony Alpha 1 II Flagship System',
    brand: 'Sony',
    categoryGroup: 'cameras',
    subCategory: 'Mirrorless Cameras',
    description: '50.1MP stacked Exmor RS sensor delivering 30fps burst shooting with dedicated AI Real-time Recognition AF unit and 8K 30p HDR recording.',
    tagline: 'Uncompromising Speed & High-Resolution Precision',
    specs: {
      'Sensor': '50.1MP Full-Frame Stacked CMOS',
      'AF System': 'AI Unit with 759 Phase-Detect Points',
      'Burst Shooting': '30 fps with continuous AF/AE',
      'Video Capabilities': '8K 30p / 4K 120p 10-bit 4:2:2',
      'In-Body Stabilization': '8.5-Stop 5-Axis IBIS'
    },
    imageUrl: IMAGES.heroCamera,
    isFlagship: true,
    badge: 'Flagship Speed',
    highlights: ['Dedicated AI AF Processor', 'Dual CFexpress Type A Slots', 'Anti-Flicker Electronic Shutter']
  },
  {
    id: 'canon-eos-r1',
    name: 'Canon EOS R1 Flagship System',
    brand: 'Canon',
    categoryGroup: 'cameras',
    subCategory: 'Mirrorless Cameras',
    description: 'The pinnacle of sports and photojournalism photography. Accelerated Capture engine with Cross-Type Dual Pixel AF and 40fps blackout-free burst.',
    tagline: 'Ultimate Speed for Master Photojournalists',
    specs: {
      'Sensor': '24.2MP Back-Illuminated Stacked CMOS',
      'Processing Engine': 'DIGIC Accelerator + DIGIC X',
      'Autofocus': 'Dual Pixel Intelligent AF with Action Priority',
      'Video': '6K RAW 60p Internal Recording',
      'EVF': '9.44M-dot 0.90x Magnification'
    },
    imageUrl: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&q=85&w=1200",
    isFlagship: true,
    badge: 'Flagship Power',
    highlights: ['Action Priority Tracking', 'Eye Control AF Gen II', 'High-speed Ethernet Built-in']
  },
  {
    id: 'nikon-z9',
    name: 'Nikon Z9 Full-Frame System',
    brand: 'Nikon',
    categoryGroup: 'cameras',
    subCategory: 'Mirrorless Cameras',
    description: 'Shutterless design with 45.7MP stacked sensor, 8K 60p N-RAW internal recording, and 120fps high-speed frame capture.',
    tagline: 'Pure Innovation for Unstoppable Visuals',
    specs: {
      'Sensor': '45.7MP Stacked CMOS',
      'Shutter Mechanism': '100% Electronic (Zero Shutter Wear)',
      'Video Recording': '8K 60p N-RAW 12-bit Internal',
      'Autofocus': '3D Tracking with 9 Subject Types',
      'Build': 'Weather-sealed Magnesium Alloy'
    },
    imageUrl: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&q=85&w=1200",
    isFlagship: false,
    badge: 'Pro Standard',
    highlights: ['Zero Mechanical Shutter', 'N-RAW 12-Bit Internal', 'Rugged All-Weather Seals']
  },
  {
    id: 'fujifilm-gfx100-ii',
    name: 'Fujifilm GFX 100 II Large Format',
    brand: 'Fujifilm',
    categoryGroup: 'cameras',
    subCategory: 'Mirrorless Cameras',
    description: '102MP medium format sensor yielding unrivaled tonal gradation, dynamic range, and cinema anamorphic shooting capabilities.',
    tagline: '102 Megapixels of Pure Tonal Perfection',
    specs: {
      'Sensor': '102MP High-Speed Large Format CMOS',
      'Processor': 'X-Processor 5 Engine',
      'Stabilization': '8.0 Stops In-Body Image Stabilization',
      'Video': '8K 30p / 4K 60p 10-Bit Internal',
      'Color Profiles': '20 Film Simulations including REALA ACE'
    },
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=85&w=1200",
    isFlagship: true,
    badge: 'Large Format',
    highlights: ['102 Megapixel Sensor', 'Frame.io Camera to Cloud', 'Anamorphic Squeeze Support']
  },
  {
    id: 'noctilux-50m-f095',
    name: 'Leica Noctilux-M 50mm f/0.95 ASPH',
    brand: 'Leica',
    categoryGroup: 'lenses',
    subCategory: 'Prime Lenses',
    description: 'The world’s fastest aspherical standard lens. Creates creamy bokeh and razor-sharp focal precision even in absolute moonlight.',
    tagline: 'Optical Supremacy in Moonlight',
    specs: {
      'Focal Length': '50mm',
      'Aperture': 'f/0.95 - f/16',
      'Lens Construction': '8 Elements in 5 Groups',
      'Filter Thread': 'E60',
      'Crafting': 'Hand-polished Glass Elements'
    },
    imageUrl: IMAGES.lensGlass,
    isFlagship: true,
    badge: 'Master Glass',
    highlights: ['Unrivaled f/0.95 Aperture', 'Floating Element Group', 'Hand-crafted Lens Barrel']
  },
  {
    id: 'arri-signature-prime-47',
    name: 'ARRI Signature Prime 47mm T1.8',
    brand: 'ARRI',
    categoryGroup: 'lenses',
    subCategory: 'Cine Lenses',
    description: 'Warm, natural skin tones, smooth focus fall-off, and clean optical flare control covering Large Format cinema sensors.',
    tagline: 'Cinematic Elegance & Tonal Warmth',
    specs: {
      'Focal Length': '47mm',
      'Aperture': 'T1.8',
      'Format Coverage': 'Large Format & Super 35',
      'Mount': 'ARRI LPL Mount with LDS-2',
      'Barrel': 'Lightweight Magnesium Housing'
    },
    imageUrl: IMAGES.macroLens,
    isFlagship: true,
    badge: 'Cine Masterwork',
    highlights: ['Magnesium Barrel Housing', 'Organic Skin Tones', 'LDS-2 Data Protocol']
  }
];

export const CATEGORIES_CATALOG: ProductCategory[] = [
  // Cameras
  { id: 'cat-mirrorless', title: 'Mirrorless Cameras', subCategory: 'Mirrorless Cameras', group: 'cameras', description: 'Next-generation full frame, APS-C, and medium format mirrorless bodies.', imageUrl: IMAGES.heroCamera, featuredBrand: 'Leica & Sony' },
  { id: 'cat-dslr', title: 'DSLR Cameras', subCategory: 'DSLR Cameras', group: 'cameras', description: 'Workhorse optical viewfinder systems for studio and field endurance.', imageUrl: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&q=85&w=800", featuredBrand: 'Canon & Nikon' },
  { id: 'cat-cinema', title: 'Cinema Cameras', subCategory: 'Cinema Cameras', group: 'cameras', description: 'Professional motion picture cameras designed for Hollywood & OTT feature films.', imageUrl: IMAGES.cinemaProduction, featuredBrand: 'ARRI & Sony FX' },
  { id: 'cat-compact', title: 'Compact Cameras', subCategory: 'Compact Cameras', group: 'cameras', description: 'Premium fixed-lens rangefinder and street photography systems.', imageUrl: IMAGES.leicaMasterpiece, featuredBrand: 'Leica Q & Fujifilm X' },
  { id: 'cat-action', title: 'Action Cameras', subCategory: 'Action Cameras', group: 'cameras', description: 'Rugged, waterproof, ultra-stabilized 360 and POV recording cameras.', imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=85&w=800", featuredBrand: 'GoPro & Insta360' },
  { id: 'cat-instant', title: 'Instant Cameras', subCategory: 'Instant Cameras', group: 'cameras', description: 'Analogue instant print cameras for creative physical keepsakes.', imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=85&w=800", featuredBrand: 'Fujifilm Instax' },
  { id: 'cat-camcorders', title: 'Professional Camcorders', subCategory: 'Professional Camcorders', group: 'cameras', description: 'Broadcast 4K HDR camcorders with integrated optical zoom and XLR audio.', imageUrl: IMAGES.cinemaProduction, featuredBrand: 'Canon & Panasonic' },

  // Lenses
  { id: 'cat-prime', title: 'Prime Lenses', subCategory: 'Prime Lenses', group: 'lenses', description: 'Ultra-fast fixed focal length lenses with maximum aperture speed and sharpness.', imageUrl: IMAGES.lensGlass, featuredBrand: 'Sony G Master & Zeiss' },
  { id: 'cat-zoom', title: 'Zoom Lenses', subCategory: 'Zoom Lenses', group: 'lenses', description: 'Versatile constant-aperture zoom optics covering wide to telephoto focal ranges.', imageUrl: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&q=85&w=800", featuredBrand: 'Canon RF & Nikon Z' },
  { id: 'cat-wide', title: 'Wide Angle Lenses', subCategory: 'Wide Angle Lenses', group: 'lenses', description: 'Expansive fields of view ideal for architecture, landscape, and real estate.', imageUrl: IMAGES.lensGlass, featuredBrand: 'Sigma & Tamron' },
  { id: 'cat-telephoto', title: 'Telephoto Lenses', subCategory: 'Telephoto Lenses', group: 'lenses', description: 'Long focal length optics for wildlife, sports, and distant action compression.', imageUrl: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&q=85&w=800", featuredBrand: 'Sony & Nikon' },
  { id: 'cat-macro', title: 'Macro Lenses', subCategory: 'Macro Lenses', group: 'lenses', description: '1:1 true reproduction ratio lenses for exquisite close-up details.', imageUrl: IMAGES.macroLens, featuredBrand: 'Canon & Laowa' },
  { id: 'cat-portrait', title: 'Portrait Lenses', subCategory: 'Portrait Lenses', group: 'lenses', description: '85mm to 135mm glass engineered for flattering facial compression and bokeh.', imageUrl: IMAGES.lensGlass, featuredBrand: 'Leica & Canon DS' },
  { id: 'cat-cine-lenses', title: 'Cine Lenses', subCategory: 'Cine Lenses', group: 'lenses', description: 'De-clicked aperture, zero focus breathing, standard gear teeth cine optics.', imageUrl: IMAGES.macroLens, featuredBrand: 'ARRI & Zeiss Supreme' },

  // Lighting
  { id: 'cat-led-light', title: 'LED Video Lights', subCategory: 'LED Video Lights', group: 'lighting', description: 'High-CRI daylight, bi-color, and full RGBWW continuous LED fixtures.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Godox & Aputure' },
  { id: 'cat-studio-flash', title: 'Studio Flash', subCategory: 'Studio Flash', group: 'lighting', description: 'High-wattage monolights and pack & head systems for fashion & commercial shoots.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Profoto & Godox' },
  { id: 'cat-speedlights', title: 'Speedlights', subCategory: 'Speedlights', group: 'lighting', description: 'Compact shoe-mount flash units with TTL and wireless master/receiver modes.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Canon, Sony, Nikon' },
  { id: 'cat-softboxes', title: 'Softboxes & Modifiers', subCategory: 'Softboxes', group: 'lighting', description: 'Parabolic softboxes, beauty dishes, lanterns, and umbrellas for light sculpting.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Godox & Profoto' },
  { id: 'cat-reflectors', title: 'Reflectors & Diffusers', subCategory: 'Reflectors', group: 'lighting', description: '5-in-1 collapsible reflector discs, scrim suits, and diffusion silks.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Manfrotto' },
  { id: 'cat-light-stands', title: 'Light Stands & C-Stands', subCategory: 'Light Stands', group: 'lighting', description: 'Heavy-duty chrome steel C-stands, boom arms, and air-cushioned light poles.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Manfrotto & Benro' },
  { id: 'cat-ring-lights', title: 'Ring Lights', subCategory: 'Ring Lights', group: 'lighting', description: 'Uniform shadowless illumination for beauty, portraiture, and streaming.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Digitek' },
  { id: 'cat-continuous', title: 'Continuous Lighting', subCategory: 'Continuous Lighting', group: 'lighting', description: 'Flicker-free tungsten, HMI, and fluorescent studio illumination.', imageUrl: IMAGES.studioLighting, featuredBrand: 'Godox' },

  // Audio
  { id: 'cat-wireless-mic', title: 'Wireless Microphones', subCategory: 'Wireless Microphones', group: 'audio', description: 'Dual-channel 2.4GHz and UHF wireless mic transmitter/receiver systems.', imageUrl: IMAGES.audioGear, featuredBrand: 'Rode & Sennheiser' },
  { id: 'cat-shotgun-mic', title: 'Shotgun Microphones', subCategory: 'Shotgun Microphones', group: 'audio', description: 'Hypercardioid directional shotgun mics for film sets, booms, and field audio.', imageUrl: IMAGES.audioGear, featuredBrand: 'Sennheiser MKH' },
  { id: 'cat-lavalier-mic', title: 'Lavalier Microphones', subCategory: 'Lavalier Microphones', group: 'audio', description: 'Discreet omnidirectional clip-on lapel microphones for broadcast interviews.', imageUrl: IMAGES.audioGear, featuredBrand: 'Sennheiser & Sony' },
  { id: 'cat-audio-recorders', title: 'Audio Recorders', subCategory: 'Audio Recorders', group: 'audio', description: 'Multi-track 32-bit float field audio recorders with ultra-low noise preamps.', imageUrl: IMAGES.audioGear, featuredBrand: 'Zoom & Sound Devices' },
  { id: 'cat-[#audio-acc]', title: 'Studio Headphones & Gear', subCategory: 'Headphones', group: 'audio', description: 'Neutral reference monitoring headphones and XLR audio cabling accessories.', imageUrl: IMAGES.audioGear, featuredBrand: 'Sennheiser & Audio-Technica' },

  // Drones
  { id: 'cat-pro-drones', title: 'Professional Drones', subCategory: 'Professional Drones', group: 'drones', description: '4K/8K aerial cinematography platforms with obstacle sensing and raw recording.', imageUrl: IMAGES.droneCinema, featuredBrand: 'DJI Inspire & Mavic Cine' },
  { id: 'cat-drone-batt', title: 'Drone Power & Accessories', subCategory: 'Drone Accessories', group: 'drones', description: 'Intelligent flight batteries, multi-charging hubs, ND filter kits, and controllers.', imageUrl: IMAGES.droneCinema, featuredBrand: 'DJI Official' },

  // Accessories & Rigging
  { id: 'cat-bags', title: 'Camera Bags & Flight Cases', subCategory: 'Camera Bags', group: 'accessories', description: 'Weatherproof backpacks, roller cases, and pelican hard flight trunks.', imageUrl: IMAGES.bagsAccessories, featuredBrand: 'Peak Design & Lowepro' },
  { id: 'cat-memory', title: 'Memory Cards & Storage', subCategory: 'Memory Cards', group: 'accessories', description: 'Ultra-fast CFexpress Type A/B cards, UHS-II SDXC, and rugged portable SSDs.', imageUrl: IMAGES.bagsAccessories, featuredBrand: 'SanDisk & Lexar' },
  { id: 'cat-batteries', title: 'Batteries & Power Rigs', subCategory: 'Camera Batteries', group: 'accessories', description: 'Original manufacturer lithium-ion packs, V-mount cinema batteries, and chargers.', imageUrl: IMAGES.bagsAccessories, featuredBrand: 'Sony, Canon, SmallRig' },
  { id: 'cat-straps-filters', title: 'Filters, Straps & Rigging', subCategory: 'Lens Filters', group: 'accessories', description: 'Variable ND filters, circular polarizers, quick-release straps, and camera cages.', imageUrl: IMAGES.bagsAccessories, featuredBrand: 'SmallRig & Peak Design' },

  // Studio Rigs
  { id: 'cat-studio-bg', title: 'Studio Backdrops & Tables', subCategory: 'Photography Backgrounds', group: 'studio', description: 'Seamless paper rolls, green screens, motorized backdrop stands, and product tables.', imageUrl: IMAGES.studioBackdrop, featuredBrand: 'Savage & Manfrotto' }
];

export const CAMERA_BRANDS = ['Sony', 'Canon', 'Nikon', 'Fujifilm', 'Panasonic Lumix', 'Leica', 'OM SYSTEM', 'GoPro', 'DJI', 'Insta360'];
export const LENS_BRANDS = ['Sony G Master', 'Canon RF', 'Nikon Z', 'Sigma', 'Tamron', 'Tokina', 'Samyang', 'Zeiss', 'Laowa', 'Viltrox'];
export const ACCESSORY_BRANDS = ['Godox', 'SmallRig', 'Digitek', 'Manfrotto', 'Benro', 'Ulanzi', 'Rode', 'Sennheiser', 'SanDisk', 'Lexar', 'Peak Design', 'Lowepro', 'Neewer'];

export const ALL_BRANDS = [...CAMERA_BRANDS, ...LENS_BRANDS, ...ACCESSORY_BRANDS];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Vikramaditya Sengupta',
    role: 'Cinematographer & Director of Photography',
    organization: 'Red Feather Films, Bangalore',
    quote: 'MP Photo Guide has been our sole gear consultant for over 7 years. When we rigged our feature film with ARRI ALEXA 35 and Signature Primes, their technical guidance and fast post-sales calibration support were flawless.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't2',
    name: 'Ananya Rao',
    role: 'Lead Wildlife & Conservation Photographer',
    organization: 'National Geographic Contributor',
    quote: 'Finding genuine Leica M rangefinders and high-speed Sony telephotos with official manufacturer warranty in India can be challenging. MP Photo Guide in Gandhi Nagar is my trusted home for authentic glass.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't3',
    name: 'Dr. Rajesh K. Nair',
    role: 'Dean of Visual Communications',
    organization: 'Srishti Institute of Art, Design & Tech',
    quote: 'We sourced complete studio lighting, wireless audio setups, and 30 mirrorless learning stations through MP Photo Guide’s institutional sales team. Professional service and immaculate delivery across India.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
  }
];

export const STATS = [
  { value: '15+', label: 'Years Industry Heritage', description: 'Established leadership in Gandhi Nagar, Bangalore' },
  { value: '50+', label: 'Authorized Brands', description: 'Official partnerships with global optical pioneers' },
  { value: '25k+', label: 'Creators & Studios Served', description: 'From independent filmmakers to broadcast houses' },
  { value: '100%', label: 'Authentic Warranty', description: 'Zero parallel imports; 100% official brand backing' }
];

export const SERVICES = [
  {
    id: 'cam-sales',
    title: 'Camera & Optics Showcase',
    description: 'Expert advisory and direct access to full-frame mirrorless, medium format, and digital rangefinders from Leica, Sony, Canon, Nikon, and Fujifilm.',
    icon: 'camera'
  },
  {
    id: 'cine-gear',
    title: 'Video Production & Cinema Rigs',
    description: 'Complete cine setup solutions including ARRI, RED, Sony FX series, anamorphic optics, wireless follow focus, and matte box systems.',
    icon: 'videocam'
  },
  {
    id: 'studio-setup',
    title: 'Studio Setup Solutions',
    description: 'End-to-end studio design, high-CRI lighting grids, C-stands, acoustic treatment, and motorized backdrop systems for commercial studios.',
    icon: 'wb_incandescent'
  },
  {
    id: 'pro-audio',
    title: 'Professional Audio Rigs',
    description: 'Multi-channel wireless lavaliers, RF shotgun microphones, 32-bit float recorders, and boom poles for crystal-clear film audio.',
    icon: 'mic'
  },
  {
    id: 'drone-sales',
    title: 'Aerial & Drone Systems',
    description: '4K and 8K cinematography drones, thermal mapping UAVs, official DJI flight batteries, and controller accessories.',
    icon: 'flight_takeoff'
  },
  {
    id: 'institutional',
    title: 'Corporate & Institutional Sales',
    description: 'Custom procurement packages for film schools, universities, advertising agencies, and production studios with bulk GST invoicing.',
    icon: 'corporate_fare'
  }
];
