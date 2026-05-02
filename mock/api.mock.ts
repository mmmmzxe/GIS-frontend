import { defineMock } from 'vite-plugin-mock-dev-server';

export default defineMock([
  {
    url: '/api/projects',
    method: 'GET',
    body: [
      {
        id: 1,
        titleEn: 'Smart Surveillance System',
        titleAr: 'نظام المراقبة الذكي',
        category: 'CCTV',
        location: 'Riyadh, KSA',
        client: 'Government',
        images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'],
        featured: true,
        createdAt: '2025-01-15T10:00:00Z',
        descriptionEn: 'Advanced AI-driven surveillance.',
        descriptionAr: 'مراقبة متقدمة مدعومة بالذكاء الاصطناعي.'
      },
      {
        id: 2,
        titleEn: 'Facility Access Control',
        titleAr: 'التحكم في الدخول للمنشآت',
        category: 'Access Control',
        location: 'Jeddah, KSA',
        client: 'Industrial',
        images: ['https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80'],
        featured: true,
        createdAt: '2025-02-20T14:00:00Z',
        descriptionEn: 'High-security access management.',
        descriptionAr: 'إدارة الوصول عالية الأمن.'
      }
    ],
  },
  {
    url: '/api/projects/:id',
    method: 'GET',
    response: (req, res) => {
      const id = Number(req.params.id);
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        id,
        titleEn: id === 1 ? 'Smart Surveillance System' : 'Facility Access Control',
        titleAr: id === 1 ? 'نظام المراقبة الذكي' : 'التحكم في الدخول للمنشآت',
        category: id === 1 ? 'CCTV' : 'Access Control',
        location: id === 1 ? 'Riyadh, KSA' : 'Jeddah, KSA',
        client: id === 1 ? 'Government' : 'Industrial',
        images: id === 1 
          ? ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80']
          : ['https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80'],
        featured: true,
        descriptionEn: 'Full technical details for this high-end security implementation.',
        descriptionAr: 'التفاصيل الفنية الكاملة لهذا التنفيذ الأمني رفيع المستوى.',
        createdAt: id === 1 ? '2025-01-15T10:00:00Z' : '2025-02-20T14:00:00Z'
      }));
    }
  },
  {
    url: '/api/clients',
    method: 'GET',
    body: [
      { id: 1, name: 'Saudi Aramco', logoUrl: '/global.png', website: 'https://aramco.com' },
      { id: 2, name: 'NEOM', logoUrl: '/global.png', website: 'https://neom.com' },
    ],
  },
  {
    url: '/api/services',
    method: 'GET',
    body: [
      {
        id: 1,
        titleEn: 'Fire Alarm Systems',
        titleAr: 'أنظمة إنذار الحريق',
        descriptionEn: 'High-precision fire detection.',
        descriptionAr: 'كشف حريق عالي الدقة.',
        imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
        icon: 'Flame',
        order: 1,
        createdAt: '2025-01-01T10:00:00Z'
      }
    ],
  },
  {
    url: '/api/services/:id',
    method: 'GET',
    response: (req, res) => {
      const id = Number(req.params.id);
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        id,
        titleEn: 'Fire Alarm Systems',
        titleAr: 'أنظمة إنذار الحريق',
        descriptionEn: 'Detailed service description for maintenance and installation.',
        descriptionAr: 'وصف خدمة مفصل للصيانة والتركيب.',
        imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
        icon: 'Flame',
        order: 1,
        createdAt: '2025-01-01T10:00:00Z'
      }));
    }
  },
  {
    url: '/api/blog',
    method: 'GET',
    body: [
      {
        id: 1,
        titleEn: 'The Future of Security',
        titleAr: 'مستقبل الأمن',
        excerptEn: 'How AI is changing the landscape.',
        excerptAr: 'كيف يغير الذكاء الاصطناعي المشهد.',
        contentEn: 'Full content here',
        contentAr: 'المحتوى الكامل هنا',
        author: 'Eng. Khalid',
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        slug: 'future-of-security',
        createdAt: '2025-05-01T12:00:00Z'
      }
    ],
  },
  {
    url: '/api/blog/:id',
    method: 'GET',
    response: (req, res) => {
      const id = Number(req.params.id);
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        id,
        titleEn: 'The Future of Security',
        titleAr: 'مستقبل الأمن',
        excerptEn: 'How AI is changing the landscape.',
        excerptAr: 'كيف يغير الذكاء الاصطناعي المشهد.',
        contentEn: 'Full content here',
        contentAr: 'المحتوى الكامل هنا',
        author: 'Eng. Khalid',
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        slug: 'future-of-security',
        createdAt: '2025-05-01T12:00:00Z'
      }));
    }
  }
]);
