"use client";

import {
  useGoogleOAuth as useGoogleOAuthContext,
  type CredentialResponse,
  type GsiButtonConfiguration,
  type IdConfiguration,
} from "@react-oauth/google";
import { useEffect, useRef } from "react";
import { toast } from "@/components/ui/toast";
import { useGoogleOAuth } from "@/hooks";
import { useRouter } from "next/navigation";

type GoogleIdentityServices = {
  accounts: {
    id: {
      initialize: (config: IdConfiguration) => void;
      renderButton: (
        container: HTMLElement,
        config: GsiButtonConfiguration,
      ) => void;
    };
  };
};

let initializedClientId: string | null = null;
let activeCredentialHandler:
  | ((response: CredentialResponse) => void)
  | null = null;

export default function GoogleLoginComponent() {
  const router = useRouter();
  const { clientId, scriptLoadedSuccessfully } = useGoogleOAuthContext();
  const { mutate: googleLogin } = useGoogleOAuth();
  const buttonContainerRef = useRef<HTMLDivElement>(null);

  const handleGoogleSuccess = (credentialResponse: CredentialResponse) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.add({
        title: "Google OAuth Failed",
        description: "Something went wrong. Please try again",
        type: "error",
      });
      return;
    }

    googleLogin(
      { idToken },
      {
        onSuccess: () => {
          toast.add({
            title: "Logged in Successfully",
            description: "Welcome back",
            type: "success",
          });
          router.push("/");
        },
        onError: (err) => {
          toast.add({
            title: "Google OAuth Failed",
            description:
              err.message || "Something went wrong. Please try again",
            type: "error",
          });
        },
      },
    );
  };

  const onSuccessRef = useRef(handleGoogleSuccess);
  onSuccessRef.current = handleGoogleSuccess;

  const onErrorRef = useRef(() => {
    toast.add({
      title: "Google OAuth Failed",
      description: "Something went wrong. Please try again",
      type: "error",
    });
  });

  useEffect(() => {
    if (!scriptLoadedSuccessfully) {
      return;
    }

    const google = (window as Window & { google?: GoogleIdentityServices })
      .google;

    if (!google) {
      throw new Error("Google Identity Services did not load correctly.");
    }

    const handleCredential = (response: CredentialResponse) => {
      if (response.credential) {
        onSuccessRef.current(response);
      } else {
        onErrorRef.current();
      }
    };
    activeCredentialHandler = handleCredential;

    if (initializedClientId && initializedClientId !== clientId) {
      throw new Error(
        "Google Identity Services is already initialized with a different client ID.",
      );
    }

    if (!initializedClientId) {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => activeCredentialHandler?.(response),
      });
      initializedClientId = clientId;
    }

    const container = buttonContainerRef.current;
    if (container) {
      container.replaceChildren();
      google.accounts.id.renderButton(container, {
        theme: "outline",
        shape: "pill",
        text: "continue_with",
      });
    }

    return () => {
      if (activeCredentialHandler === handleCredential) {
        activeCredentialHandler = null;
      }
      container?.replaceChildren();
    };
  }, [clientId, scriptLoadedSuccessfully]);

  return <div ref={buttonContainerRef} />;
}
