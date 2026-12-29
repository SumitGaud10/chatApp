import { Monitor, Moon, Sun } from "lucide-react";

import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

type SettingsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  userEmail: string;
};

const themeOptions = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

function SettingsDialog({
  open,
  onOpenChange,
  userName,
  userEmail,
}: SettingsDialogProps) {
  const { theme, setTheme } = useTheme();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Manage your appearance and view your profile details.
          </DialogDescription>
        </DialogHeader>

        <section aria-labelledby="appearance-heading" className="space-y-3">
          <div>
            <h2 id="appearance-heading" className="text-sm font-medium">
              Appearance
            </h2>
            <p className="text-sm text-muted-foreground">
              Choose how ChatApp looks on this device.
            </p>
          </div>
          <div aria-label="Theme" className="grid grid-cols-3 gap-2">
            {themeOptions.map(({ value, label, icon: Icon }) => (
              <Button
                key={value}
                type="button"
                variant={theme === value ? "secondary" : "outline"}
                aria-pressed={theme === value}
                className="h-auto flex-col gap-2 py-3"
                onClick={() => setTheme(value)}
              >
                <Icon aria-hidden="true" />
                {label}
              </Button>
            ))}
          </div>
        </section>

        <section aria-labelledby="profile-heading" className="space-y-3">
          <div>
            <h2 id="profile-heading" className="text-sm font-medium">
              Profile
            </h2>
            <p className="text-sm text-muted-foreground">
              Profile details from your signed-in account.
            </p>
          </div>
          <dl className="space-y-3 rounded-lg border bg-muted/30 p-3 text-sm">
            <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3">
              <dt className="text-muted-foreground">Name</dt>
              <dd className="truncate font-medium">{userName}</dd>
            </div>
            <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="truncate font-medium">
                {userEmail || "Not available"}
              </dd>
            </div>
          </dl>
        </section>
      </DialogContent>
    </Dialog>
  );
}

export default SettingsDialog;
