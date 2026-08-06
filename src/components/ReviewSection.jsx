import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { FaStar, FaTrash } from 'react-icons/fa';
import { deleteReview, saveReview } from '../redux/reviewSlice';
import { useAuth } from '../hhh/useAuth';

export default function ReviewSection({ propertyId, reviews }) {
  const { user, isAuthenticated } = useAuth();
  const dispatch = useDispatch();
  const ownReview = reviews.find((review) => review.userId === user?.id);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    values: { rating: ownReview?.rating || 5, comment: ownReview?.comment || '' },
  });

  const onSubmit = async (values) => {
    await dispatch(saveReview({
      existingId: ownReview?.id,
      review: { propertyId, userId: user.id, userName: user.name, rating: Number(values.rating), comment: values.comment },
    })).unwrap();
    toast.success(ownReview ? 'Review updated' : 'Review added');
  };

  const remove = async () => {
    await dispatch(deleteReview(ownReview.id)).unwrap();
    toast.success('Review deleted');
    reset({ rating: 5, comment: '' });
  };

  return (
    <section className="grid gap-4">
      <h2 className="text-2xl font-black">Reviews</h2>
      {isAuthenticated && (
        <form className="card grid gap-3 p-5" onSubmit={handleSubmit(onSubmit)}>
          <select className="input" {...register('rating', { required: true })}>
            {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} Stars</option>)}
          </select>
          <textarea className="input min-h-24" placeholder="Share your review" {...register('comment', { required: 'Review is required' })} />
          {errors.comment && <p className="text-sm text-rose-500">{errors.comment.message}</p>}
          <div className="flex gap-2">
            <button className="btn btn-primary" disabled={isSubmitting}>{ownReview ? 'Update Review' : 'Add Review'}</button>
            {ownReview && <button type="button" className="btn btn-muted" onClick={remove}><FaTrash /> Delete</button>}
          </div>
        </form>
      )}
      <div className="grid gap-3">
        {reviews.map((review) => (
          <div className="card p-4" key={review.id}>
            <div className="flex items-center justify-between">
              <strong>{review.userName}</strong>
              <span className="flex items-center gap-1 text-amber-500"><FaStar /> {review.rating}</span>
            </div>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{review.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
