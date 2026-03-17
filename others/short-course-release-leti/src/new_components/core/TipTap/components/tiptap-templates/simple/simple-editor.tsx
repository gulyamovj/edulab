import { Editor, EditorContent, EditorContext, EditorOptions, useEditor } from '@tiptap/react'

// --- Tiptap Core Extensions ---
import { StarterKit } from '@tiptap/starter-kit'
import { Image as ImageExtension } from '@tiptap/extension-image'
import { TaskItem } from '@tiptap/extension-task-item'
import { TaskList } from '@tiptap/extension-task-list'
import { TextAlign } from '@tiptap/extension-text-align'
import { Typography } from '@tiptap/extension-typography'
import { Highlight } from '@tiptap/extension-highlight'
import { Subscript } from '@tiptap/extension-subscript'
import { Superscript } from '@tiptap/extension-superscript'
import { Underline } from '@tiptap/extension-underline'

// --- Custom Extensions ---
import { Link } from '@/new_components/core/TipTap/components/tiptap-extension/link-extension'
import { Selection } from '@/new_components/core/TipTap/components/tiptap-extension/selection-extension'
import { TrailingNode } from '@/new_components/core/TipTap/components/tiptap-extension/trailing-node-extension'
import { mathSerializer } from '@benrbray/prosemirror-math'
import { MathExtension } from '../../tiptap-extension/math/MathExtension'

// --- UI Primitives ---
import { Button } from '@/new_components/core/TipTap/components/tiptap-ui-primitive/button'
import { Spacer } from '@/new_components/core/TipTap/components/tiptap-ui-primitive/spacer'
import {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
} from '@/new_components/core/TipTap/components/tiptap-ui-primitive/toolbar'

// --- Tiptap Node ---
import { ImageUploadNode } from '@/new_components/core/TipTap/components/tiptap-node/image-upload-node/image-upload-node-extension'
import '@/new_components/core/TipTap/components/tiptap-node/code-block-node/code-block-node.css'
import '@/new_components/core/TipTap/components/tiptap-node/list-node/list-node.css'
import '@/new_components/core/TipTap/components/tiptap-node/image-node/image-node.css'
import '@/new_components/core/TipTap/components/tiptap-node/paragraph-node/paragraph-node.css'

// --- Tiptap UI ---
import { HeadingDropdownMenu } from '@/new_components/core/TipTap/components/tiptap-ui/heading-dropdown-menu'
import { ImageUploadButton } from '@/new_components/core/TipTap/components/tiptap-ui/image-upload-button'
import { ListDropdownMenu } from '@/new_components/core/TipTap/components/tiptap-ui/list-dropdown-menu'
import { BlockquoteButton } from '@/new_components/core/TipTap/components/tiptap-ui/blockquote-button'
import { CodeBlockButton } from '@/new_components/core/TipTap/components/tiptap-ui/code-block-button'
import {
  ColorHighlightPopover,
  ColorHighlightPopoverContent,
  ColorHighlightPopoverButton,
} from '@/new_components/core/TipTap/components/tiptap-ui/color-highlight-popover'
import { LinkPopover, LinkContent, LinkButton } from '@/new_components/core/TipTap/components/tiptap-ui/link-popover'
import { MarkButton } from '@/new_components/core/TipTap/components/tiptap-ui/mark-button'
import { TextAlignButton } from '@/new_components/core/TipTap/components/tiptap-ui/text-align-button'
import { UndoRedoButton } from '@/new_components/core/TipTap/components/tiptap-ui/undo-redo-button'
import { IndentButton } from '@/new_components/core/TipTap/components/tiptap-ui/indent-button'
import { OutdentButton } from '@/new_components/core/TipTap/components/tiptap-ui/outdent-button'

// --- Icons ---
import { ArrowLeftIcon } from '@/new_components/core/TipTap/components/tiptap-icons/arrow-left-icon'
import { HighlighterIcon } from '@/new_components/core/TipTap/components/tiptap-icons/highlighter-icon'
import { LinkIcon } from '@/new_components/core/TipTap/components/tiptap-icons/link-icon'

// --- Hooks ---
import { useMobile } from '@/new_components/core/TipTap/hooks/use-mobile'

// --- Components ---

// --- Lib ---
import { handleImageUpload, MAX_FILE_SIZE } from '@/new_components/core/TipTap/lib/tiptap-utils'

// --- Styles ---
import '@benrbray/prosemirror-math/dist/prosemirror-math.css'
import 'katex/dist/katex.min.css'
import '@/new_components/core/TipTap/components/tiptap-templates/simple/simple-editor.css'

