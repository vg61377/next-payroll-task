"use client";

import React from "react";
import {
  Autocomplete,
  TextField,
  CircularProgress,
  AutocompleteProps,
} from "@mui/material";
import { Controller, Control, FieldValues } from "react-hook-form";

interface OptionType {
  label: string;
  value: any;
}

interface FormAutocompleteProps
  extends Omit<
    AutocompleteProps<OptionType, boolean, boolean, boolean>,
    "renderInput" | "options" | "onChange"
  > {
  name: string;
  label: string;
  control?: Control<FieldValues>;
  rules?: any;
  isRequired?: boolean;
  options: OptionType[];
  value?: OptionType | OptionType[] | null;
  onChange?: (value: OptionType | OptionType[] | null) => void;
  loading?: boolean;
}

const FormAutocomplete: React.FC<FormAutocompleteProps> = ({
  name,
  label,
  control,
  rules,
  isRequired = false,
  options,
  value,
  onChange,
  loading = false,
  multiple = false,
  ...rest
}) => {
  const renderAutocomplete = (field?: any, fieldState?: any) => (
    <Autocomplete
      {...rest}
      multiple={multiple}
      options={options}
      value={field?.value ?? value ?? (multiple ? [] : null)}
      onChange={(_, newValue) => {
        field?.onChange?.(newValue);
        onChange?.(newValue);
      }}
      getOptionLabel={(option) => option?.label ?? ""}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          error={!!fieldState?.error}
          helperText={fieldState?.error?.message}
          fullWidth
          autoComplete="off"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
    />
  );

  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Label */}
      <label className="text-gray-700 text-sm font-medium">
        {label}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Autocomplete */}
      {control ? (
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field, fieldState }) =>
            renderAutocomplete(field, fieldState)
          }
        />
      ) : (
        renderAutocomplete()
      )}
    </div>
  );
};

export default FormAutocomplete;
