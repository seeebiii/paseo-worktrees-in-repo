import { useState } from "react";
import { Text } from "react-native";
import { useSettings, type PluginSurfaceProps, type SettingsState } from "@getpaseo/plugin/client";
import { SettingsAction, SettingsCard, SettingsInput, SettingsSection } from "@getpaseo/plugin/client/ui";
import { placement } from "../shared/settings.ts";

type Ready = Extract<SettingsState<typeof placement.schema>, { status: "ready" }>;

function FolderEditor({ settings }: { settings: Ready }) {
  const [draft, setDraft] = useState({ folder: settings.values.defaultFolder, revision: settings.revision });
  return (
    <SettingsCard>
      <SettingsInput
        label="Default folder"
        hint="Relative to the repository root. A repository's paseo.json worktree.defaultFolder overrides this."
        initialValue={draft.folder}
        placeholder=".worktrees"
        onChangeText={(folder) => setDraft((d) => ({ ...d, folder }))}
        disabled={settings.saving}
        error={settings.saveError ?? undefined}
      />
      <SettingsAction
        label="Applies to new worktrees only"
        actionLabel="Save"
        disabled={settings.saving || draft.folder === settings.values.defaultFolder}
        onPress={() => settings.save({ defaultFolder: draft.folder }, draft.revision)}
      />
    </SettingsCard>
  );
}

export function PlacementSettings({ theme }: PluginSurfaceProps) {
  const settings = useSettings(placement);
  return (
    <SettingsSection title="Worktree folder">
      {settings.status === "ready" ? (
        <FolderEditor key={settings.revision} settings={settings} />
      ) : (
        <Text style={{ color: theme.colors.foreground }}>
          {settings.status === "loading" ? "Loading…" : `Settings unavailable: ${String(settings.error)}`}
        </Text>
      )}
    </SettingsSection>
  );
}
