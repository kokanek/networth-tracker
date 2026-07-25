import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useSnapshotStore } from '@/stores/snapshotStore';
import { useUserStore } from '@/stores/userStore';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import type { DashboardOutletContext } from '@/components/layout/AppShell';
import { NetWorthChart } from '@/components/chart/NetWorthChart';
import { SnapshotDetail } from '@/components/snapshot/SnapshotDetail';
import { SnapshotForm } from '@/components/snapshot/SnapshotForm';

export function Dashboard() {
  const { activeUser } = useUserStore();
  const snapshotStore = useSnapshotStore();
  const { formState, setFormState } = useOutletContext<DashboardOutletContext>();
  const { open: showForm, edit: editMode } = formState;

  useEffect(() => {
    snapshotStore.fetch(activeUser);
  }, [activeUser]);

  const selectedSnapshot = snapshotStore.snapshots.find((s) => s._id === snapshotStore.selectedId) ?? null;

  const handleSave = async (date: string, assets: import('@/types').Asset[]) => {
    if (editMode && selectedSnapshot) {
      await snapshotStore.update(activeUser, selectedSnapshot._id, date, assets);
    } else {
      await snapshotStore.create(activeUser, date, assets);
    }
    setFormState({ open: false, edit: false });
  };

  const handleEdit = () => {
    setFormState({ open: true, edit: true });
  };

  const handleDelete = async () => {
    if (!selectedSnapshot) return;
    await snapshotStore.remove(activeUser, selectedSnapshot._id);
  };

  return (
    <DashboardLayout
      left={
        <NetWorthChart
          onSelect={() => {
            setFormState({ open: false, edit: false });
          }}
        />
      }
      right={
        showForm ? (
          <SnapshotForm
            snapshot={editMode ? selectedSnapshot : null}
            onSave={handleSave}
            onClose={() => {
              setFormState({ open: false, edit: false });
            }}
          />
        ) : (
          <SnapshotDetail onEdit={handleEdit} onDelete={handleDelete} />
        )
      }
    />
  );
}
