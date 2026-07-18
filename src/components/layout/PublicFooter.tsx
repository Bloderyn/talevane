import {
  Box,
  Button,
  Group,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
  UnstyledButton,
} from '@mantine/core'
import { Feather, Github, Instagram, MessageCircle, Twitter } from 'lucide-react'

const linkColumns = [
  {
    heading: 'Explore',
    links: ['Discover', 'Stories', 'Characters', 'Timeline', 'Maps', 'Gallery'],
  },
  {
    heading: 'Write',
    links: ['Studio', 'World Builder', 'Templates', 'Writing Prompts', 'Resources'],
  },
  {
    heading: 'Community',
    links: ['Discussions', "Writers' Corner", 'Events', 'Guidelines', 'Blog'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Contact', 'Terms of Service'],
  },
]

export function PublicFooter() {
  return (
    <Box
      component="footer"
      style={{
        background: 'var(--mantine-color-ink-8)',
        color: 'var(--mantine-color-parchment-1)',
      }}
    >
      <Box
        px="lg"
        py={48}
        style={{ maxWidth: 1400, margin: '0 auto' }}
      >
        <SimpleGrid cols={{ base: 1, sm: 2, md: 6 }} spacing="xl" mb={40}>
          <Stack gap="xs" style={{ gridColumn: 'span 2' }}>
            <Group gap={8}>
              <ThemeIcon variant="light" color="ember" size={30} radius="md">
                <Feather size={16} />
              </ThemeIcon>
              <Text fw={700} ff="Fraunces, serif" c="white">
                Athenaeum
              </Text>
            </Group>
            <Text size="sm" c="var(--mantine-color-parchment-3)">
              A sanctuary for storytellers and dreamers.
            </Text>
            <Group gap="xs" mt="xs">
              {[Instagram, Twitter, MessageCircle, Github].map((Icon, i) => (
                <UnstyledButton
                  key={i}
                  style={{
                    width: 32,
                    height: 32,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 999,
                    border: '1px solid rgba(250,247,242,0.16)',
                    color: 'var(--mantine-color-parchment-2)',
                  }}
                >
                  <Icon size={15} />
                </UnstyledButton>
              ))}
            </Group>
          </Stack>

          {linkColumns.map((col) => (
            <Stack gap={8} key={col.heading}>
              <Text size="xs" fw={700} tt="uppercase" c="var(--mantine-color-parchment-3)">
                {col.heading}
              </Text>
              {col.links.map((link) => (
                <UnstyledButton key={link} fz="sm" c="var(--mantine-color-parchment-1)">
                  {link}
                </UnstyledButton>
              ))}
            </Stack>
          ))}
        </SimpleGrid>

        <Box
          style={{
            borderTop: '1px solid rgba(250,247,242,0.12)',
            paddingTop: 24,
          }}
        >
          <Group justify="space-between" wrap="wrap" gap="md" mb={16}>
            <Text size="sm" c="var(--mantine-color-parchment-3)">
              Get writing tips, prompts, and news from Athenaeum.
            </Text>
            <Group gap={8}>
              <TextInput
                placeholder="Your email address"
                radius="xl"
                styles={{
                  input: {
                    background: 'rgba(250,247,242,0.06)',
                    borderColor: 'rgba(250,247,242,0.18)',
                    color: 'white',
                  },
                }}
              />
              <Button color="ember" radius="xl">
                Subscribe
              </Button>
            </Group>
          </Group>
          <Text size="xs" c="var(--mantine-color-parchment-4)">
            © 2026 Athenaeum. All rights reserved.
          </Text>
        </Box>
      </Box>
    </Box>
  )
}
