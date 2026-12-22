import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { authenticationApi } from "@/client/api";

function createRegisterSchema(t: (key: string) => string) {
  return z.object({
    email: z.string().trim().min(1, t("register.emailRequired")),
    username: z.string().trim().min(1, t("register.usernameRequired")),
    password: z.string().min(1, t("register.passwordRequired")),
  });
}

export function useRegisterForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const schema = useMemo(() => createRegisterSchema(t), [t]);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: (values: z.infer<typeof schema>) =>
      authenticationApi.register({ registerRequest: values }),
    onSuccess: () => {
      toast.success(t("register.registerSuccess"));
      navigate("/login");
    },
    onError: () => {
      toast.error(t("register.registerFailed"), {
        description: t("register.registerFailedDescription"),
      });
    },
  });

  const onSubmit = form.handleSubmit((values) =>
    registerMutation.mutate(values),
  );

  const handleBack = () => {
    navigate("/login");
  };

  return { form, onSubmit, isPending: registerMutation.isPending, handleBack };
}
