import type { PluginClientContext } from "@getpaseo/plugin/client";
import { PlacementSettings } from "./client/placement-settings.tsx";

export default function contribute(client: PluginClientContext) {
  client.addSettingsScreen({ id: "placement", title: "Placement", icon: "FolderTree", Component: PlacementSettings });
  return () => {};
}
