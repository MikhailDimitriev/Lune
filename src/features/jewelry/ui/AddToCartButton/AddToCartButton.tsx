interface AddToCartButtonProps {
  isLoggedIn: boolean;
}

export function AddToCartButton({ isLoggedIn }: AddToCartButtonProps) {
  if (!isLoggedIn) {
    return null;
  }

  return (
    <button
      type="button"
      className="flex-1 px-3 py-2 rounded border border-gray-200 bg-dark text-white text-sm font-medium hover:opacity-85 transition disabled:opacity-50 disabled:pointer-events-none"
    >
      Add to cart
    </button>
  );
}
