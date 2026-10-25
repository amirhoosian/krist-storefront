'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useLocale } from '@/components/providers/theme-locale-provider';

const ratings = [1, 2, 3, 4, 5];

export function ProductReviews() {
  const { locale } = useLocale();
  const isPersian = locale === 'fa';
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return <section className="product-detail__reviews" aria-labelledby="product-reviews-title">
    <div className="section-heading">
      <div><span className="eyebrow">{isPersian ? 'تجربه مشتریان' : 'Customer feedback'}</span><h2 id="product-reviews-title">{isPersian ? 'نظرات کاربران' : 'Customer reviews'}</h2></div>
      <p>{isPersian ? 'تجربه‌تان از این محصول را با ما به اشتراک بگذارید.' : 'Share your experience with this product.'}</p>
    </div>
    <div className="product-detail__reviews-grid">
      <article className="product-review-demo">
        <div className="product-review-demo__header"><strong>{isPersian ? 'نظر نمونه' : 'Demo review'}</strong><span>{isPersian ? 'نمونه نمایشی' : 'Display sample'}</span></div>
        <div className="product-review-demo__rating" role="img" aria-label={isPersian ? 'امتیاز نمونه نمایشی' : 'Demo review rating'}>★★★★★</div>
        <p>{isPersian ? 'این بازخورد نمونه فقط برای نمایش رابط کاربری این بخش است.' : 'This sample feedback is shown only to demonstrate this interface.'}</p>
      </article>
      <form className="product-review-form" onSubmit={submit}>
        <h3>{isPersian ? 'ثبت نظر' : 'Add a review'}</h3>
        <fieldset>
          <legend>{isPersian ? 'امتیاز شما' : 'Your rating'}</legend>
          <div className="product-review-rating">
            {ratings.map((value) => <span key={value} className="product-review-rating__item"><input className="product-review-rating__input" id={`review-rating-${value}`} type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} required={value === 1} /><label className="product-review-rating__label" htmlFor={`review-rating-${value}`} aria-label={`${value} / 5`}>★</label></span>)}
          </div>
        </fieldset>
        <div className="product-review-form__fields"><Input label={isPersian ? 'نام' : 'Name'} name="name" autoComplete="name" required /><Input label={isPersian ? 'ایمیل' : 'Email'} name="email" type="email" autoComplete="email" required /></div>
        <Textarea label={isPersian ? 'متن نظر' : 'Review'} name="review" rows={4} required />
        <div className="product-review-form__actions"><Button type="submit" size="md">{isPersian ? 'ارسال نظر' : 'Submit review'}</Button>{submitted && <p className="product-review-form__status" role="status">{isPersian ? 'پیش‌نمایش فرم تکمیل شد؛ اطلاعاتی ارسال نمی‌شود.' : 'Form preview complete; nothing was sent.'}</p>}</div>
      </form>
    </div>
  </section>;
}
