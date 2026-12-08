"use client";

import {
  ActionIcon,
  Menu,
  useComputedColorScheme,
  useMantineColorScheme
} from "@mantine/core";
import {
  IconCheck,
  IconDeviceDesktop,
  IconMoon,
  IconSun
} from "@tabler/icons-react";

const options = [
  { value: "light", label: "Light", icon: <IconSun size={16} /> },
  { value: "dark", label: "Dark", icon: <IconMoon size={16} /> },
  { value: "auto", label: "System", icon: <IconDeviceDesktop size={16} /> }
] as const;

export function ColorSchemeToggle() {
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const computed_color_scheme = useComputedColorScheme("light");
  const current = options.find((option) => option.value === colorScheme);

  return (
    <Menu position="bottom-end" withArrow shadow="md" width={170}>
      <Menu.Target>
        <ActionIcon
          variant="light"
          color="indigo"
          size={36}
          radius="xl"
          aria-label={`Color scheme: ${current?.label ?? "Light"}`}
          title="Change color scheme"
        >
          {computed_color_scheme === "dark" ? (
            <IconMoon size={18} />
          ) : (
            <IconSun size={18} />
          )}
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Appearance</Menu.Label>
        {options.map((option) => (
          <Menu.Item
            key={option.value}
            leftSection={option.icon}
            rightSection={
              colorScheme === option.value ? <IconCheck size={14} /> : null
            }
            onClick={() => setColorScheme(option.value)}
          >
            {option.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
