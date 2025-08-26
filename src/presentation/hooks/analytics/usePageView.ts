// src/presentation/hooks/analytics/usePageView.ts
import { useEffect } from "react";
import { useRouter } from "next/router";

export const usePageView = () => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // Track page view - integrate with analytics service
      console.log("Page view:", url);

      // Example: Google Analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("config", process.env.NEXT_PUBLIC_GA_ID, {
          page_path: url,
        });
      }
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    // Track initial page load
    handleRouteChange(router.asPath);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);
};
