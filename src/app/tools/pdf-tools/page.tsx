import type { Metadata } from 'next';
import { getTool } from '@/config';
import { ToolShell } from '@/components/ToolShell';
import { PdfTools } from '@/components/tools/pdf-tools/PdfTools';
import { pageMetadata } from '@/lib/metadata';

const tool = getTool('pdf-tools');

export const metadata: Metadata = pageMetadata(
  tool.name,
  tool.description,
  '/tools/pdf-tools/',
  tool.blurb,
);

export default function Page() {
  return (
    <ToolShell id="pdf-tools">
      <PdfTools />
    </ToolShell>
  );
}
