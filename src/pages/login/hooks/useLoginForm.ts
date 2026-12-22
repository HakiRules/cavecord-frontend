import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { authMeQueryKey, authenticationApi } from "@/client/api";

function createLoginSchema(t: (key: string) => string) {
  return z.object({
    username: z.string().trim().min(1, t("login.usernameRequired")),
    password: z.string().min(1, t("login.passwordRequired")),
  });
}

export function useLoginForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const schema = useMemo(() => createLoginSchema(t), [t]);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: (values: z.infer<typeof schema>) =>
      authenticationApi.login({ loginRequest: values }),
    onSuccess: (user) => {
      toast.success(t("login.loginSuccess"));
      queryClient.setQueryData(authMeQueryKey, user);
      navigate("/home");
    },
    onError: () => {
      toast.error(t("login.loginFailed"), {
        description: t("login.loginFailedDescription"),
      });
    },
  });

  const onSubmit = form.handleSubmit((values) => loginMutation.mutate(values));

  return { form, onSubmit, isPending: loginMutation.isPending };
}
