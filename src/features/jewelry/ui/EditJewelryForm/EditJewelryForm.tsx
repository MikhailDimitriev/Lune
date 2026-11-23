import { editJewelryAction } from "~/features/jewelry";
import type { JewelryFormInitialValues } from "../../model/types";
import { JewelryForm } from "../JewelryForm";

interface EditJewelryFormProps {
  id: number;
  initialValues: JewelryFormInitialValues;
}

export function EditJewelryForm({ id, initialValues }: EditJewelryFormProps) {
  return (
    <JewelryForm
      action={editJewelryAction.bind(null, id)}
      initialValues={initialValues}
      submitLabel="Save Changes"
      pendingLabel="Saving..."
      requireImage={false}
    />
  );
}
