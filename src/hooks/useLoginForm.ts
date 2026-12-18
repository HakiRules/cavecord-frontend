import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

function createLoginSchema(t: (key: string) => string) {
  return z.object({
    username: z.string().trim().min(1, t("login.usernameRequired")),
    password: z.string().min(1, t("login.passwordRequired")),
  });
}

export function useLoginForm() {
  const { t } = useTranslation();
  const schema = useMemo(() => createLoginSchema(t), [t]);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    console.log("Login form submitted:", values);
  });

  return { form, onSubmit };
}
