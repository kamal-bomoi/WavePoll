"use client";

import { ProgressProvider } from "@bprogress/next/app";
import {
  MantineProvider,
  useComputedColorScheme,
  v8CssVariablesResolver
} from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RealtimeProvider } from "@upstash/realtime/client";
import dayjs from "dayjs";
import relative_time from "dayjs/plugin/relativeTime";
import { Toaster } from "sonner";
import { query_client } from "@/lib/query-client";
import { theme } from "@/mantine/theme";

dayjs.extend(relative_time);

export function Providers({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();
  const client = query_client();

  if (!mounted) return null;

  return (
    <QueryClientProvider client={client}>
      <MantineProvider
        theme={theme}
        defaultColorScheme="auto"
        cssVariablesResolver={v8CssVariablesResolver}
      >
        <ProgressProvider
          height="3px"
          color="var(--mantine-primary-color-filled)"
          options={{ showSpinner: false }}
          shallowRouting
        >
          <RealtimeProvider>{children}</RealtimeProvider>
          <WaveToaster />
        </ProgressProvider>
      </MantineProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

function WaveToaster() {
  const color_scheme = useComputedColorScheme("light");

  return (
    <Toaster
      theme={color_scheme}
      position="top-right"
      expand
      richColors
      duration={3000}
      closeButton
      visibleToasts={5}
      toastOptions={{
        className: "wave-toast"
      }}
    />
  );
}
