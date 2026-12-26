import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export type CmsDocument = {
  text: Record<string, string>;
  media: Record<string, string>;
  updatedAt: string;
};

const emptyDocument = (): CmsDocument => ({ text: {}, media: {}, updatedAt: new Date().toISOString() });
const storageDirectory = process.env.CMS_DATA_DIR || "/data/cms";

async function readDocument(filename: string): Promise<CmsDocument> {
  try {
    const parsed: unknown = JSON.parse(await readFile(path.join(storageDirectory, filename), "utf8"));
    if (!parsed || typeof parsed !== "object") return emptyDocument();
    const value = parsed as Partial<CmsDocument>;
    return {
      text: value.text && typeof value.text === "object" ? value.text : {},
      media: value.media && typeof value.media === "object" ? value.media : {},
      updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : new Date().toISOString(),
    };
  } catch {
    return emptyDocument();
  }
}

async function writeDocument(filename: string, value: CmsDocument): Promise<void> {
  await mkdir(storageDirectory, { recursive: true });
  const temporary = path.join(storageDirectory, filename + "." + crypto.randomUUID() + ".tmp");
  await writeFile(temporary, JSON.stringify(value, null, 2), { encoding: "utf8", mode: 0o600 });
  await rename(temporary, path.join(storageDirectory, filename));
}

export const getPublished = () => readDocument("published.json");
export const getDraft = () => readDocument("draft.json");

export async function saveDraft(value: CmsDocument): Promise<void> {
  await writeDocument("draft.json", { ...value, updatedAt: new Date().toISOString() });
}

export async function publishDraft(): Promise<CmsDocument> {
  const draft = await getDraft();
  const published = { ...draft, updatedAt: new Date().toISOString() };
  await writeDocument("published.json", published);
  return published;
}
