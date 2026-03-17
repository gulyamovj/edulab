import { Extension } from '@tiptap/core'

export default Extension.create({
  addKeyboardShortcuts() {
    return {
      Tab: () => {
        this.editor.chain().focus().insertContent('\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0').run()
        return true
      },
    }
  },
})
