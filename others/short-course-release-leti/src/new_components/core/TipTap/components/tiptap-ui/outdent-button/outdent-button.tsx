// --- UI Primitives ---
import { Button } from '@/new_components/core/TipTap/components/tiptap-ui-primitive/button'
import { useTiptapEditor } from '@/new_components/core/TipTap/hooks/use-tiptap-editor'
import { ArrowLeftFromLine } from 'lucide-react'

export function OutdentButton() {
  const editor = useTiptapEditor()
  return (
    <Button
      type='button'
      data-style='ghost'
      role='button'
      tabIndex={-1}
      tooltip='Outdent'
      onClick={editor?.commands?.outdent}
      aria-label='Remove indentation'
      title='Remove indentation'
    >
      <ArrowLeftFromLine size={14} />
    </Button>
  )
}
