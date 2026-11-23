import { deleteJewelryAction } from "~/features/jewelry";
import { DeleteJewelryForm } from "./DeleteJewelryForm";

interface DeleteJewelryButtonProps {
  id: number;
  name: string;
}

export function DeleteJewelryButton({ id, name }: DeleteJewelryButtonProps) {
  return (
    <DeleteJewelryForm
      action={deleteJewelryAction.bind(null, id)}
      name={name}
    />
  );
}