import content from '@/new_components/core/TipTap/components/tiptap-templates/simple/data/content.json'
import { FieldError } from 'react-hook-form'
import { path } from 'ramda'
import { cn, handleUploadFile } from '@/utils'
import { ImageResize } from '@/new_components/core/TipTap/components/tiptap-extension/image-resize/image'
import TabExtension from '@/new_components/core/TipTap/components/tiptap-extension/tabulation'
import IndentExtension from '@/new_components/core/TipTap/components/tiptap-extension/indentation'
import { Move } from 'lucide-react'
import { forwardRef, useEffect, useRef, useState } from 'react'
import { Label, LabelProps } from '@new_components'

const MainToolbarContent = ({
  onHighlighterClick,
  onLinkClick,
  isMobile,
}: {
  onHighlighterClick: () => void
  onLinkClick: () => void
  isMobile: boolean
}) => {
  return (
    <>
      <ToolbarGroup>
        <UndoRedoButton action='undo' />
        <UndoRedoButton action='redo' />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <HeadingDropdownMenu levels={[1, 2, 3, 4]} />
        <ListDropdownMenu types={['bulletList', 'orderedList', 'taskList']} />
        <BlockquoteButton />
        <CodeBlockButton />
      </ToolbarGroup>

      <ToolbarGroup>
        <OutdentButton />
        <IndentButton />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type='bold' />
        <MarkButton type='italic' />
        <MarkButton type='strike' />
        <MarkButton type='code' />
        <MarkButton type='underline' />
        {!isMobile ? <ColorHighlightPopover /> : <ColorHighlightPopoverButton onClick={onHighlighterClick} />}
        {!isMobile ? <LinkPopover /> : <LinkButton onClick={onLinkClick} />}
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type='superscript' />
        <MarkButton type='subscript' />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <TextAlignButton align='left' />
        <TextAlignButton align='center' />
        <TextAlignButton align='right' />
        <TextAlignButton align='justify' />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <ImageUploadButton text='Add' />
      </ToolbarGroup>

      <Spacer />

      {isMobile && <ToolbarSeparator />}
    </>
  )
}

const MobileToolbarContent = ({ type, onBack }: { type: 'highlighter' | 'link'; onBack: () => void }) => (
  <>
    <ToolbarGroup>
      <Button data-style='ghost' onClick={onBack}>
        <ArrowLeftIcon className='tiptap-button-icon' />
        {type === 'highlighter' ? (
          <HighlighterIcon className='tiptap-button-icon' />
        ) : (
          <LinkIcon className='tiptap-button-icon' />
        )}
      </Button>
    </ToolbarGroup>

    <ToolbarSeparator />

    {type === 'highlighter' ? <ColorHighlightPopoverContent /> : <LinkContent />}
  </>
)

type Props = {
  error?: FieldError
  label?: string
  required?: boolean
  value?: string
  style?: React.CSSProperties
  contentStyle?: React.CSSProperties
  onChange?: (body: string) => void
  initialContent?: string | null
  fromView?: boolean | null
  disabled?: boolean
  editorRef?: React.MutableRefObject<Editor | null>
  editorOptions?: EditorOptions
  editorClassName?: string
  size?: 'sm' | 'md' | 'lg'
  labelProps?: LabelProps
  editorMinHeight?: number
  editorMaxHeight?: number
}

