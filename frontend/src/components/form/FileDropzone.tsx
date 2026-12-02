import {
    type ComponentProps,
    type DragEvent,
    useCallback,
    useRef,
    useState,
} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera } from '@fortawesome/free-regular-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { cn } from '../../lib/cn.ts'
import Button from '../ui/Button.tsx'
import FieldError from './FieldError.tsx'
import { useFieldError } from './useFieldError.ts'

interface FileDropzoneProps extends Omit<ComponentProps<'input'>, 'type'> {
    file?: File
    error?: string
}

const useImagePreviewRef = (file: File | undefined) =>
    useCallback(
        (image: HTMLImageElement | null) => {
            if (!image || !file) return

            const url = URL.createObjectURL(file)
            image.src = url
            return () => URL.revokeObjectURL(url)
        },
        [file],
    )

const FileDropzone = ({
    ref,
    file,
    error,
    className,
    ...props
}: FileDropzoneProps) => {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const previewRef = useImagePreviewRef(file)
    const isImage = file?.type.startsWith('image/') ?? false
    const { errorId, errorProps } = useFieldError(error)

    const setRefs = (node: HTMLInputElement | null) => {
        inputRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
    }

    const setFiles = (files: FileList) => {
        const input = inputRef.current
        if (!input) return

        input.files = files
        input.dispatchEvent(new Event('change', { bubbles: true }))
    }

    const handleDragOver = (event: DragEvent) => {
        event.preventDefault()
        setIsDragging(true)
    }

    const handleDrop = (event: DragEvent) => {
        event.preventDefault()
        setIsDragging(false)

        const dropped = event.dataTransfer.files[0]
        if (!dropped) return

        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(dropped)
        setFiles(dataTransfer.files)
    }

    return (
        <div className={cn('flex flex-col gap-1 text-sm', className)}>
            <div className="relative">
                <label
                    onDragOver={handleDragOver}
                    onDragLeave={(event) => {
                        if (
                            event.relatedTarget instanceof Node &&
                            event.currentTarget.contains(event.relatedTarget)
                        ) {
                            return
                        }
                        setIsDragging(false)
                    }}
                    onDrop={handleDrop}
                    className={cn(
                        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed bg-white px-4 py-6 text-center transition-colors has-aria-invalid:border-red has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900',
                        isDragging
                            ? 'border-text-primary bg-neutral-100'
                            : 'border-neutral-200 hover:border-secondary',
                    )}
                >
                    <input
                        type="file"
                        className="sr-only"
                        ref={setRefs}
                        {...errorProps}
                        {...props}
                    />
                    {isImage ? (
                        <img
                            ref={previewRef}
                            alt=""
                            className="h-32 w-32 rounded-lg object-cover"
                        />
                    ) : (
                        <FontAwesomeIcon
                            icon={faCamera}
                            className="text-2xl text-neutral-400"
                        />
                    )}
                    <span className="text-base text-neutral-900">
                        {file ? (
                            file.name
                        ) : (
                            <>
                                Drag and drop a photo here, or{' '}
                                <span className="underline">browse</span>
                            </>
                        )}
                    </span>
                    <span className="text-xs text-neutral-500">
                        {file
                            ? 'Drop or click to replace'
                            : 'JPG, PNG or WebP, up to 5 MB'}
                    </span>
                </label>
                {file && (
                    <Button
                        variant="icon"
                        onClick={() => setFiles(new DataTransfer().files)}
                        aria-label="Remove photo"
                        title="Remove photo"
                        icon={faXmark}
                        className="absolute top-3 right-3"
                    />
                )}
            </div>
            <FieldError id={errorId} message={error} />
        </div>
    )
}

export default FileDropzone
