import { Badge } from "../../UI";
import type { InventoryCategory } from "./inventoryTypes";

interface InventoryCategoryBadgeProps {
    category: InventoryCategory;
}

const variants: Record<
    InventoryCategory,
    "success" | "info" | "warning" | "danger"
> = {
    Supplements: "success",
    "Cleaning Supplies": "info",
    "Gym Accessories": "warning",
    "First Aid": "danger",
    "Towels & Linens": "info",
    Beverages: "info",
    Other: "info",
};

export default function InventoryCategoryBadge({
    category,
}: InventoryCategoryBadgeProps) {
    return (
        <Badge variant={variants[category]}>
            {category}
        </Badge>
    );
}