import { reviews } from "../../model/reviewsData";
import { ReviewsItem } from "../ReviewsItem";

const ReviewsList = () => {
  return (
    <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {reviews.map((review) => (
        <ReviewsItem key={review.name} {...review} />
      ))}
    </div>
  );
};

export default ReviewsList;
