import {
    type ComponentProps,
    type DragEvent,
    type MouseEvent,
    type Ref,
    useEffect,
    useRef,
    useState,
} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera } from '@fortawesome/free-regular-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import Button from '../ui/Button.tsx'

// Drag-and-drop area around a native file input, so it still works with register().
// Must be rendered inside a <label> (e.g. FormField) for click-to-browse to work
interface FileDropzoneProps extends Omit<ComponentProps<'input'>, 'type'> {
    ref?: Ref<HTMLInputElement>
    file?: File
}

const FileDropzone = ({
    ref,
    file,
    className = '',
    ...props
}: FileDropzoneProps) => {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [previewUrl, setPreviewUrl] = useState<string>()

    useEffect(() => {
        if (!file?.type.startsWith('image/')) return

        const reader = new FileReader()
        reader.onload = () => setPreviewUrl(reader.result as string)
        reader.readAsDataURL(file)
        return () => {
            reader.abort()
            setPreviewUrl(undefined)
        }
    }, [file])

    const setRefs = (node: HTMLInputElement | null) => {
        inputRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
    }

    const handleDragOver = (event: DragEvent) => {
        event.preventDefault()
        setIsDragging(true)
    }

    const handleDrop = (event: DragEvent) => {
        event.preventDefault()
        setIsDragging(false)

        const input = inputRef.current
        const dropped = event.dataTransfer.files[0]
        if (!input || !dropped) return

        // Put the dropped file into the input and notify react-hook-form as if it was picked
        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(dropped)
        input.files = dataTransfer.files
        input.dispatchEvent(new Event('change', { bubbles: true }))
    }

    const handleRemove = (event: MouseEvent) => {
        // Don't let the surrounding <label> open the file picker
        event.preventDefault()

        const input = inputRef.current
        if (!input) return

        // Not `input.value = ''`: that empties the same FileList object in place,
        // so react-hook-form sees an unchanged reference and nothing re-renders
        input.files = new DataTransfer().files
        input.dispatchEvent(new Event('change', { bubbles: true }))
    }

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed bg-white px-4 py-6 text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900 has-aria-invalid:border-red ${
                isDragging
                    ? 'border-text-primary bg-neutral-100'
                    : 'border-neutral-200 hover:border-secondary'
            } ${className}`.trim()}
        >
            <input type="file" className="sr-only" ref={setRefs} {...props} />
            {file && (
                <Button
                    type="button"
                    variant="icon"
                    onClick={handleRemove}
                    aria-label="Remove photo"
                    title="Remove photo"
                    icon={faXmark}
                    classNames="absolute right-3 top-3"
                />
            )}
            {previewUrl ? (
                <img
                    src={previewUrl}
                    alt=""
                    className="h-32 w-32 rounded-lg object-cover"
                />
            ) : (
                <FontAwesomeIcon
                    icon={faCamera}
                    className="text-2xl text-neutral-400"
                />
            )}
            {file ? (
                <span className="text-base text-neutral-900">{file.name}</span>
            ) : (
                <span className="text-base text-neutral-900">
                    Drag and drop a photo here, or{' '}
                    <span className="underline">browse</span>
                </span>
            )}
            <span className="text-xs text-neutral-500">
                {file
                    ? 'Drop or click to replace'
                    : 'JPG, PNG or WebP, up to 5 MB'}
            </span>
        </div>
    )
}

export default FileDropzone
