import { Badge } from "../../UI";
import type { InventoryStatus } from "./inventoryTypes";

interface InventoryStatusBadgeProps {
    status: InventoryStatus;
}

const variants = {
    "In Stock": "success",
    "Low Stock": "warning",
    "Out of Stock": "danger",
    Expired: "danger",
} as const;

export default function InventoryStatusBadge({
    status,
}: InventoryStatusBadgeProps) {
    return (
        <Badge variant={variants[status]}>
            {status}
        </Badge>
    );
}