import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, MessageSquare, ThumbsUp, Eye, EyeOff } from 'lucide-react';

type Language = 'ru' | 'en' | 'uz';
type ReviewStatus = 'published' | 'hidden' | 'pending';

interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  status: ReviewStatus;
  isOwn?: boolean;
}

interface ReviewsSectionProps {
  language?: Language;
  isAuthenticated?: boolean;
  onSubmitReview?: (review: { rating: number; text: string }) => void;
}

export default function ReviewsSection({ 
  language = 'ru', 
  isAuthenticated = false,
  onSubmitReview 
}: ReviewsSectionProps) {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);
  const [showOwnReviews, setShowOwnReviews] = useState(false);

  const translations = {
    ru: {
      title: 'Отзывы пользователей',
      writeReview: 'Написать отзыв',
      rating: 'Оценка',
      reviewText: 'Ваш отзыв',
      submit: 'Отправить',
      loginRequired: 'Войдите, чтобы оставить отзыв',
      myReviews: 'Мои отзывы',
      allReviews: 'Все отзывы',
      published: 'Опубликован',
      hidden: 'Скрыт',
      pending: 'На модерации',
      noReviews: 'Отзывов пока нет',
      placeholder: 'Поделитесь своим мнением...'
    },
    en: {
      title: 'User Reviews',
      writeReview: 'Write a Review',
      rating: 'Rating',
      reviewText: 'Your Review',
      submit: 'Submit',
      loginRequired: 'Login to leave a review',
      myReviews: 'My Reviews',
      allReviews: 'All Reviews',
      published: 'Published',
      hidden: 'Hidden',
      pending: 'Under Review',
      noReviews: 'No reviews yet',
      placeholder: 'Share your opinion...'
    },
    uz: {
      title: 'Foydalanuvchi sharhlari',
      writeReview: 'Sharh yozish',
      rating: 'Baho',
      reviewText: 'Sizning sharhingiz',
      submit: 'Yuborish',
      loginRequired: 'Sharh qoldirish uchun kiring',
      myReviews: 'Mening sharhlarim',
      allReviews: 'Barcha sharhlar',
      published: 'Nashr qilingan',
      hidden: 'Yashirin',
      pending: 'Koʻrib chiqilmoqda',
      noReviews: 'Hali sharhlar yoʻq',
      placeholder: 'Fikringizni bildiring...'
    }
  };

  const t = translations[language];

  // TODO: Remove mock data - replace with real reviews from API
  const mockReviews: Review[] = [
    {
      id: '1',
      author: 'Иван Петров',
      rating: 5,
      text: 'Отличный сервис! Быстрое подключение и стабильная связь.',
      date: '2024-01-15',
      status: 'published'
    },
    {
      id: '2', 
      author: 'John Smith',
      rating: 4,
      text: 'Great connectivity in remote areas. Highly recommend!',
      date: '2024-01-12',
      status: 'published'
    },
    {
      id: '3',
      author: 'Али Каримов',
      rating: 2,
      text: 'Плохое качество связи, не соответствует обещаниям.',
      date: '2024-01-10',
      status: 'hidden',
      isOwn: true
    },
    {
      id: '4',
      author: 'Мария Сидорова',
      rating: 5,
      text: 'Полностью довольна сервисом!',
      date: '2024-01-08',
      status: 'pending',
      isOwn: true
    }
  ];

  const displayedReviews = showOwnReviews 
    ? mockReviews.filter(r => r.isOwn)
    : mockReviews.filter(r => r.status === 'published');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || !reviewText.trim()) return;
    
    const reviewData = { rating, text: reviewText };
    console.log('Review submitted:', reviewData);
    onSubmitReview?.(reviewData);
    
    // Reset form
    setRating(0);
    setReviewText('');
  };

  const renderStars = (currentRating: number, interactive = false) => {
    return Array.from({ length: 5 }, (_, i) => {
      const starValue = i + 1;
      const isActive = starValue <= (interactive ? (hoveredStar || rating) : currentRating);
      
      return (
        <Star
          key={i}
          className={`w-5 h-5 cursor-pointer transition-colors ${
            isActive ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
          }`}
          onClick={interactive ? () => setRating(starValue) : undefined}
          onMouseEnter={interactive ? () => setHoveredStar(starValue) : undefined}
          onMouseLeave={interactive ? () => setHoveredStar(0) : undefined}
          data-testid={interactive ? `star-${starValue}` : undefined}
        />
      );
    });
  };

  const getStatusBadge = (status: ReviewStatus) => {
    const config = {
      published: { variant: 'default' as const, icon: <ThumbsUp className="w-3 h-3" />, text: t.published },
      hidden: { variant: 'secondary' as const, icon: <EyeOff className="w-3 h-3" />, text: t.hidden },
      pending: { variant: 'secondary' as const, icon: <Eye className="w-3 h-3" />, text: t.pending }
    };
    
    const { variant, icon, text } = config[status];
    
    return (
      <Badge variant={variant} className="gap-1">
        {icon}
        {text}
      </Badge>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Review Form */}
      {isAuthenticated ? (
        <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-space flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>{t.writeReview}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>{t.rating}</Label>
                <div className="flex space-x-1" data-testid="rating-input">
                  {renderStars(rating, true)}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="review-text">{t.reviewText}</Label>
                <Textarea
                  id="review-text"
                  placeholder={t.placeholder}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="border-border/50 hover-elevate min-h-[100px]"
                  data-testid="textarea-review"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={!rating || !reviewText.trim()}
                data-testid="button-submit-review"
              >
                {t.submit}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center space-y-4">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">{t.loginRequired}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-space font-bold">{t.title}</h2>
          
          {isAuthenticated && (
            <div className="flex space-x-2">
              <Button 
                variant={!showOwnReviews ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setShowOwnReviews(false)}
                data-testid="button-all-reviews"
              >
                {t.allReviews}
              </Button>
              <Button 
                variant={showOwnReviews ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setShowOwnReviews(true)}
                data-testid="button-my-reviews"
              >
                {t.myReviews}
              </Button>
            </div>
          )}
        </div>

        {displayedReviews.length === 0 ? (
          <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
            <CardContent className="flex items-center justify-center py-12">
              <div className="text-center space-y-2">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">{t.noReviews}</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {displayedReviews.map((review) => (
              <Card key={review.id} className="border-border/50 bg-card/95 backdrop-blur-sm hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {review.author.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{review.author}</div>
                        <div className="text-sm text-muted-foreground">{review.date}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {review.isOwn && getStatusBadge(review.status)}
                      <div className="flex space-x-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-foreground leading-relaxed">{review.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}