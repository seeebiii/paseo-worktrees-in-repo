import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";
import { DEFAULT_FOLDER, normalizeFolder } from "./folder.ts";

export const placement = defineSettings({
  id: "placement",
  scope: "host",
  version: 1,
  schema: z.object({
    defaultFolder: z
      .string()
      .refine((v) => normalizeFolder(v) !== undefined, "Use a relative path inside the repository, without .. or .git")
      .default(DEFAULT_FOLDER),
  }),
});
