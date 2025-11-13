"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Button, Paper, Typography } from "@mui/material";
import FormTextField from "../../components/common/FormTextField";
import toast from "react-hot-toast";
import { REGEX } from "@/utils/regex";
import { authService } from "@/services/authService";
import { storage } from "@/utils/storage";
import { useRouter } from "next/navigation";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormValues) => {
    const params = { isCustomer: true };
    const payload = {
      identifier: data?.email,
      password: data?.password,
    };

    await toast.promise(
      (async () => {
        const res = await authService.loginService(params, payload);

        if (!res?.success) {
          throw new Error(res?.error || "Invalid credentials");
        }

        storage.removeToken();
        storage.setToken(res?.data?.token);

        await router.push("/home");

        return res?.message || "Login successful!";
      })(),
      {
        loading: "Logging in...",
        success: (msg) => msg,
        error: (err) => err.message || "Login failed. Please try again.",
      }
    );
  };

  return (
    <Paper
      elevation={8}
      className="p-8 w-full max-w-sm rounded-2xl bg-white/90 backdrop-blur-md shadow-lg"
    >
      <Typography
        variant="h5"
        className="text-center font-semibold text-blue-500"
        sx={{ mb: 2 }}
      >
        Welcome Back 👋
      </Typography>

      <form
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
        className="flex flex-col gap-3"
      >
        <FormTextField
          name="email"
          control={control}
          label="Email"
          type="email"
          isRequired={true}
          rules={{
            required: "Email is required",
            pattern: {
              value: REGEX.EMAIL,
              message: "Enter a valid email address",
            },
          }}
          placeholder="Please enter email"
        />

        <FormTextField
          name="password"
          control={control}
          label="Password"
          type="password"
          isRequired={true}
          rules={{
            required: "Password is required",
            minLength: { value: 6, message: "Minimum 6 characters" },
          }}
          placeholder="Please enter email"
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          className="!rounded-lg !py-2 !text-base !font-medium"
          fullWidth
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>
    </Paper>
  );
}
