import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Mail, Lock, Eye, EyeOff, User, AtSign } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

const SignupPage = () => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmitForm = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center px-4 py-20">
      <Card className="w-full max-w-md bg-[#161b22] border-gray-800 shadow-xl">
        <CardHeader className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <CardTitle className="text-3xl font-bold tracking-tighter leading-none text-white">
              Trend<span className="text-red-600">Movies</span>
            </CardTitle>
          </Link>
          <CardDescription className="text-gray-400 text-base">
            {t("auth.createAccount")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
            <Field data-invalid={!!errors.name}>
              <FieldLabel className="text-gray-300">{t("auth.fullName")}</FieldLabel>
              <div className="relative">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  size={18}
                />
                <Input
                  {...register("name", { required: t("auth.nameRequired") })}
                  placeholder={t("auth.enterFullName")}
                  className="bg-[#0a0a0a] border-gray-800 pl-12 text-white"
                />
              </div>
              {errors.name && (
                <FieldDescription className="text-red-500">
                  {errors.name.message}
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={!!errors.username}>
              <FieldLabel className="text-gray-300">{t("auth.username")}</FieldLabel>
              <div className="relative">
                <AtSign
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  size={18}
                />
                <Input
                  {...register("username", {
                    required: t("auth.usernameRequired"),
                    pattern: {
                      value: /^\S+$/,
                      message: t("auth.usernameNoSpaces"),
                    },
                  })}
                  placeholder={t("auth.chooseUsername")}
                  className="bg-[#0a0a0a] border-gray-800 pl-12 text-white"
                />
              </div>
              {errors.username && (
                <FieldDescription className="text-red-500">
                  {errors.username.message}
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={!!errors.email}>
              <FieldLabel className="text-gray-300">{t("auth.emailAddress")}</FieldLabel>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  size={18}
                />
                <Input
                  {...register("email", {
                    required: t("auth.emailRequired"),
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t("auth.invalidEmailFormatSimple"),
                    },
                  })}
                  placeholder={t("auth.emailPlaceholder")}
                  className="bg-[#0a0a0a] border-gray-800 pl-12 text-white"
                />
              </div>
              {errors.email && (
                <FieldDescription className="text-red-500">
                  {errors.email.message}
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={!!errors.password}>
              <FieldLabel className="text-gray-300">{t("auth.password")}</FieldLabel>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  size={18}
                />
                <Input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: t("auth.passwordRequired"),
                    minLength: { value: 8, message: t("auth.passwordAtLeast") },
                    pattern: {
                      value:
                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                      message: t("auth.passwordComplexity"),
                    },
                  })}
                  placeholder="••••••••"
                  className="bg-[#0a0a0a] border-gray-800 pl-12 pr-12 text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <FieldDescription className="text-red-500 text-[11px]">
                  {errors.password.message}
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={!!errors.confirmPassword}>
              <FieldLabel className="text-gray-300">
                {t("auth.confirmPassword")}
              </FieldLabel>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  size={18}
                />
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: t("auth.confirmPasswordRequired"),
                    validate: (value) =>
                      value === password || t("auth.passwordsNotMatch"),
                  })}
                  placeholder="••••••••"
                  className="bg-[#0a0a0a] border-gray-800 pl-12 pr-12 text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <FieldDescription className="text-red-500">
                  {errors.confirmPassword.message}
                </FieldDescription>
              )}
            </Field>

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-6 mt-4"
              disabled={isLoading}
            >
              {isLoading ? t("auth.creatingAccount") : t("auth.signup")}
            </Button>

            <p className="text-center text-sm text-gray-400 mt-4">
              {t("auth.alreadyHaveAccount")}{" "}
              <Link to="/login" className="text-red-600 hover:underline">
                {t("auth.signInLink")}
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignupPage;
