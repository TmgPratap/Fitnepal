import { useState } from "react";
import {
    Button,
    Input,
    Select,
    Textarea,
    Checkbox,
    RadioGroup,
    Switch,
    Card,
    Badge,
    Avatar,
    Modal,
    Tabs,
    Spinner,
    Skeleton,
    EmptyState,
} from "../Components/UI";

export default function UIComponentShowcase() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("member");
    const [active, setActive] = useState(true);
    const [accepted, setAccepted] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <main className="min-h-screen bg-gray-50 p-6 md:p-10">
            <div className="mx-auto max-w-6xl space-y-8">

                {/* Header */}
                <header>
                    <Badge variant="success">Design System</Badge>
                    <h1 className="mt-3 text-3xl font-bold text-gray-900">
                        FitTrack Nepal UI Components
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Reusable components for the FitTrack Nepal application.
                    </p>
                </header>

                {/* Buttons */}
                <Card>
                    <h2 className="mb-4 text-lg font-semibold">Buttons</h2>
                    <div className="flex flex-wrap gap-3">
                        <Button variant="primary">Primary</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="ghost">Ghost</Button>
                        <Button variant="danger">Delete</Button>
                        <Button size="sm">Small</Button>
                        <Button size="lg">Large</Button>
                    </div>
                </Card>

                {/* Form controls */}
                <Card>
                    <h2 className="mb-4 text-lg font-semibold">Form Controls</h2>

                    <div className="grid gap-5 md:grid-cols-2">
                        <Input
                            label="Full Name"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <Select
                            label="Account Type"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            options={[
                                { label: "Member", value: "member" },
                                { label: "Trainer", value: "trainer" },
                                { label: "Administrator", value: "admin" },
                            ]}
                        />

                        <Textarea
                            label="Description"
                            placeholder="Write something..."
                            rows={3}
                        />
                    </div>

                    <div className="mt-6 space-y-4">
                        <Checkbox
                            label="I agree to the terms and conditions"
                            checked={accepted}
                            onChange={(e) => setAccepted(e.target.checked)}
                        />

                        <RadioGroup
                            name="accountRole"
                            value={role}
                            onChange={setRole}
                            options={[
                                { label: "Member", value: "member" },
                                { label: "Trainer", value: "trainer" },
                                { label: "Admin", value: "admin" },
                            ]}
                        />

                        <Switch
                            checked={active}
                            onChange={(e) => setActive(e.target.checked)}
                            label="Active account"
                        />
                    </div>
                </Card>

                {/* Badges and avatars */}
                <Card>
                    <h2 className="mb-4 text-lg font-semibold">Badges & Avatars</h2>
                    <div className="flex flex-wrap items-center gap-3">
                        <Badge variant="success">Active</Badge>
                        <Badge variant="warning">Pending</Badge>
                        <Badge variant="danger">Expired</Badge>
                        <Badge variant="info">Information</Badge>

                        <Avatar name="John Doe" />
                        <Avatar name="Sarah Smith" size="lg" />
                    </div>
                </Card>

                {/* Tabs */}
                <Card>
                    <h2 className="mb-4 text-lg font-semibold">Tabs</h2>

                    <Tabs
                        items={[
                            {
                                label: "Overview",
                                value: "overview",
                                content: <p>Welcome to the FitTrack overview.</p>,
                            },
                            {
                                label: "Members",
                                value: "members",
                                content: <p>Manage your gym members here.</p>,
                            },
                            {
                                label: "Reports",
                                value: "reports",
                                content: <p>View gym performance reports here.</p>,
                            },
                        ]}
                    />
                </Card>

                {/* Loading states */}
                <Card>
                    <h2 className="mb-4 text-lg font-semibold">Loading States</h2>
                    <div className="flex items-center gap-5">
                        <Spinner />
                        <div className="grid grid-cols-3 gap-3 w-full">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    </div>
                </Card>

                {/* Empty state */}
                <Card>
                    <EmptyState
                        title="No members found"
                        description="Members will appear here once they are added."
                    />
                </Card>

                {/* Modal */}
                <Card>
                    <h2 className="mb-4 text-lg font-semibold">Modal</h2>
                    <Button onClick={() => setModalOpen(true)}>
                        Open Modal
                    </Button>

                    <Modal
                        open={modalOpen}
                        onClose={() => setModalOpen(false)}
                        title="Add New Member"
                    >
                        <p className="text-sm text-gray-600">
                            This is a sample modal for the FitTrack application.
                        </p>

                        <div className="mt-5 flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setModalOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button onClick={() => setModalOpen(false)}>
                                Confirm
                            </Button>
                        </div>
                    </Modal>
                </Card>

            </div>
        </main>
    );
}