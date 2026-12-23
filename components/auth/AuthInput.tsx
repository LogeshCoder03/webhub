import { Input } from "@/components/ui/input";
import { useState } from "react";
import { UseFormRegister } from "react-hook-form";
import Link from "next/link";
import { Field, FieldError, FieldLabel } from "../ui/field";


interface AuthProps {
  label: string;
  type?: string;
  placeholder: string;
  name: string;
  register?: UseFormRegister<any>;
  error?: string;
}


function AuthInput({
  label,
  type = "text",
  placeholder,
  name,
  register,
  error,
}: AuthProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <Field className="space-y-2">
      <FieldLabel htmlFor={name}>{label}</FieldLabel>

      <div className="relative">
        <Input
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          {...register?.(name)}
          required
          name={name}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2
              -translate-y-1/2 text-xs
              text-zinc-500 hover:text-white"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      <FieldError>{error}</FieldError>
    </Field>
  );
}

export default AuthInput