import { type FieldValues, type UseFormProps, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import { setServerErrors } from '../lib/formErrors.ts'
import { createFieldProps } from '../components/form/fieldProps.ts'

type FormSchema<TInput, TOutput> = z.ZodType<TOutput, TInput> & {
    shape: z.ZodRawShape
}

export const useZodForm = <
    TInput extends FieldValues,
    TOutput extends FieldValues,
>(
    schema: FormSchema<TInput, TOutput>,
    options?: Omit<UseFormProps<TInput, unknown, TOutput>, 'resolver'>,
) => {
    const form = useForm<TInput, unknown, TOutput>({
        ...options,
        resolver: zodResolver(schema),
    })

    return {
        ...form,
        field: createFieldProps(form),
        setServerError: (error: Error) =>
            setServerErrors(error, form.setError, schema),
    }
}
