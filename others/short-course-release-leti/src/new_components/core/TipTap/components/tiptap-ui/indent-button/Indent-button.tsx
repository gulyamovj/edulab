// --- UI Primitives ---
import { Button } from '@/new_components/core/TipTap/components/tiptap-ui-primitive/button'
import { useTiptapEditor } from '@/new_components/core/TipTap/hooks/use-tiptap-editor'
import { ArrowRightToLine } from 'lucide-react'

export function IndentButton() {
  const editor = useTiptapEditor()
  return (
    <Button
      type='button'
      data-style='ghost'
      role='button'
      tabIndex={-1}
      tooltip='Indent'
      onClick={editor?.commands?.indent}
      aria-label='Add indentation'
      title='Add indentation'
    >
      <ArrowRightToLine size={14} />
    </Button>
  )
}
