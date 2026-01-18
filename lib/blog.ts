export interface BlogPost {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  category: 'tips' | 'news' | 'technology';
  date: string;
  image: string;
  author: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How to Choose the Right Solar Panel for Your Home',
    titleAr: 'كيفية اختيار اللوحة الشمسية المناسبة لمنزلك',
    excerpt:
      'A comprehensive guide to selecting the perfect solar panel system based on your energy needs, roof space, and budget.',
    excerptAr: 'دليل شامل لاختيار نظام اللوحة الشمسية المثالي بناءً على احتياجاتك من الطاقة ومساحة السطح والميزانية.',
    content:
      'When choosing solar panels for your home, consider factors such as efficiency, warranty, price per watt, and installation requirements. Monocrystalline panels offer higher efficiency but come at a premium price, while polycrystalline panels provide good value for money. Assess your energy consumption, available roof space, and local weather conditions to determine the best system size.',
    contentAr:
      'عند اختيار الألواح الشمسية لمنزلك، ضع في الاعتبار عوامل مثل الكفاءة والضمان والسعر لكل واط ومتطلبات التثبيت. توفر الألواح أحادية البلورية كفاءة أعلى ولكن بسعر مرتفع، بينما توفر الألواح متعددة البلورية قيمة جيدة مقابل المال. قيّم استهلاكك للطاقة ومساحة السطح المتاحة وظروف الطقس المحلية لتحديد حجم النظام الأمثل.',
    category: 'tips',
    date: '2024-01-15',
    image: '/api/placeholder/800/400',
    author: 'Ahmed Al-Rashid',
  },
  {
    id: '2',
    title: 'Latest Solar Technology Trends in Saudi Arabia',
    titleAr: 'أحدث اتجاهات تقنية الطاقة الشمسية في المملكة العربية السعودية',
    excerpt:
      'Exploring the latest innovations in solar technology and how they are transforming the energy landscape in Saudi Arabia.',
    excerptAr: 'استكشاف أحدث الابتكارات في تقنية الطاقة الشمسية وكيف تغير مشهد الطاقة في المملكة العربية السعودية.',
    content:
      'Saudi Arabia is experiencing rapid growth in solar energy adoption. New technologies like bifacial panels, advanced battery storage systems, and smart inverters are becoming increasingly popular. The Kingdom\'s Vision 2030 aims to generate 50% of electricity from renewable sources, making solar technology a key focus area for both residential and commercial sectors.',
    contentAr:
      'تشهد المملكة العربية السعودية نمواً سريعاً في اعتماد الطاقة الشمسية. أصبحت التقنيات الجديدة مثل الألواح ثنائية الوجه وأنظمة تخزين البطاريات المتقدمة والعاكسات الذكية شائعة بشكل متزايد. تهدف رؤية المملكة 2030 إلى توليد 50٪ من الكهرباء من مصادر متجددة، مما يجعل تقنية الطاقة الشمسية محوراً رئيسياً لكل من القطاعات السكنية والتجارية.',
    category: 'technology',
    date: '2024-01-10',
    image: '/api/placeholder/800/400',
    author: 'Fatima Al-Zahra',
  },
  {
    id: '3',
    title: 'Solar Panel Maintenance Tips for Maximum Efficiency',
    titleAr: 'نصائح صيانة الألواح الشمسية للحصول على أقصى كفاءة',
    excerpt:
      'Learn essential maintenance practices to keep your solar panels operating at peak efficiency throughout the year.',
    excerptAr: 'تعلم ممارسات الصيانة الأساسية للحفاظ على عمل الألواح الشمسية بكفاءة قصوى على مدار العام.',
    content:
      'Regular maintenance is crucial for optimal solar panel performance. Clean panels every 3-6 months to remove dust and debris. Monitor system performance through your inverter display or monitoring app. Check for shading issues from growing trees or new structures. Inspect mounting systems for loose connections and ensure wiring is intact. Professional annual inspections help identify potential issues early.',
    contentAr:
      'الصيانة المنتظمة ضرورية للأداء الأمثل للألواح الشمسية. نظف الألواح كل 3-6 أشهر لإزالة الغبار والحطام. راقب أداء النظام من خلال عرض العاكس أو تطبيق المراقبة. تحقق من مشاكل التظليل من الأشجار المتنامية أو الهياكل الجديدة. افحص أنظمة التثبيت للوصلات المفكوكة وتأكد من سلامة الأسلاك. تساعد عمليات التفتيش السنوية الاحترافية في تحديد المشكلات المحتملة مبكراً.',
    category: 'tips',
    date: '2024-01-05',
    image: '/api/placeholder/800/400',
    author: 'Mohammed Al-Saud',
  },
  {
    id: '4',
    title: 'Solar Energy Incentives and Rebates in Saudi Arabia',
    titleAr: 'حوافز وخصومات الطاقة الشمسية في المملكة العربية السعودية',
    excerpt:
      'Discover available government incentives and rebate programs that can help reduce the cost of your solar installation.',
    excerptAr: 'اكتشف الحوافز الحكومية المتاحة وبرامج الخصومات التي يمكن أن تساعد في تقليل تكلفة تركيب الطاقة الشمسية.',
    content:
      'The Saudi government offers various incentives to encourage solar energy adoption. These include tax benefits, low-interest financing options, and net metering programs. The Saudi Electricity Company provides interconnection services for grid-tied systems. Research current programs through the Ministry of Energy and King Abdullah City for Atomic and Renewable Energy (KACARE) for the latest incentives.',
    contentAr:
      'تقدم الحكومة السعودية حوافز مختلفة لتشجيع اعتماد الطاقة الشمسية. وتشمل هذه الفوائد الضريبية وخيارات التمويل بفائدة منخفضة وبرامج القياس الصافي. توفر الشركة السعودية للكهرباء خدمات الربط للأنظمة المتصلة بالشبكة. ابحث عن البرامج الحالية من خلال وزارة الطاقة ومدينة الملك عبدالله للطاقة الذرية والمتجددة للحصول على أحدث الحوافز.',
    category: 'news',
    date: '2024-01-01',
    image: '/api/placeholder/800/400',
    author: 'Sara Al-Mutairi',
  },
  {
    id: '5',
    title: 'Battery Storage Solutions for Solar Systems',
    titleAr: 'حلول تخزين البطاريات للأنظمة الشمسية',
    excerpt:
      'Understanding different battery storage options and how they can provide energy independence for your solar system.',
    excerptAr: 'فهم خيارات تخزين البطاريات المختلفة وكيف يمكنها توفير استقلالية الطاقة لنظام الطاقة الشمسية الخاص بك.',
    content:
      'Battery storage systems allow you to store excess solar energy for use during nighttime or cloudy days. Lithium-ion batteries offer the best performance with longer lifespan and higher efficiency, though they come at a higher cost. Lead-acid batteries are more affordable but require more maintenance. Consider your energy needs, budget, and backup requirements when choosing a battery system.',
    contentAr:
      'تسمح أنظمة تخزين البطاريات بتخزين الطاقة الشمسية الزائدة للاستخدام أثناء الليل أو الأيام الملبدة بالغيوم. توفر بطاريات الليثيوم أيون أفضل أداء بعمر أطول وكفاءة أعلى، رغم أنها تأتي بتكلفة أعلى. بطاريات الرصاص الحمضية أكثر بأسعار معقولة ولكنها تتطلب صيانة أكثر. ضع في الاعتبار احتياجاتك من الطاقة والميزانية ومتطلبات النسخ الاحتياطي عند اختيار نظام البطارية.',
    category: 'technology',
    date: '2023-12-28',
    image: '/api/placeholder/800/400',
    author: 'Khalid Al-Harbi',
  },
];

export function getPostById(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id);
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === 'all') return blogPosts;
  return blogPosts.filter((post) => post.category === category);
}