import { ArrowLeft, Edit } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Button,
    Card,
} from "../../UI";

import { useInventory } from "./Provider/InventoryProvider";

import InventoryCategoryBadge from "./InventoryCategoryBadge";
import InventoryStatusBadge from "./InventoryStatusBadge";

export default function InventoryDetails() {
    const navigate = useNavigate();
    const { itemId } = useParams();

    const { getInventoryItem } = useInventory();

    const item = itemId
        ? getInventoryItem(itemId)
        : undefined;

    if (!item) {
        return (
            <div className="space-y-4">
                <Button
                    variant="ghost"
                    onClick={() =>
                        navigate("/admin/inventory")
                    }
                >
                    <ArrowLeft size={17} />
                    Back to Inventory
                </Button>

                <Card className="p-10 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Inventory item not found
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        The requested inventory item does not exist.
                    </p>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Button
                        variant="ghost"
                        onClick={() =>
                            navigate("/admin/inventory")
                        }
                    >
                        <ArrowLeft size={17} />
                        Back to Inventory
                    </Button>

                    <h1 className="mt-3 text-2xl font-semibold text-gray-900">
                        {item.name}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {item.sku}
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={() =>
                        navigate(
                            `/admin/inventory/${item.id}/edit`
                        )
                    }
                >
                    <Edit size={17} />
                    Edit Item
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <Card className="p-6 lg:col-span-2">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Inventory Information
                    </h2>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <InfoItem
                            label="Item Name"
                            value={item.name}
                        />

                        <InfoItem
                            label="SKU"
                            value={item.sku}
                        />

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                Category
                            </p>

                            <div className="mt-2">
                                <InventoryCategoryBadge
                                    category={item.category}
                                />
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                Status
                            </p>

                            <div className="mt-2">
                                <InventoryStatusBadge
                                    status={item.status}
                                />
                            </div>
                        </div>

                        <InfoItem
                            label="Quantity"
                            value={`${item.quantity} ${item.unit}`}
                        />

                        <InfoItem
                            label="Minimum Stock"
                            value={`${item.minimumStock} ${item.unit}`}
                        />

                        <InfoItem
                            label="Unit Cost"
                            value={`NPR ${item.unitCost.toLocaleString(
                                "en-NP"
                            )}`}
                        />

                        <InfoItem
                            label="Total Stock Value"
                            value={`NPR ${(
                                item.quantity * item.unitCost
                            ).toLocaleString("en-NP")}`}
                        />

                        <InfoItem
                            label="Supplier"
                            value={item.supplier || "—"}
                        />

                        <InfoItem
                            label="Location"
                            value={item.location || "—"}
                        />

                        <InfoItem
                            label="Purchase Date"
                            value={item.purchaseDate || "—"}
                        />

                        <InfoItem
                            label="Expiry Date"
                            value={item.expiryDate || "—"}
                        />
                    </div>
                </Card>

                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Stock Summary
                    </h2>

                    <div className="mt-6 space-y-5">
                        <div>
                            <p className="text-sm text-gray-500">
                                Current Stock
                            </p>

                            <p className="mt-1 text-3xl font-semibold text-gray-900">
                                {item.quantity}
                            </p>

                            <p className="text-sm text-gray-500">
                                {item.unit}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Minimum Required
                            </p>

                            <p className="mt-1 text-xl font-semibold text-gray-900">
                                {item.minimumStock}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Stock Value
                            </p>

                            <p className="mt-1 text-xl font-semibold text-gray-900">
                                NPR{" "}
                                {(
                                    item.quantity * item.unitCost
                                ).toLocaleString("en-NP")}
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900">
                    Notes
                </h2>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {item.notes || "No notes available."}
                </p>
            </Card>
        </div>
    );
}

function InfoItem({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {label}
            </p>

            <p className="mt-1 text-sm font-medium text-gray-900">
                {value}
            </p>
        </div>
    );
}