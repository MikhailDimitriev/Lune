import ReviewsList from "../ReviewsList/ReviewsList";

export const ReviewsSection = () => {
  return (
    <section className="custom-bg-gold inline-padding py-20 lg:py-28">
      <div className="flex flex-col items-center gap-6 text-dark">
        <p className="eyebrow">Reviews</p>

        <h2 className="mb-8 text-center">
          They shine with <span className="italic">Lune</span>
        </h2>

        <ReviewsList />
      </div>
    </section>
  );
};
