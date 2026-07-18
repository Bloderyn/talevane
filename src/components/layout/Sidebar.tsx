import { Link, useLocation } from '@tanstack/react-router'
import {
  Avatar,
  Box,
  Group,
  NavLink,
  ScrollArea,
  Stack,
  Text,
  ThemeIcon,
  UnstyledButton,
  useMantineColorScheme,
} from '@mantine/core'
import {
  Bookmark,
  Clock,
  Feather,
  Folders,
  Home,
  Library,
  Moon,
  Plus,
  Sun,
} from 'lucide-react'
import { communities, currentUser } from '../../data/mock'

const primaryLinks = [
  { label: 'Home', icon: Home, to: '/' as const, live: true },
  { label: 'Library', icon: Library, live: false },
  { label: 'Bookmarks', icon: Bookmark, live: false },
  { label: 'Collections', icon: Folders, live: false },
  { label: 'History', icon: Clock, live: false },
]

export function Sidebar() {
  const location = useLocation()
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  const isDark = colorScheme === 'dark'

  return (
    <Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <Group gap="xs" px="md" py="lg">
        <ThemeIcon variant="light" color="ember" size={34} radius="md">
          <Feather size={18} />
        </ThemeIcon>
        <Box>
          <Text fw={700} ff="Fraunces, serif" size="md" lh={1.1}>
            Athenaeum
          </Text>
          <Text size="9px" tt="uppercase" fw={700} c="dimmed" lh={1}>
            Stories live here
          </Text>
        </Box>
      </Group>

      <ScrollArea style={{ flex: 1 }} px="sm" scrollbarSize={6}>
        <Stack gap={2}>
          {primaryLinks.map((item) =>
            item.live ? (
              <NavLink
                key={item.label}
                component={Link}
                to={item.to}
                label={item.label}
                leftSection={<item.icon size={17} strokeWidth={2} />}
                active={location.pathname === item.to}
                variant="light"
                color="ember"
                fw={600}
                style={{ borderRadius: 'var(--mantine-radius-sm)' }}
              />
            ) : (
              <UnstyledButton
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '9px 12px',
                  borderRadius: 'var(--mantine-radius-sm)',
                  color: 'var(--mantine-color-dimmed)',
                }}
                className="sidebar-inert-link"
              >
                <item.icon size={17} strokeWidth={2} />
                <Text size="sm" fw={600} c="dimmed">
                  {item.label}
                </Text>
              </UnstyledButton>
            ),
          )}
        </Stack>

        <Text
          size="10px"
          tt="uppercase"
          fw={700}
          c="dimmed"
          mt="lg"
          mb={6}
          px={12}
          style={{ letterSpacing: '0.06em' }}
        >
          Communities
        </Text>
        <Stack gap={2} mb="lg">
          {communities.map((community) => (
            <UnstyledButton
              key={community.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 12px',
                borderRadius: 'var(--mantine-radius-sm)',
              }}
              className="sidebar-inert-link"
            >
              <Text component="span" size="sm">
                {community.icon}
              </Text>
              <Text size="sm" fw={500}>
                {community.name}
              </Text>
            </UnstyledButton>
          ))}
          <UnstyledButton
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 12px',
              borderRadius: 'var(--mantine-radius-sm)',
            }}
            className="sidebar-inert-link"
          >
            <Plus size={15} />
            <Text size="sm" fw={500} c="dimmed">
              Discover more
            </Text>
          </UnstyledButton>
        </Stack>
      </ScrollArea>

      <Box
        px="md"
        py="md"
        style={{ borderTop: '1px solid var(--mantine-color-default-border)' }}
      >
        <Text size="xs" fs="italic" c="dimmed" lh={1.4} mb="sm">
          "A reader lives a thousand lives before he dies. The man who never
          reads lives only one."
          <br />
          <Text component="span" size="xs" fw={600}>
            — George R. R. Martin
          </Text>
        </Text>

        <Group justify="space-between" align="center">
          <Group gap="xs">
            <Avatar color="ember" radius="xl" size={32}>
              {currentUser.initials}
            </Avatar>
            <Box>
              <Text size="sm" fw={600} lh={1.1}>
                {currentUser.name}
              </Text>
              <Text size="xs" c="dimmed" lh={1.1}>
                {currentUser.role}
              </Text>
            </Box>
          </Group>
          <UnstyledButton
            aria-label="Toggle color scheme"
            onClick={toggleColorScheme}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 30,
              height: 30,
              borderRadius: 999,
              border: '1px solid var(--mantine-color-default-border)',
            }}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </UnstyledButton>
        </Group>
      </Box>
    </Box>
  )
}
