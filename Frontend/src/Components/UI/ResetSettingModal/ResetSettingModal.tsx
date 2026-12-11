import { RotateCcw, Trash2 } from "lucide-react";

import { Button } from "../Button";
import { Modal } from "../Modal";

interface ResetSettingModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    itemName?: string;
    itemType?: string;
    description?: string;
    confirmText?: string;
}

export default function ResetSettingModal({
    open,
    onClose,
    onConfirm,
    itemName,
    itemType = "item",
    description,
    confirmText,
}: ResetSettingModalProps) {
    const defaultDescription = `This ${itemType.toLowerCase()} will be permanently removed from your gym management system.`;

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={`Reset ${itemType}`}
            description={`Are you sure you want to reset this ${itemType.toLowerCase()}?`}
            size="sm"
            footer={
                <>
                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={onConfirm}
                        className="bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
                    >
                        <Trash2 size={16} />
                        {confirmText ?? `Reset ${itemType}`}
                    </Button>
                </>
            }
        >
            <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                    {/* <Trash2 size={20} /> */}
                    <RotateCcw size={20} />
                </div>

                <div>
                    <p className="text-sm font-medium text-gray-900">
                        {itemName
                            ? `You are about to reset "${itemName}".`
                            : "This action cannot be undone."}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                        {description ?? defaultDescription}
                    </p>
                </div>
            </div>
        </Modal>
    );
}