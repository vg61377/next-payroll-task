"use client";

import React, { useState } from "react";
import {
  TextField,
  TextFieldProps,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Controller, Control, FieldValues } from "react-hook-form";

interface FormTextFieldProps extends TextFieldProps {
  name: string;
  control?: Control<FieldValues>; // Optional for non-form usage
  rules?: any;
  label: string;
  isRequired?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

const FormTextField: React.FC<FormTextFieldProps> = ({
  name,
  control,
  rules,
  label,
  isRequired = false,
  type,
  value,
  onChange,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  // Shared rendering logic (with or without Controller)
  const renderField = (field?: any, fieldState?: any) => (
    <TextField
      {...field}
      {...rest}
      name={name}
      value={field?.value ?? value ?? ""}
      onChange={(e) => {
        field?.onChange?.(e);
        onChange?.(e.target.value);
      }}
      type={isPassword && !showPassword ? "password" : "text"}
      variant="outlined"
      error={!!fieldState?.error}
      helperText={fieldState?.error?.message}
      fullWidth
      autoComplete="off"
      InputProps={{
        endAdornment: isPassword ? (
          <InputAdornment position="end">
            <IconButton onClick={handleTogglePassword} edge="end">
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ) : undefined,
      }}
    />
  );

  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-gray-700 text-sm font-medium">
        {label}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>

      {control ? (
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field, fieldState }) => renderField(field, fieldState)}
        />
      ) : (
        renderField()
      )}
    </div>
  );
};

export default FormTextField;
