"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/components/providers/I18nProvider";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AuthCardSkeleton } from "@/components/ui/PageSkeletons";
import { apiClient, ApiError } from "@/lib/api";
import { getFriendlyErrorMessage } from "@/lib/errors";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const { language, t } = useI18n();
  const initialToken = (searchParams.get("token") ?? "").trim();

  const [status, setStatus] = useState<
    "verifying" | "verified" | "error" | "missing"
  >(initialToken ? "verifying" : "missing");
  const [error, setError] = useState<string | null>(null);
  const autoVerifiedRef = useRef(false);

  useEffect(() => {
    if (!initialToken || autoVerifiedRef.current) {
      return;
    }
    autoVerifiedRef.current = true;
    window.history.replaceState(null, "", window.location.pathname);

    async function runVerification() {
      setStatus("verifying");
      setError(null);
      try {
        await apiClient.verifyEmail(initialToken);
        setStatus("verified");
      } catch (err) {
        const code = err instanceof ApiError ? err.code : "INTERNAL_ERROR";
        setError(getFriendlyErrorMessage(code, language));
        setStatus("error");
      }
    }

    void runVerification();
  }, [initialToken, language]);

  return (
    <Card className="mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-none ring-0 gap-5 sm:p-7">
      <h1 className="text-[22px] font-semibold tracking-[-0.015em] text-foreground">
        {t.verifyEmail.title}
      </h1>

      {status === "verified" ? (
        <div className="space-y-4">
          <Alert variant="success">{t.verifyEmail.successMessage}</Alert>
          <Button
            render={<Link href="/login" />}
            nativeButton={false}
            className="h-11 rounded-full px-5 text-sm shadow-none"
          >
            {t.verifyEmail.goToLogin}
          </Button>
        </div>
      ) : status === "verifying" ? (
        <p className="text-sm text-muted-foreground">
          {t.verifyEmail.verifying}
        </p>
      ) : status === "error" ? (
        <div className="space-y-4">
          {error ? <Alert variant="error">{error}</Alert> : null}
          <Button
            render={<Link href="/login" />}
            nativeButton={false}
            variant="outline"
            className="h-11 w-full rounded-full text-sm font-medium shadow-none"
          >
            {t.verifyEmail.goToLogin}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <Alert variant="info">{t.verifyEmail.missingTokenMessage}</Alert>
          <Button
            render={<Link href="/login" />}
            nativeButton={false}
            variant="outline"
            className="h-11 w-full rounded-full text-sm font-medium shadow-none"
          >
            {t.verifyEmail.goToLogin}
          </Button>
        </div>
      )}
    </Card>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <VerifyEmailContent />
    </Suspense>
  );
}
