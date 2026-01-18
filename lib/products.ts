export interface Product {
  id: string;
  name: string;
  nameAr: string;
  category: 'panels' | 'inverters' | 'batteries' | 'mounting' | 'controllers' | 'accessories';
  price: number;
  image: string;
  description: string;
  descriptionAr: string;
  specifications: {
    power?: string;
    efficiency?: string;
    warranty: string;
    dimensions?: string;
    weight?: string;
    [key: string]: string | undefined;
  };
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Monocrystalline Solar Panel 400W',
    nameAr: 'لوح شمسي أحادي البلورية 400 واط',
    category: 'panels',
    price: 850,
    image: '/api/placeholder/400/300',
    description: 'High-efficiency monocrystalline solar panel with 22% efficiency rating. Perfect for residential and commercial installations.',
    descriptionAr: 'لوح شمسي عالي الكفاءة أحادي البلورية بكفاءة 22%. مثالي للتركيبات السكنية والتجارية.',
    specifications: {
      power: '400W',
      efficiency: '22%',
      warranty: '25 years',
      dimensions: '2000×1000×35mm',
      weight: '23kg',
    },
    inStock: true,
  },
  {
    id: '2',
    name: 'Polycrystalline Solar Panel 350W',
    nameAr: 'لوح شمسي متعدد البلورية 350 واط',
    category: 'panels',
    price: 650,
    image: '/api/placeholder/400/300',
    description: 'Cost-effective polycrystalline solar panel with 18% efficiency. Great value for money.',
    descriptionAr: 'لوح شمسي متعدد البلورية فعال من حيث التكلفة بكفاءة 18%. قيمة ممتازة مقابل المال.',
    specifications: {
      power: '350W',
      efficiency: '18%',
      warranty: '25 years',
      dimensions: '1950×992×40mm',
      weight: '21kg',
    },
    inStock: true,
  },
  {
    id: '3',
    name: 'String Inverter 5kW',
    nameAr: 'عاكس سلسلة 5 كيلوواط',
    category: 'inverters',
    price: 2200,
    image: '/api/placeholder/400/300',
    description: 'High-performance string inverter for residential and small commercial installations.',
    descriptionAr: 'عاكس سلسلة عالي الأداء للتركيبات السكنية والتجارية الصغيرة.',
    specifications: {
      power: '5kW',
      warranty: '10 years',
      dimensions: '500×400×200mm',
      weight: '15kg',
    },
    inStock: true,
  },
  {
    id: '4',
    name: 'Micro Inverter 300W',
    nameAr: 'عاكس صغير 300 واط',
    category: 'inverters',
    price: 450,
    image: '/api/placeholder/400/300',
    description: 'Individual panel optimization with micro inverter technology for maximum efficiency.',
    descriptionAr: 'تحسين لوح فردي بتقنية العاكس الصغير لأقصى كفاءة.',
    specifications: {
      power: '300W',
      warranty: '25 years',
      dimensions: '200×160×35mm',
      weight: '1.2kg',
    },
    inStock: true,
  },
  {
    id: '5',
    name: 'Lithium Battery 10kWh',
    nameAr: 'بطارية ليثيوم 10 كيلوواط ساعة',
    category: 'batteries',
    price: 5500,
    image: '/api/placeholder/400/300',
    description: 'Advanced lithium-ion battery storage with 10kWh capacity for energy independence.',
    descriptionAr: 'تخزين بطارية ليثيوم أيون متقدم بسعة 10 كيلوواط ساعة لاستقلالية الطاقة.',
    specifications: {
      power: '10kWh',
      warranty: '10 years',
      dimensions: '600×400×300mm',
      weight: '85kg',
    },
    inStock: true,
  },
  {
    id: '6',
    name: 'Lead-Acid Battery 200Ah',
    nameAr: 'بطارية الرصاص الحمضية 200 أمبير ساعة',
    category: 'batteries',
    price: 1200,
    image: '/api/placeholder/400/300',
    description: 'Reliable lead-acid battery system for off-grid solar applications.',
    descriptionAr: 'نظام بطارية رصاص حمضية موثوق للتطبيقات الشمسية خارج الشبكة.',
    specifications: {
      power: '200Ah',
      warranty: '3 years',
      dimensions: '520×270×240mm',
      weight: '68kg',
    },
    inStock: true,
  },
  {
    id: '7',
    name: 'Roof Mounting System',
    nameAr: 'نظام تثبيت السطح',
    category: 'mounting',
    price: 350,
    image: '/api/placeholder/400/300',
    description: 'Durable aluminum mounting system for roof installations. Weather-resistant and easy to install.',
    descriptionAr: 'نظام تثبيت من الألومنيوم متين لتركيبات الأسطح. مقاوم للطقس وسهل التثبيت.',
    specifications: {
      warranty: '10 years',
      weight: '8kg per panel',
    },
    inStock: true,
  },
  {
    id: '8',
    name: 'Ground Mounting System',
    nameAr: 'نظام التثبيت الأرضي',
    category: 'mounting',
    price: 450,
    image: '/api/placeholder/400/300',
    description: 'Sturdy ground mounting system for large installations. Adjustable tilt angle.',
    descriptionAr: 'نظام تثبيت أرضي قوي للتركيبات الكبيرة. زاوية ميل قابلة للتعديل.',
    specifications: {
      warranty: '15 years',
      weight: '12kg per panel',
    },
    inStock: true,
  },
  {
    id: '9',
    name: 'MPPT Charge Controller 60A',
    nameAr: 'منظم شحن MPPT 60 أمبير',
    category: 'controllers',
    price: 800,
    image: '/api/placeholder/400/300',
    description: 'Maximum Power Point Tracking charge controller for optimal battery charging.',
    descriptionAr: 'منظم شحن بتتبع نقطة الطاقة القصوى لشحن البطارية الأمثل.',
    specifications: {
      power: '60A',
      warranty: '5 years',
      dimensions: '200×150×80mm',
      weight: '1.5kg',
    },
    inStock: true,
  },
  {
    id: '10',
    name: 'Solar Cable Set 4mm²',
    nameAr: 'مجموعة كابل شمسي 4 مم²',
    category: 'accessories',
    price: 150,
    image: '/api/placeholder/400/300',
    description: 'UV-resistant solar cable set with MC4 connectors. Suitable for outdoor use.',
    descriptionAr: 'مجموعة كابل شمسي مقاوم للأشعة فوق البنفسجية مع موصلات MC4. مناسب للاستخدام الخارجي.',
    specifications: {
      warranty: '2 years',
    },
    inStock: true,
  },
  {
    id: '11',
    name: 'Hybrid Inverter 8kW',
    nameAr: 'عاكس هجين 8 كيلوواط',
    category: 'inverters',
    price: 4500,
    image: '/api/placeholder/400/300',
    description: 'Advanced hybrid inverter with battery backup capability for uninterrupted power supply.',
    descriptionAr: 'عاكس هجين متقدم مع إمكانية النسخ الاحتياطي للبطارية لإمداد طاقة بدون انقطاع.',
    specifications: {
      power: '8kW',
      warranty: '10 years',
      dimensions: '600×450×250mm',
      weight: '28kg',
    },
    inStock: true,
  },
  {
    id: '12',
    name: 'Monocrystalline Solar Panel 550W',
    nameAr: 'لوح شمسي أحادي البلورية 550 واط',
    category: 'panels',
    price: 1100,
    image: '/api/placeholder/400/300',
    description: 'Premium high-power monocrystalline panel with 23% efficiency. Ideal for large-scale installations.',
    descriptionAr: 'لوح شمسي أحادي البلورية عالي الطاقة مع كفاءة 23%. مثالي للتركيبات واسعة النطاق.',
    specifications: {
      power: '550W',
      efficiency: '23%',
      warranty: '30 years',
      dimensions: '2384×1096×35mm',
      weight: '28kg',
    },
    inStock: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
}