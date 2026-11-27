export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  reviewCountInfo?: string;
  badge?: string;
  content: string;
}

export const customerReviews: ReviewItem[] = [
  {
    id: 'review-1',
    author: 'Terina Conroy',
    rating: 5,
    date: '2 weeks ago',
    reviewCountInfo: '1 review',
    badge: 'New',
    content:
      'Excellent electrical work done by true experts. The professional came promptly, took stock of the problem, and laid out the course of action. Their job was meticulous and done quickly. Their meticulousness is really appreciated.',
  },
  {
    id: 'review-2',
    author: 'Viet Truong',
    rating: 5,
    date: '2 weeks ago',
    reviewCountInfo: '1 review',
    badge: 'New',
    content:
      'Electricians are really professional. He was kind, skilled, and considerate of my property. They described the job and checked everything before departing. I endorse them.',
  },
  {
    id: 'review-3',
    author: 'Myrna Carson',
    rating: 5,
    date: '3 weeks ago',
    reviewCountInfo: '5 reviews',
    badge: 'New',
    content:
      'Dependable mechanic who does great work. They showed up on time, looked at the problem, and gave a clear description before they started. The fix was done quickly and well. I would definitely get in touch with them again.',
  },
  {
    id: 'review-4',
    author: 'Bella Smith Faye',
    rating: 5,
    date: 'a day ago',
    badge: 'New',
    content:
      'The electrician did a great job putting in our new lights. The team was friendly and professional, and they did the work carefully.',
  },
];
