import type { MantineThemeComponents } from "@mantine/core";
import { Badge, Button, Card, InputWrapper, Paper } from "@mantine/core";

export const styles: MantineThemeComponents = {
  Paper: Paper.extend({
    defaultProps: {
      p: 28,
      withBorder: true,
      radius: "lg"
    },
    styles: {
      root: {
        borderColor: "var(--wave-border)",
        backgroundColor: "var(--wave-surface)",
        boxShadow: "var(--wave-shadow)"
      }
    }
  }),
  Card: Card.extend({
    defaultProps: {
      withBorder: true,
      radius: "lg",
      p: "lg"
    },
    styles: {
      root: {
        borderColor: "var(--wave-border)",
        backgroundColor: "var(--wave-surface)",
        boxShadow: "var(--wave-shadow)"
      }
    }
  }),
  Button: Button.extend({
    defaultProps: {
      radius: "md"
    }
  }),
  Badge: Badge.extend({
    defaultProps: {
      radius: "sm",
      tt: "uppercase"
    }
  }),
  InputWrapper: InputWrapper.extend({
    styles: {
      error: {
        fontSize: "14px"
      }
    }
  })
};
