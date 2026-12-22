import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
  useWatch,
} from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type InputFieldValue = ComponentProps<typeof Input>["value"];

type ControlledTextFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, InputFieldValue>,
> = {
  control: Control<TFieldValues>;
  name: TName;
  label: ReactNode;
  labelAction?: ReactNode;
  description?: ReactNode;
  id?: string;
} & Omit<
  ComponentProps<typeof Input>,
  | "aria-invalid"
  | "defaultValue"
  | "id"
  | "name"
  | "onBlur"
  | "onChange"
  | "ref"
  | "value"
>;

export function ControlledTextField<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, InputFieldValue>,
>({
  control,
  name,
  label,
  labelAction,
  description,
  id = name,
  ...inputProps
}: ControlledTextFieldProps<TFieldValues, TName>) {
  const { t } = useTranslation();
  const value = useWatch({ control, name });
  const isPasswordInput = inputProps.type === "password";
  const hasPassword = isPasswordInput && typeof value === "string";
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordRevealed = hasPassword && isPasswordVisible;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="tw:flex tw:items-center tw:justify-between">
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            {labelAction}
          </div>
          <div className="tw:relative">
            <Input
              {...inputProps}
              {...field}
              id={id}
              type={isPasswordRevealed ? "text" : inputProps.type}
              className={cn(
                inputProps.className,
                isPasswordInput && "tw:pr-10",
              )}
              aria-invalid={fieldState.invalid}
            />
            {hasPassword && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="tw:absolute tw:inset-y-0 tw:right-1 tw:my-auto tw:text-white tw:hover:bg-white/10 tw:active:bg-white/25"
                aria-label={t(
                  isPasswordRevealed
                    ? "common.hidePassword"
                    : "common.showPassword",
                )}
                aria-pressed={isPasswordRevealed}
                title={t(
                  isPasswordRevealed
                    ? "common.hidePassword"
                    : "common.showPassword",
                )}
                onClick={() => setIsPasswordVisible((visible) => !visible)}
              >
                {isPasswordRevealed ? (
                  <EyeOff aria-hidden="true" />
                ) : (
                  <Eye aria-hidden="true" />
                )}
              </Button>
            )}
          </div>
          {description && <FieldDescription>{description}</FieldDescription>}
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
}
