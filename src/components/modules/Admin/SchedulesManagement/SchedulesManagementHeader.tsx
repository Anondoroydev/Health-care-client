"use client";

import ManagementPageHeader from "@/components/shared/ManagementPageHeader";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ScheduleFormDialog from "./ScheduleFormDialog";
import { Button } from "@/components/ui/button";

const SchedulesManagementHeader = () => {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSuccess = () => {
    router.refresh();
    window.requestAnimationFrame(() => router.refresh());
  };

  //force remount to reset state of form
  const [dialogKey, setDialogKey] = useState(0);

  const handleOpenDialog = () => {
    setDialogKey((prev) => prev + 1); // Force remount
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  return (
    <>
      <ScheduleFormDialog
        key={dialogKey}
        open={isDialogOpen}
        onClose={handleCloseDialog}
        onSuccess={handleSuccess}
      />

      <ManagementPageHeader
        title="Schedules Management"
        description="Create and manage appointment schedules"
      >
        <div className="ml-auto flex items-center gap-2">
          <Button type="button" onClick={handleOpenDialog}>
            <Plus className="mr-2 h-4 w-4" />Create Schedule
          </Button>
        </div>
      </ManagementPageHeader>
    </>
  );
};

export default SchedulesManagementHeader;
