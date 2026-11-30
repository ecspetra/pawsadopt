import type {
    FieldValues,
    Path,
    RegisterOptions,
    UseFormReturn,
} from 'react-hook-form'

type FieldPropsSource<T extends FieldValues> = Pick<
    UseFormReturn<T>,
    'register' | 'getFieldState' | 'formState'
>

export const createFieldProps =
    <T extends FieldValues>({
        register,
        getFieldState,
        formState,
    }: FieldPropsSource<T>) =>
    <TName extends Path<T>>(
        name: TName,
        options?: RegisterOptions<T, TName>,
    ) => ({
        ...register(name, options),
        error: getFieldState(name, formState).error?.message,
    })
