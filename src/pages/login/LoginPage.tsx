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
import { FieldGroup } from "@/components/ui/field";
import { ControlledTextField } from "@/components/forms/ControlledTextField";
import { useLoginForm } from "@/pages/login/hooks/useLoginForm";

function LoginPage() {
  const { t } = useTranslation();
  const { form, onSubmit, isPending } = useLoginForm();

  return (
    <main className="tw:flex tw:h-dvh tw:w-full tw:min-w-0 tw:box-border tw:items-center tw:justify-center tw:bg-background tw:px-4 tw:py-4">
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
            <FieldGroup className="tw:gap-4">
              <ControlledTextField
                control={form.control}
                name="username"
                label={t("login.username")}
                placeholder={t("login.usernamePlaceholder")}
                autoComplete="username"
              />

              <ControlledTextField
                control={form.control}
                name="password"
                label={t("login.password")}
                labelAction={
                  <Button type="button">{t("login.forgotPassword")}</Button>
                }
                type="password"
                placeholder={t("login.passwordPlaceholder")}
              />
            </FieldGroup>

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
