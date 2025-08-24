import { ResponsiveDialog } from "@/components/responsive-dialog";
import { AgentForm } from "./agent-form";
import { AgentGetOne } from "../../types";

interface NewAgentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    initialValues: AgentGetOne;
}

export const UpdatedAgentDialog = ({open, onOpenChange, initialValues}:NewAgentDialogProps) => {
    return(
        <ResponsiveDialog title="Edit Agent" description="Edit agent details"  open={open} onOpenChange={onOpenChange}>
            <AgentForm initialValues={initialValues} onSuccess={() => onOpenChange(false)} onCancel={() => onOpenChange(false)} />
        </ResponsiveDialog>
    )
}