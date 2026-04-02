export interface PortfolioItem {
  id: string;
  title: string;
  category: 'logo' | 'web' | 'branding';
  imageUrl: string;
  description: string;
}

export interface SiteSettings {
  brandName: string;
  slogan: string;
  primaryColor: string;
  accentColor: string;
  heroImage: string;
  instagramUrl: string;
  kakaoUrl: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  brandName: '딩스튜디오',
  slogan: '딩스튜디오와 함께 브랜드의 가치를 높이세요',
  primaryColor: '#000000',
  accentColor: '#8A2BE2',
  heroImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1920',
  instagramUrl: 'https://instagram.com',
  kakaoUrl: 'https://pf.kakao.com',
};

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    title: '모던 테크 로고',
    category: 'logo',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    description: '심플하고 세련된 IT 기업 로고 디자인'
  },
  {
    id: '2',
    title: '에코 라이프 웹사이트',
    category: 'web',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: '친환경 브랜드를 위한 반응형 웹사이트 제작'
  },
  {
    id: '3',
    title: '프리미엄 코스메틱 브랜딩',
    category: 'branding',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    description: '고급 화장품 브랜드를 위한 통합 브랜딩 솔루션'
  }
];
