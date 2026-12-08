"use client";

import { Button, Group, Paper, Text, ThemeIcon } from "@mantine/core";
import { IconArrowRight, IconWaveSine } from "@tabler/icons-react";
import Link from "next/link";
import { ColorSchemeToggle } from "@/components/color-scheme-toggle";

export function Header() {
  return (
    <Paper withBorder radius="xl" p="md">
      <Group justify="space-between" align="center" wrap="wrap">
        <Group gap={10}>
          <ThemeIcon size={38} radius="xl" color="indigo">
            <IconWaveSine size={20} />
          </ThemeIcon>
          <Text component={Link} href="/" fw={800} className="wave-text-link">
            WavePoll
          </Text>
        </Group>

        <Group gap="sm">
          <ColorSchemeToggle />
          <Button
            component={Link}
            href="/studio"
            color="indigo"
            rightSection={<IconArrowRight size={16} />}
          >
            Open Studio
          </Button>
        </Group>
      </Group>
    </Paper>
  );
}
