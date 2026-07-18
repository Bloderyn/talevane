import { Link } from '@tanstack/react-router'
import {
  Box,
  Button,
  Group,
  Text,
  ThemeIcon,
  UnstyledButton,
} from '@mantine/core'
import { Feather, Search } from 'lucide-react'

const navItems = ['Discover', 'Library', 'Communities', 'Write', 'World Explorer', 'Pricing']

export function PublicHeader() {
  return (
    <Box
      component="header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid var(--mantine-color-default-border)',
        background: 'var(--mantine-color-body)',
      }}
    >
      <Group
        justify="space-between"
        wrap="nowrap"
        px="lg"
        py="sm"
        style={{ maxWidth: 1400, margin: '0 auto' }}
      >
        <Link
          to="/welcome"
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <ThemeIcon variant="light" color="ember" size={30} radius="md">
            <Feather size={16} />
          </ThemeIcon>
          <Box>
            <Text fw={700} ff="Fraunces, serif" size="sm" lh={1.1} c="var(--mantine-color-text)">
              Athenaeum
            </Text>
            <Text size="8px" tt="uppercase" fw={700} c="dimmed" lh={1}>
              Stories live here
            </Text>
          </Box>
        </Link>

        <Group gap="lg" visibleFrom="md">
          {navItems.map((item) => (
            <UnstyledButton key={item} fz="sm" fw={600} c="dimmed">
              {item}
            </UnstyledButton>
          ))}
        </Group>

        <Group gap="sm" wrap="nowrap">
          <UnstyledButton
            aria-label="Search"
            visibleFrom="xs"
            style={{
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 999,
            }}
          >
            <Search size={16} />
          </UnstyledButton>
          <Button
            component={Link}
            to="/"
            variant="subtle"
            color="gray"
            radius="xl"
            visibleFrom="xs"
          >
            Log in
          </Button>
          <Button component={Link} to="/" color="ember" radius="xl">
            Sign up
          </Button>
        </Group>
      </Group>
    </Box>
  )
}
