import { CmsEditor } from "@/components/cms-editor";
export const dynamic = "force-dynamic";
export default async function EditorPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return <CmsEditor error={params.error} />;
}
