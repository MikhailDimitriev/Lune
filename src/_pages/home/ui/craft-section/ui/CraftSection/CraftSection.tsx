import CraftList from "../CraftList/CraftList";

export const CraftSection = () => {
  return (
    <section className="bg-dark inline-padding py-20 lg:py-24">
      <div className="custom-text-gold flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">Crafted with love</p>
          <h2>
            Made to be <span className="italic">treasured</span>
          </h2>
        </div>

        <CraftList />
      </div>
    </section>
  );
};
