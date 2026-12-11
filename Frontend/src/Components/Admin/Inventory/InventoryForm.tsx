import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Button,
    Card,
    Input,
    Select,
    Textarea,
    useToast,
} from "../../UI";

import { useInventory } from "./Provider/InventoryProvider";

import type {
    InventoryCategory,
    InventoryFormData,
    InventoryStatus,
    InventoryUnit,
} from "./inventoryTypes";

const categories: InventoryCategory[] = [
    "Supplements",
    "Cleaning Supplies",
    "Gym Accessories",
    "First Aid",
    "Towels & Linens",
    "Beverages",
    "Other",
];

const units: InventoryUnit[] = [
    "Piece",
    "Box",
    "Bottle",
    "Pack",
    "Kg",
    "Liter",
];

const statuses: InventoryStatus[] = [
    "In Stock",
    "Low Stock",
    "Out of Stock",
    "Expired",
];

const suppliers = [
    "Muscle Nutrition Nepal",
    "CleanPro Suppliers",
    "FitGear Nepal",
    "HealthCare Suppliers",
    "Kathmandu Textile",
    "Himalayan Beverages",
];

export default function InventoryForm() {
    const navigate = useNavigate();
    const { itemId } = useParams();

    const {
        addInventoryItem,
        updateInventoryItem,
        getInventoryItem,
    } = useInventory();

    const { showToast } = useToast();

    const isEditMode = Boolean(itemId);

    const [formData, setFormData] =
        useState<InventoryFormData>({
            name: "",
            category: "Other",
            sku: "",
            quantity: 0,
            minimumStock: 0,
            unit: "Piece",
            unitCost: 0,
            supplier: "",
            purchaseDate: "",
            expiryDate: "",
            location: "",
            status: "In Stock",
            notes: "",
        });

    useEffect(() => {
        if (!itemId) return;

        const item = getInventoryItem(itemId);

        if (!item) {
            navigate("/admin/inventory");
            return;
        }

        setFormData({
            name: item.name,
            category: item.category,
            sku: item.sku,
            quantity: item.quantity,
            minimumStock: item.minimumStock,
            unit: item.unit,
            unitCost: item.unitCost,
            supplier: item.supplier,
            purchaseDate: item.purchaseDate,
            expiryDate: item.expiryDate ?? "",
            location: item.location,
            status: item.status,
            notes: item.notes,
        });
    }, [itemId, getInventoryItem, navigate]);

    const updateField = <
        K extends keyof InventoryFormData
    >(
        field: K,
        value: InventoryFormData[K]
    ) => {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        if (!formData.name.trim()) {
            showToast({
                title: "Validation error",
                message: "Please enter the inventory item name.",
                variant: "error",
            });
            return;
        }

        if (!formData.sku.trim()) {
            showToast({
                title: "Validation error",
                message: "Please enter the SKU.",
                variant: "error",
            });
            return;
        }

        if (!formData.purchaseDate) {
            showToast({
                title: "Validation error",
                message: "Please select the purchase date.",
                variant: "error",
            });
            return;
        }

        if (isEditMode && itemId) {
            updateInventoryItem(itemId, formData);

            showToast({
                title: "Inventory updated",
                message: `${formData.name} has been updated successfully.`,
                variant: "success",
            });
        } else {
            addInventoryItem(formData);

            showToast({
                title: "Inventory added",
                message: `${formData.name} has been added successfully.`,
                variant: "success",
            });
        }

        navigate("/admin/inventory");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    {isEditMode
                        ? "Edit Inventory Item"
                        : "Add Inventory Item"}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditMode
                        ? "Update inventory item information."
                        : "Add a new item to the gym inventory."}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >
                <Card className="p-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <Input
                            label="Item Name"
                            value={formData.name}
                            onChange={(event) =>
                                updateField("name", event.target.value)
                            }
                            placeholder="e.g. Whey Protein"
                            required
                        />

                        <Input
                            label="SKU"
                            value={formData.sku}
                            onChange={(event) =>
                                updateField("sku", event.target.value)
                            }
                            placeholder="e.g. SUP-WHEY-001"
                            required
                        />

                        <Select
                            label="Category"
                            value={formData.category}
                            onChange={(event) =>
                                updateField(
                                    "category",
                                    event.target.value as InventoryCategory
                                )
                            }
                            options={categories.map((item) => ({
                                label: item,
                                value: item,
                            }))}
                        />

                        <Select
                            label="Unit"
                            value={formData.unit}
                            onChange={(event) =>
                                updateField(
                                    "unit",
                                    event.target.value as InventoryUnit
                                )
                            }
                            options={units.map((item) => ({
                                label: item,
                                value: item,
                            }))}
                        />

                        <Input
                            label="Quantity"
                            type="number"
                            min="0"
                            value={formData.quantity}
                            onChange={(event) =>
                                updateField(
                                    "quantity",
                                    Number(event.target.value)
                                )
                            }
                        />

                        <Input
                            label="Minimum Stock"
                            type="number"
                            min="0"
                            value={formData.minimumStock}
                            onChange={(event) =>
                                updateField(
                                    "minimumStock",
                                    Number(event.target.value)
                                )
                            }
                        />

                        <Input
                            label="Unit Cost (NPR)"
                            type="number"
                            min="0"
                            value={formData.unitCost}
                            onChange={(event) =>
                                updateField(
                                    "unitCost",
                                    Number(event.target.value)
                                )
                            }
                        />

                        <Select
                            label="Status"
                            value={formData.status}
                            onChange={(event) =>
                                updateField(
                                    "status",
                                    event.target.value as InventoryStatus
                                )
                            }
                            options={statuses.map((item) => ({
                                label: item,
                                value: item,
                            }))}
                        />

                        <Select
                            label="Supplier"
                            value={formData.supplier}
                            onChange={(event) =>
                                updateField(
                                    "supplier",
                                    event.target.value
                                )
                            }
                            options={[
                                {
                                    label: "Select supplier",
                                    value: "",
                                },
                                ...suppliers.map((supplier) => ({
                                    label: supplier,
                                    value: supplier,
                                })),
                            ]}
                        />

                        <Input
                            label="Location"
                            value={formData.location}
                            onChange={(event) =>
                                updateField(
                                    "location",
                                    event.target.value
                                )
                            }
                            placeholder="e.g. Equipment Store"
                        />

                        <Input
                            label="Purchase Date"
                            type="date"
                            value={formData.purchaseDate}
                            onChange={(event) =>
                                updateField(
                                    "purchaseDate",
                                    event.target.value
                                )
                            }
                            required
                        />

                        <Input
                            label="Expiry Date"
                            type="date"
                            value={formData.expiryDate ?? ""}
                            onChange={(event) =>
                                updateField(
                                    "expiryDate",
                                    event.target.value
                                )
                            }
                        />
                    </div>
                </Card>

                <Card className="p-6">
                    <Textarea
                        label="Notes"
                        value={formData.notes}
                        onChange={(event) =>
                            updateField("notes", event.target.value)
                        }
                        placeholder="Add any additional notes..."
                        rows={4}
                    />
                </Card>

                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() =>
                            navigate("/admin/inventory")
                        }
                    >
                        Cancel
                    </Button>

                    <Button type="submit" variant="primary">
                        {isEditMode
                            ? "Update Inventory"
                            : "Add Inventory"}
                    </Button>
                </div>
            </form>
        </div>
    );
}