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
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

const LoginPage = () => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmitForm = async () => {
    setIsLoading(true);

    localStorage.setItem("isLoggedIn", "true");
    setTimeout(() => {
      setIsLoading(false);
      navigate("/");
    }, 1000);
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
            {t("auth.signInToAccount")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
            <Field data-invalid={errors.email ? true : false}>
              <FieldLabel htmlFor="email" className="text-gray-300">
                {t("auth.email")}
              </FieldLabel>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10">
                  <Mail size={18} />
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder={t("auth.enterEmail")}
                  aria-invalid={!!errors.email}
                  {...register("email", {
                    required: t("auth.emailRequired"),
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t("auth.invalidEmailFormat"),
                    },
                  })}
                  className="bg-[#0a0a0a] border-gray-800 pl-12 text-white focus:ring-red-600/20"
                />
              </div>
              {errors.email && (
                <FieldDescription className="text-red-500">
                  {errors.email.message}
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={errors.password ? true : false}>
              <FieldLabel htmlFor="password" className="text-gray-300">
                {t("auth.password")}
              </FieldLabel>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10">
                  <Lock size={18} />
                </div>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t("auth.enterPassword")}
                  aria-invalid={errors.password ? true : false}
                  {...register("password", {
                    required: t("auth.passwordRequired"),
                    minLength: {
                      value: 8,
                      message: t("auth.passwordMinLength"),
                    },
                  })}
                  className="bg-[#0a0a0a] border-gray-800 pl-12 pr-12 text-white focus:ring-red-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors z-10"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <FieldDescription className="text-red-500">
                  {errors.password.message}
                </FieldDescription>
              )}
            </Field>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-800 bg-[#0a0a0a] text-red-600 focus:ring-2 focus:ring-red-600/20"
                />
                <span className="text-gray-400">{t("auth.rememberMe")}</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-red-600 hover:text-red-500 transition-colors"
              >
                {t("auth.forgotPassword")}
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-lg transition-all"
              disabled={isLoading}
            >
              {isLoading ? t("auth.signingIn") : t("auth.signIn")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
