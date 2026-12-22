import { useTranslation } from "react-i18next";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { ControlledTextField } from "@/components/forms/ControlledTextField";
import { useRegisterForm } from "./hooks/useRegisterForm";

function RegisterPage() {
  const { t } = useTranslation();
  const { form, onSubmit, isPending, handleBack } = useRegisterForm();

  return (
    <main className="tw:flex tw:h-dvh tw:w-full tw:min-w-0 tw:box-border tw:items-center tw:justify-center tw:bg-background tw:px-4 tw:py-4">
      <Card className="tw:w-full tw:min-w-0 tw:max-w-sm tw:border-border/70 tw:shadow-lg tw:shadow-black/5">
        <CardHeader className="tw:text-center">
          <Button variant="outline" size="icon" onClick={handleBack}>
            <ArrowLeft className="tw:size-5" aria-hidden="true" />
          </Button>
          <div className="tw:mx-auto tw:mb-2 tw:flex tw:size-11 tw:items-center tw:justify-center tw:rounded-xl tw:bg-primary tw:text-primary-foreground">
            <MessageCircle className="tw:size-5" aria-hidden="true" />
          </div>
          <CardTitle className="tw:text-xl" role="heading" aria-level={1}>
            {t("register.title")}
          </CardTitle>
          <CardDescription>{t("register.description")}</CardDescription>
        </CardHeader>

        <CardContent>
          <form className="tw:flex tw:flex-col tw:gap-4" onSubmit={onSubmit}>
            <FieldGroup className="tw:gap-4">
              <ControlledTextField
                control={form.control}
                name="email"
                label={t("register.email")}
                placeholder={t("register.emailPlaceholder")}
                autoComplete="email"
              />

              <ControlledTextField
                control={form.control}
                name="username"
                label={t("register.username")}
                placeholder={t("register.usernamePlaceholder")}
                autoComplete="username"
              />

              <ControlledTextField
                control={form.control}
                name="password"
                label={t("register.password")}
                type="password"
                placeholder={t("register.passwordPlaceholder")}
              />
            </FieldGroup>

            <Button
              type="submit"
              className="tw:mt-1 tw:w-full tw:h-9"
              disabled={isPending}
            >
              {isPending ? t("register.submitting") : t("register.submit")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}

export default RegisterPage;