export const SimpleEditor = forwardRef<HTMLDivElement, Props>((props, ref) => {
  const isMobile = useMobile()
  // const windowSize = useWindowSize()
  const [mobileView, setMobileView] = useState<'main' | 'highlighter' | 'link'>('main')
  const toolbarRef = useRef<HTMLDivElement>(null)

  const editor = useEditor({
    editable: !props.disabled,
    immediatelyRender: false,
    editorProps: {
      clipboardTextSerializer(slice) {
        return mathSerializer.serializeSlice(slice)
      },
      handleDrop(view, event, _slice, moved) {
        if (!moved && event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
          // if dropping external files
          const file = event.dataTransfer.files[0] // the dropped file
          const filesize = (file.size / 1024 / 1024).toFixed(4) // get the filesize in MB
          if ((file.type === 'image/jpeg' || file.type === 'image/png') && +filesize < 10) {
            // check valid image type under 10MB
            // check the dimensions
            const _URL = window.URL || window.webkitURL
            const img = new Image() /* global Image */
            img.src = _URL.createObjectURL(file)
            img.onload = function () {
              if (img.width > 5000 || img.height > 5000) {
                window.alert('Your images need to be less than 5000 pixels in height and width.') // display alert
              } else {
                // valid image so upload to server
                // uploadImage will be your function to upload the image to the server or s3 bucket somewhere
                handleUploadFile([file])
                  .then((res) => {
                    const fileData = path(['data', 'data'], res)

                    ;(fileData as Record<string, unknown>[]).forEach((item: Record<string, unknown>) => {
                      const image = new Image()
                      image.src = item?.original_url as string
                      image.onload = () => {
                        const { schema } = view.state
                        const coordinates = view.posAtCoords({ left: event.clientX, top: event.clientY })
                        const node = schema.nodes.imageResize.create({ src: item.original_url })
                        // const node = schema.nodes.image.create({ src: item.original_url })
                        if (coordinates) {
                          const transaction = view.state.tr.insert(coordinates.pos, node)

                          view.dispatch(transaction)
                        }
                      }
                    })
                  })
                  .catch((error: unknown) => {
                    console.log('error', error)
                  })
              }
            }
          } else {
            window.alert('Images need to be in jpg or png format and less than 10mb in size.')
          }
          return true // handled
        }
        return false // not handled use default behaviour
      },
      attributes: {
        autocomplete: 'off',
        autocorrect: 'off',
        autocapitalize: 'off',
        'aria-label': 'Main content area, start typing to enter text.',
      },
    },
    onUpdate({ editor }) {
      const value = editor.getHTML()
      props.onChange && props?.onChange(value)
    },
    extensions: [
      StarterKit,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Underline,
      TaskList,
      ImageResize.configure({ inline: false, resizeIcon: Move }),
      TaskItem.configure({ nested: true }),
      Highlight.configure({ multicolor: true }),
      ImageExtension,
      Typography,
      Superscript,
      Subscript,
      TabExtension,
      IndentExtension,
      MathExtension,
      Selection,
      ImageUploadNode.configure({
        accept: 'image/*',
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: handleImageUpload,
        onError: (error) => console.error('Upload failed:', error),
      }),
      TrailingNode,
      Link.configure({ openOnClick: false }),
    ],
    content: props.value || content,
    ...(props.editorOptions ? props.editorOptions : {}),
  })

  // const bodyRect = useCursorVisibility({
  //   editor,
  //   overlayHeight: toolbarRef.current?.getBoundingClientRect().height ?? 0,
  // })

  useEffect(() => {
    if (!isMobile && mobileView !== 'main') {
      setMobileView('main')
    }
  }, [isMobile, mobileView])

  useEffect(() => {
    if (editor && props.value !== editor.getHTML()) {
      editor.commands.setContent(props.value || '', false)
    }
  }, [props.value, editor])

  return (
    <EditorContext.Provider value={{ editor }}>
      <div
        className={cn(
          'group flex flex-col',
          props.size === 'lg' && 'gap-[--space-x2]',
          props.size !== 'lg' && 'gap-[--space-1]',
        )}
      >
        {props.label && (
          <Label
            {...props.labelProps}
            size={props.size}
            required={!!props.required}
            variant={props.disabled ? 'disabled' : props.error ? 'error' : 'default'}
            className={cn(
              'transition-colors group-focus-within:text-[--accent-default]',
              props.value && '!text-[--accent-default]',
              props.labelProps?.className,
            )}
          >
            {props.label}
          </Label>
        )}
        <div className={cn('flex h-full flex-col overflow-hidden rounded-md border-2 border-[--border-muted]')}>
          <Toolbar
            ref={toolbarRef}
            // style={
            //   isMobile
            //     ? {
            //         bottom: `calc(100% - ${windowSize.height - bodyRect.y}px)`,
            //       }
            //     : {}
            // }
          >
            {mobileView === 'main' ? (
              <MainToolbarContent
                onHighlighterClick={() => setMobileView('highlighter')}
                onLinkClick={() => setMobileView('link')}
                isMobile={isMobile}
              />
            ) : (
              <MobileToolbarContent
                type={mobileView === 'highlighter' ? 'highlighter' : 'link'}
                onBack={() => setMobileView('main')}
              />
            )}
          </Toolbar>

          <div
            className={cn(
              'content-wrapper flex max-h-[480px] flex-col overflow-y-auto',
              !props.editorMinHeight && 'min-h-[240px]',
              !props.editorMaxHeight && 'max-h-[480px]',
            )}
            style={{
              ...(props.editorMinHeight ? { minHeight: `${props.editorMinHeight}px` } : {}),
              ...(props.editorMaxHeight ? { maxHeight: `${props.editorMaxHeight}px` } : {}),
            }}
          >
            <EditorContent
              ref={ref}
              editor={editor}
              role='presentation'
              //className={cn('simple-editor-content simple-editor__custom-content tiptap ProseMirror  grow', props.editorClassName)}
              className={cn('simple-editor-content simple-editor__custom-content tiptap ProseMirror  grow', props.editorClassName)}
            />
          </div>
        </div>
      </div>
    </EditorContext.Provider>
  )
})
