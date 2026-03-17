import {
  REGEX_INLINE_MATH_DOLLARS,
  insertMathCmd,
  makeInlineMathInputRule,
  mathBackspaceCmd,
  mathPlugin,
} from '@benrbray/prosemirror-math'
import { Node, mergeAttributes } from '@tiptap/core'
import { chainCommands, deleteSelection, joinBackward, selectNodeBackward } from 'prosemirror-commands'
import { inputRules } from 'prosemirror-inputrules'
import { keymap } from 'prosemirror-keymap'

export const MathExtension = Node.create({
  name: 'math_inline',
  group: 'inline math',
  content: 'text*', // important!
  inline: true, // important!
  atom: true, // important!

  parseHTML() {
    return [
      {
        tag: 'math-inline', // important!
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['math-inline', mergeAttributes({ class: 'math-node' }, HTMLAttributes), 0]
  },

  addProseMirrorPlugins() {
    const inputRulePlugin = inputRules({
      rules: [makeInlineMathInputRule(REGEX_INLINE_MATH_DOLLARS, this.type)],
    })
    const keymapPlugin = keymap({
      'Mod-Space': insertMathCmd(this.type),
      // modify the default keymap chain for backspace
      Backspace: chainCommands(deleteSelection, mathBackspaceCmd, joinBackward, selectNodeBackward),
    })

    return [mathPlugin, inputRulePlugin, keymapPlugin]
  },

  // addInputRules() {
  //   return [
  //     new InputRule({
  //       find: REGEX_INLINE_MATH_DOLLARS,
  //       handler: ({ state, range, match }) => {
  //         console.log('state', state)

  //         const getAttributes = undefined
  //         const nodeType = this.type
  //         const start = range.from
  //         const end = range.to
  //         const $start = state.doc.resolve(start)
  //         const index = $start.index()
  //         const $end = state.doc.resolve(end)
  //         // get attrs
  //         const attributes = callOrReturn(getAttributes, undefined, match) || {}
  //         // check if replacement valid
  //         if (!$start.parent.canReplaceWith(index, $end.index(), nodeType)) {
  //           return null
  //         }
  //         // perform replacement
  //         return state.tr.replaceRangeWith(start, end, nodeType.create(attributes, nodeType.schema.text(match[1])))
  //       },
  //     }),
  //   ]
  // },
})
