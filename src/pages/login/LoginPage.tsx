import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLoginForm } from "@/pages/login/hooks/useLoginForm";

function LoginPage() {
  const { t } = useTranslation();
  const { form, onSubmit, isPending } = useLoginForm();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <main className="tw:flex tw:h-[100dvh] tw:w-full tw:min-w-0 tw:box-border tw:items-center tw:justify-center tw:bg-background tw:px-4 tw:py-4">
      <Card className="tw:w-full tw:min-w-0 tw:max-w-sm tw:border-border/70 tw:shadow-lg tw:shadow-black/5">
        <CardHeader className="tw:text-center">
          <div className="tw:mx-auto tw:mb-2 tw:flex tw:size-11 tw:items-center tw:justify-center tw:rounded-xl tw:bg-primary tw:text-primary-foreground">
            <MessageCircle className="tw:size-5" aria-hidden="true" />
          </div>
          <CardTitle className="tw:text-xl" role="heading" aria-level={1}>
            {t("login.title")}
          </CardTitle>
          <CardDescription>{t("login.description")}</CardDescription>
        </CardHeader>

        <CardContent>
          <form className="tw:flex tw:flex-col tw:gap-4" onSubmit={onSubmit}>
            <div className="tw:grid tw:gap-2">
              <Label htmlFor="username">{t("login.username")}</Label>
              <Input
                id="username"
                placeholder={t("login.usernamePlaceholder")}
                autoComplete="username"
                aria-invalid={Boolean(errors.username)}
                {...register("username")}
              />
              {errors.username && (
                <p className="tw:text-sm tw:text-destructive" role="alert">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="tw:grid tw:gap-2">
              <div className="tw:flex tw:items-center tw:justify-between">
                <Label htmlFor="password">{t("login.password")}</Label>
                <Button type="button">{t("login.forgotPassword")}</Button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder={t("login.passwordPlaceholder")}
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                {...register("password")}
              />
              {errors.password && (
                <p className="tw:text-sm tw:text-destructive" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="tw:mt-1 tw:w-full tw:h-9"
              disabled={isPending}
            >
              {isPending ? t("login.submitting") : t("login.submit")}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="tw:justify-center tw:border-t tw:border-border/60">
          <p className="tw:text-sm tw:text-muted-foreground">
            {t("login.newToCavecord")}{" "}
            <Link
              to="/register"
              className="tw:font-medium tw:text-primary tw:underline-offset-4 tw:hover:underline"
            >
              {t("login.createAccount")}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}

export default LoginPage;
