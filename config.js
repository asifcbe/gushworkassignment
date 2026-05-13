/**
 * SITE CONFIGURATION
 * Central configuration for all images, icons, text, and links.
 * Change content here and it reflects everywhere on the page.
 */
const SITE_CONFIG = {

  brand: {
    name: 'Mangalam HDPE Pipes',
    tagline: 'Premium HDPE Pipes & Fittings Manufacturer in South India',
    // Replace with actual logo path: e.g. 'assets/images/logo.png'
    logoSrc: './assets/Logo.svg',
  },

  nav: {
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Products', href: '#products' },
      { label: 'Contact Us', href: '#contact' }
    ],
    ctaBtn: { label: 'Contact Us', href: '#contact' }
  },

  breadcrumb: [
    { label: 'Products', href: '#' },
    { label: 'Two For One Twister', href: '#' }
  ],

  hero: {
    certifications: [
      { label: 'BIS Certified' },
      { label: 'ISO Certified' },
      { label: 'CE Certified' }
    ],
    title: 'Premium HDPE Pipes & Coils for Modern Infrastructure',
    features: [
      'Leak-Proof Fusion Joints',
      'Chemical Resistance',
      '50+ Year Service Life',
      'Flexible Installation',
      'Wide Diameter Range'
    ],
    priceRange: { min: '₹4,80,000', max: '7,90,000' },
    shipping: '6-12 days',
    returns: 'If returned within 7 days',
    certBadges: ['ISO Certified', 'BIS Certified'],
    buttons: [
      { label: 'Get Custom Quote', type: 'primary', href: '#contact' },
      { label: 'View Technical Specs', type: 'outline', href: '#tech-specs' }
    ],
    // Replace these placeholder URLs with real product image paths
    images: [
      {
        src: 'https://placehold.co/800x600/1a2d4a/ffffff?text=HDPE+Pipe+Installation',
        alt: 'Workers installing large orange HDPE pipes on construction site',
        thumb: './assets/workersimage1.jpg'
      },
      {
        src: 'https://placehold.co/800x600/1a3d2a/ffffff?text=HDPE+Pipe+Close+Up',
        alt: 'Close up view of HDPE pipe fitting and joint',
        thumb: './assets/workersimage1.jpg'
      },
      {
        src: 'https://placehold.co/800x600/3a1a2a/ffffff?text=HDPE+Pipe+Coil',
        alt: 'Large HDPE pipe coil ready for installation',
        thumb: './assets/workersimage1.jpg'
      },
      {
        src: 'https://placehold.co/800x600/2a3a1a/ffffff?text=Butt+Fusion+Welding',
        alt: 'Butt fusion welding process for HDPE pipes',
        thumb: './assets/workersimage1.jpg'
      },
      {
        src: 'https://placehold.co/800x600/1a2a3a/ffffff?text=Pipe+Fittings+Range',
        alt: 'Complete range of HDPE pipe fittings and accessories',
        thumb: './assets/workersimage1.jpg'
      }
    ]
  },

  trustedBy: {
    title: 'Trusted by Hundreds of Companies Globally',
    // Replace src with actual partner logo paths
    logos: [
      { name: 'Euroflex', src: './assets/euroflex.svg' },
      { name: 'Euroflex', src: './assets/euroflex.svg' },
      { name: 'Euroflex', src: './assets/euroflex.svg' },
      { name: 'Euroflex', src: './assets/euroflex.svg' },
      { name: 'Euroflex', src: './assets/euroflex.svg' },
      { name: 'Euroflex', src: './assets/euroflex.svg' }
    ]
  },

  techSpecs: {
    title: 'Technical Specifications at a Glance',
    subtitle: 'Comprehensive performance data demonstrating our commitment to quality and engineering excellence.',
    rows: [
      { param: 'Pipe Diameter Range', spec: '20mm to 1600mm (3/4" to 63")' },
      { param: 'Pressure Ratings', spec: 'PN 2.5, PN 4, PN 6, PN 8, PN 10, PN 12.5, PN 16' },
      { param: 'Standard Dimension Ratio', spec: 'SDR 33, SDR 26, SDR 21, SDR 17, SDR 13.6, SDR 11' },
      { param: 'Operating Temperature', spec: '-40°C to +80°C (-40°F to +176°F)' },
      { param: 'Service Life', spec: '50+ Years (at 20°C, PN 10)' },
      { param: 'Material Density', spec: '0.95 – 0.96 g/cm³' },
      { param: 'Certification Standards', spec: 'IS 5984, ISO 4427, ASTM D3035' },
      { param: 'Joint Type', spec: 'Butt Fusion, Electrofusion, Mechanical' },
      { param: 'Coil Lengths', spec: 'Up to 500m (for smaller diameters)' },
      { param: 'Country of Origin', spec: '🇮🇳 India' }
    ],
    downloadBtn: { label: 'Download Full Technical Datasheet', href: '#' }
  },

  builtToLast: {
    title: 'Built to Last. Engineered to Perform.',
    subtitle: 'From bulk bags to technical threads, Meera delivers precision solutions for every stage of your packaging process.',
    features: [
      {
        iconKey: 'chemical',
        iconColor: '#3B82F6',
        title: 'Superior Chemical Resistance',
        desc: 'HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won\'t corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments.'
      },
      {
        iconKey: 'flexibility',
        iconColor: '#0EA5E9',
        title: 'Exceptional Flexibility & Durability',
        desc: 'HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won\'t corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments.'
      },
      {
        iconKey: 'fusion',
        iconColor: '#1D4ED8',
        title: 'Leak-Proof Fusion Welding',
        desc: 'HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won\'t corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments.'
      },
      {
        iconKey: 'cost',
        iconColor: '#F59E0B',
        title: 'Cost-Effective Long-Term Solution',
        desc: 'HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won\'t corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments.'
      },
      {
        iconKey: 'eco',
        iconColor: '#22C55E',
        title: 'Environmentally Sustainable',
        desc: 'HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won\'t corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments.'
      },
      {
        iconKey: 'certified',
        iconColor: '#8B5CF6',
        title: 'Certified Quality Assurance',
        desc: 'HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won\'t corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments.'
      }
    ],
    cta: { label: 'Request a Quote', href: '#contact' }
  },

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'What is the purpose of a laser cutter for sheet metal?',
        a: 'It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.'
      },
      {
        q: 'What are the benefits of using aluminum tubing in manufacturing?',
        a: 'Aluminum tubing offers excellent strength-to-weight ratio, corrosion resistance, and versatility, making it ideal for a wide range of manufacturing applications including HVAC, automotive, and structural uses.'
      },
      {
        q: 'How is aluminum tubing produced?',
        a: 'Aluminum tubing is produced through extrusion or drawing processes, where aluminum billets are pushed through precision dies to create the desired cross-sectional profile and dimensional accuracy.'
      },
      {
        q: 'What are the common applications of aluminum tubing?',
        a: 'Common applications include aerospace, automotive components, construction scaffolding, HVAC systems, and various industrial uses where lightweight yet strong conduits are required.'
      },
      {
        q: 'Can aluminum tubing be customized?',
        a: 'Yes, aluminum tubing can be fully customized in terms of dimensions, wall thickness, alloy composition, and surface finish to meet specific project and application requirements.'
      }
    ],
    catalogueBox: {
      label: 'Want us to email the entire catalogue?',
      sublabel: 'Enter your email and an expert will share the catalogue with you.',
      inputPlaceholder: 'Email Address',
      btnLabel: 'Request Catalogue'
    }
  },

  applications: {
    title: 'Versatile Applications Across Industries',
    subtitle: 'From technical textiles to packaging materials, our precision-engineered machinery delivers superior performance across diverse applications.',
    // Replace image paths with real industry photos
    items: [
      {
        title: 'Fishnet Manufacturing',
        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.',
        image: './assets/workersimage1.jpg'
      },
      {
        title: 'Pipe Installation',
        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.',
        image: './assets/workersimage1.jpg'
      },
      {
        title: 'FIBC and Woven Sack',
        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.',
        image: './assets/workersimage1.jpg'
      },
      {
        title: 'Technical Textiles',
        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.',
        image: './assets/workersimage1.jpg'
      },
      {
        title: 'Carpet & Rugs Industry',
        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.',
        image: './assets/workersimage1.jpg'
      }
    ]
  },

  manufacturing: {
    title: 'Advanced HDPE Pipe Manufacturing Process',
    subtitle: 'Our state-of-the-art extrusion technology ensures consistent quality, optimal material properties, and dimensional accuracy in every pipe we manufacture.',
    steps: [
      {
        label: 'Raw Material',
        title: 'High-Grade Raw Material Selection',
        body: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
        bullets: ['PE100 grade material', 'Optimal molecular weight distribution'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Extrusion',
        title: 'Precision Extrusion Process',
        body: 'Advanced single-screw extruders with precise temperature control ensure consistent melt quality and uniform pipe wall throughout.',
        bullets: ['Consistent melt flow index', 'Temperature-controlled zones'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Cooling',
        title: 'Controlled Cooling & Solidification',
        body: 'Rapid and controlled water cooling solidifies the pipe structure while maintaining dimensional accuracy and optimal mechanical properties.',
        bullets: ['Rapid quench cooling', 'Controlled residual stress'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Sizing',
        title: 'Precision Vacuum Sizing',
        body: 'Vacuum sizing tanks ensure precise outer diameter control while maintaining perfect roundness and consistent wall thickness uniformity.',
        bullets: ['Vacuum tank calibration', 'Real-time diameter monitoring'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Quality Control',
        title: 'Rigorous Quality Inspection',
        body: 'Every pipe undergoes comprehensive testing including hydrostatic pressure tests, dimensional checks, and material property verification.',
        bullets: ['Hydrostatic pressure testing', 'Dimensional verification'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Marking',
        title: 'Permanent Product Marking',
        body: 'Inkjet marking systems apply permanent, UV-resistant identification including diameter, pressure rating, standard, and production batch.',
        bullets: ['UV-resistant ink marking', 'Full traceability data'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Cutting',
        title: 'Automated Precision Cutting',
        body: 'Automated planetary saw systems deliver precise cut lengths with clean, square end faces ready for immediate installation or fusion welding.',
        bullets: ['Automated length cutting', 'Square end-face finish'],
        image: './assets/workersimage1.jpg'
      },
      {
        label: 'Packaging',
        title: 'Secure Packaging & Dispatch',
        body: 'Professional bundling and packaging protects pipes during transportation and storage, ensuring perfect condition on delivery to site.',
        bullets: ['Impact-protective bundling', 'Weatherproof wrapping'],
        image: './assets/workersimage1.jpg'
      }
    ]
  },

  testimonials: {
    title: 'Trusted Performance. Proven Results',
    subtitle: 'From innovative Two-For-One Twisters to specialized heat setting machines, we deliver complete solutions for modern textile manufacturing.',
    items: [
      {
        quote: 'Meera Industries TFO machines have revolutionized our FIBC production efficiency. The precision engineering delivers the consistent yarn strength critical for our bulk container applications.',
        name: 'Johann Mueller',
        role: 'Production Director',
        // Replace with actual avatar image paths
        avatar: './assets/workersimage1.jpg'
      },
      {
        quote: 'The durability and performance of Meera\'s fishnet processing equipment has significantly improved our marine product quality. Excellent support for specialized applications.',
        name: 'Carlos Mendoza',
        role: 'Operations Manager',
        avatar: './assets/workersimage1.jpg'
      },
      {
        quote: 'For our technical textile applications, Meera\'s specialized machinery provides the exact specifications we need. Their understanding of automotive textile requirements is exceptional.',
        name: 'Rajesh Kumar',
        role: 'Manufacturing Head',
        avatar: './assets/workersimage1.jpg'
      }
    ]
  },

  portfolio: {
    title: 'Complete Piping Solutions Portfolio',
    subtitle: 'From innovative Two-For-One Twisters to specialized heat setting machines, we deliver complete solutions for modern textile manufacturing.',
    items: [
      {
        title: 'HDPE Fittings & Accessories',
        desc: 'Complete range of electrofusion and butt fusion fittings, including elbows, tees, reducers, and couplers for seamless pipe connections.',
        image: './assets/workersimage1.jpg',
        link: '#'
      },
      {
        title: 'Professional Installation Services',
        desc: 'Expert installation and fusion welding services ensuring optimal system performance, compliance with standards, and long-term reliability.',
        image: './assets/workersimage1.jpg',
        link: '#'
      },
      {
        title: 'PE-RT Heating Pipes',
        desc: 'Polyethylene of Raised Temperature resistance pipes ideal for underfloor heating, radiator connections, and hot water applications.',
        image: './assets/workersimage1.jpg',
        link: '#'
      }
    ],
    notFound: {
      text: "Didn't find what you're looking for?",
      subtext: 'Talk to our experts for custom solutions and tailored guidance.',
      btnLabel: 'Talk to an Expert',
      btnHref: '#contact'
    }
  },

  resources: {
    title: 'Resources & Downloads',
    subtitle: 'Get all the technical documentation and resources you need to make informed decisions about our HDPE piping solutions.',
    items: [
      { label: 'HDPE Pipe Installation Manual', type: 'PDF', href: '#' },
      { label: 'Maintenance Inspection Handbook', type: 'PDF', href: '#' },
      { label: 'Engineering Specifications Sheet', type: 'PDF', href: '#' }
    ]
  },

  contactCta: {
    title: 'Ready to Transform Your Textile Manufacturing?',
    subtitle: 'Get a personalized consultation and quote for machinery solutions tailored to your specific production requirements.',
    directCallLabel: 'For immediate assistance, feel free to give us a direct call at',
    phone: '+91 7003026616',
    emailLabel: 'You can also send us a quick email at',
    email: 'info@meeraind.com',
    ctaBtn: { label: 'Contact Us Today', href: '#' },
    form: {
      fields: [
        { name: 'fullName',     label: 'Full Name',      type: 'text',  placeholder: 'Full Name' },
        { name: 'companyName',  label: 'Company Name',   type: 'text',  placeholder: 'Company Name' },
        { name: 'email',        label: 'Email Address',  type: 'email', placeholder: 'Email Address' },
        { name: 'phone',        label: 'Phone',          type: 'tel',   placeholder: '+91 7003026616' }
      ],
      submitBtn: 'Request Custom Quote'
    }
  },

  footer: {
    columns: [
      {
        title: 'About Us',
        links: [
          { label: 'About Us', href: '#' }
        ]
      },
      {
        title: 'Categories',
        links: [
          { label: 'Packaging Industry Solutions', href: '#' },
          { label: 'Fishnet Manufacturing', href: '#' },
          { label: 'PPMF/Tapes and Twines', href: '#' },
          { label: 'FIBC and Woven Sack', href: '#' },
          { label: 'Carpet and Rugs Industry', href: '#' },
          { label: 'Technical Textiles', href: '#' }
        ]
      },
      {
        title: 'Products',
        links: [
          { label: 'Two For One Twister', href: '#' },
          { label: 'TPRS Twister Machine', href: '#' },
          { label: 'Ring Twisting Machines', href: '#' },
          { label: 'Covering Machines', href: '#' },
          { label: 'Heat Setting Equipment', href: '#' },
          { label: 'Servo Controlled Winders', href: '#' }
        ]
      },
      {
        title: 'Contact',
        address: '2126, Road No. 2, GIDC Sachin, Surat 394 230, Gujarat, India',
        phone: '+91-XXX XXX XXXX',
        // Replace these with actual social media icon paths if needed
        socialLinks: [
          { name: 'LinkedIn',  href: '#' },
          { name: 'Twitter',   href: '#' },
          { name: 'Facebook',  href: '#' },
          { name: 'Instagram', href: '#' }
        ],
        emails: [
          { label: 'info@meeraind.com',    href: 'mailto:info@meeraind.com' },
          { label: 'support@meeraind.com', href: 'mailto:support@meeraind.com' }
        ]
      }
    ],
    copyright: 'Copyright © 2025 Mangalam HDPE Pipes | All Rights Reserved',
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Sitemap', href: '#' }
    ]
  },

  /* ── Modal configuration ──────────────────────────────
     Change text, field labels, or button labels here.
     Triggers are controlled via data-modal-open attributes
     on buttons throughout the page.
  ──────────────────────────────────────────────────────── */
  modals: {
    catalogue: {
      id:    'catalogue',
      title: 'Let us email the entire catalogue to you',
      fields: [
        {
          name:        'email',
          label:       'Your Email',
          required:    true,
          type:        'email',
          placeholder: 'example@gmail.com'
        },
        {
          name:        'contact',
          label:       'Your Contact',
          required:    false,
          optionalLabel: '(Optional)',
          type:        'tel',
          placeholder: '+91-0000000000'
        }
      ],
      submitBtn: 'Download Brochure'
    },

    callback: {
      id:    'callback',
      title: 'Request a call back',
      fields: [
        { name: 'fullName',    type: 'text',  placeholder: 'Full Name',      required: true  },
        { name: 'companyName', type: 'text',  placeholder: 'Company Name',   required: false },
        { name: 'email',       type: 'email', placeholder: 'Email Address',  required: true  }
      ],
      phonePrefix:      '+91',
      phonePlaceholder: '7003026616',
      submitBtn:        'Submit Form'
    }
  }
};
