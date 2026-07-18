import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Avatar,
  Badge,
  Box,
  Button,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core'
import { BookOpen, Feather, Map, Star, Users } from 'lucide-react'
import { PublicHeader } from '../components/layout/PublicHeader'
import { PublicFooter } from '../components/layout/PublicFooter'
import {
  curatedCollections,
  landingStats,
  landingWorlds,
  testimonials,
  weeklyStories,
  whyFeatures,
} from '../data/mock'

export const Route = createFileRoute('/welcome')({ component: LandingPage })

const whyIcons = [Feather, BookOpen, Users, Map]

function LandingPage() {
  return (
    <Box>
      <PublicHeader />
      <HeroSection />
      <WeeklyStoriesSection />
      <ExploreWorldsSection />
      <CollectionsSection />
      <WhySection />
      <TestimonialsSection />
      <CtaSection />
      <PublicFooter />
    </Box>
  )
}

function HeroSection() {
  return (
    <Box
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(900px 500px at 85% 20%, rgba(200,111,46,0.35), transparent 60%), linear-gradient(160deg, #211a16 0%, #171210 55%, #0d0a09 100%)',
        color: 'white',
      }}
    >
      <Box px="lg" pt={80} pb={64} style={{ maxWidth: 1400, margin: '0 auto' }}>
        <Title
          order={1}
          ff="Fraunces, serif"
          fw={600}
          fz={{ base: 36, sm: 52 }}
          maw={640}
          lh={1.05}
          c="white"
          mb="md"
        >
          Every story creates a world.
        </Title>
        <Text size="lg" c="var(--mantine-color-parchment-2)" maw={520} mb="xl">
          Athenaeum is a home for writers and readers to create, explore, and
          lose themselves in extraordinary worlds.
        </Text>
        <Group mb={40}>
          <Button component={Link} to="/" color="ember" radius="xl" size="md">
            Start reading
          </Button>
          <Button
            component={Link}
            to="/"
            variant="outline"
            color="gray"
            radius="xl"
            size="md"
            styles={{ root: { borderColor: 'rgba(250,247,242,0.35)', color: 'white' } }}
          >
            Start writing
          </Button>
        </Group>

        <Group gap="sm" mb={-40}>
          <Avatar.Group>
            {['E', 'S', 'K', 'M'].map((letter) => (
              <Avatar key={letter} color="ember" radius="xl">
                {letter}
              </Avatar>
            ))}
          </Avatar.Group>
          <Box>
            <Group gap={4}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="#eba76e" color="#eba76e" />
              ))}
            </Group>
            <Text size="xs" c="var(--mantine-color-parchment-3)">
              Join 250,000+ storytellers and dreamers
            </Text>
          </Box>
        </Group>
      </Box>

      <Box px="lg" style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', top: 40 }}>
        <Paper
          radius="lg"
          p="lg"
          style={{
            background: 'var(--mantine-color-ink-7)',
            border: '1px solid rgba(250,247,242,0.1)',
          }}
        >
          <SimpleGrid cols={{ base: 2, sm: 4 }}>
            {landingStats.map((stat) => (
              <Stack key={stat.label} gap={0} align="center">
                <Text fw={700} fz={22} c="white">
                  {stat.value}
                </Text>
                <Text size="xs" c="var(--mantine-color-parchment-3)">
                  {stat.label}
                </Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Paper>
      </Box>
      <Box h={56} />
    </Box>
  )
}

function WeeklyStoriesSection() {
  return (
    <Box px="lg" py={64} style={{ maxWidth: 1400, margin: '0 auto' }}>
      <Group justify="space-between" align="flex-end" mb="lg" wrap="wrap">
        <Box>
          <Text size="xs" fw={700} tt="uppercase" c="ember" mb={4}>
            Stories of the week
          </Text>
          <Title order={2} ff="Fraunces, serif" fw={600} fz={28}>
            Handpicked tales you won't forget
          </Title>
        </Box>
        <Text size="sm" fw={600} c="ember">
          Explore more →
        </Text>
      </Group>
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg">
        {weeklyStories.map((story) => (
          <Paper key={story.title} withBorder radius="lg" p={0} style={{ overflow: 'hidden' }}>
            <Box style={{ height: 160, background: story.gradient, position: 'relative' }}>
              <Badge
                color="ember"
                variant="filled"
                size="xs"
                style={{ position: 'absolute', top: 10, left: 10 }}
              >
                {story.badge}
              </Badge>
            </Box>
            <Box p="sm">
              <Text size="xs" c="dimmed" mb={2}>
                {story.genre}
              </Text>
              <Text fw={600} size="sm" mb={2}>
                {story.title}
              </Text>
              <Text size="xs" c="dimmed" mb="xs">
                by {story.author}
              </Text>
              <Group gap="sm">
                <Text size="xs" c="dimmed">
                  👁 {story.views}
                </Text>
                <Text size="xs" c="dimmed">
                  ★ {story.rating}
                </Text>
                <Text size="xs" c="dimmed">
                  💬 {story.comments}
                </Text>
              </Group>
            </Box>
          </Paper>
        ))}
      </SimpleGrid>
    </Box>
  )
}

function ExploreWorldsSection() {
  return (
    <Box style={{ background: 'var(--mantine-color-ink-8)', color: 'white' }}>
      <Box px="lg" py={64} style={{ maxWidth: 1400, margin: '0 auto' }}>
        <Group justify="space-between" align="flex-end" mb="lg" wrap="wrap">
          <Box>
            <Text size="xs" fw={700} tt="uppercase" c="ember" mb={4}>
              Explore incredible worlds
            </Text>
            <Title order={2} ff="Fraunces, serif" fw={600} fz={28} c="white">
              Step beyond the page
            </Title>
            <Text size="sm" c="var(--mantine-color-parchment-3)" maw={420} mt={4}>
              Dive deep into vast universes, rich with lore, complex
              characters, and hidden secrets.
            </Text>
          </Box>
          <Text size="sm" fw={600} c="ember">
            Explore worlds →
          </Text>
        </Group>
        <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg">
          {landingWorlds.map((world) => (
            <Paper
              key={world.name}
              radius="lg"
              p="md"
              style={{ background: world.gradient, minHeight: 170 }}
            >
              <Stack justify="space-between" style={{ height: '100%' }}>
                <ThemeIcon variant="light" color="ember" size={32} radius="md">
                  <Map size={16} />
                </ThemeIcon>
                <Box>
                  <Text fw={700} c="white">
                    {world.name}
                  </Text>
                  <Text size="xs" c="var(--mantine-color-parchment-3)">
                    {world.genre} · {world.stories} Stories
                  </Text>
                </Box>
              </Stack>
            </Paper>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  )
}

function CollectionsSection() {
  return (
    <Box px="lg" py={64} style={{ maxWidth: 1400, margin: '0 auto' }}>
      <Text size="xs" fw={700} tt="uppercase" c="ember" mb={4}>
        Curated collections
      </Text>
      <Title order={2} ff="Fraunces, serif" fw={600} fz={28} mb="lg">
        Find your next obsession
      </Title>
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg">
        {curatedCollections.map((c) => (
          <Paper key={c.name} withBorder radius="lg" p="lg">
            <Text fz={28} mb="sm">
              {c.icon}
            </Text>
            <Text fw={700} mb={4}>
              {c.name}
            </Text>
            <Text size="sm" c="dimmed">
              {c.description}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>
    </Box>
  )
}

function WhySection() {
  return (
    <Box px="lg" py={64} style={{ maxWidth: 1400, margin: '0 auto' }}>
      <Text size="xs" fw={700} tt="uppercase" c="ember" mb={4}>
        Why Athenaeum
      </Text>
      <Title order={2} ff="Fraunces, serif" fw={600} fz={28} mb="xl" maw={480}>
        More than a platform. A sanctuary for stories.
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
        {whyFeatures.map((feature, i) => {
          const Icon = whyIcons[i]
          return (
            <Stack key={feature.title} gap={8}>
              <ThemeIcon variant="light" color="ember" size={38} radius="md">
                <Icon size={18} />
              </ThemeIcon>
              <Text fw={700}>{feature.title}</Text>
              <Text size="sm" c="dimmed">
                {feature.description}
              </Text>
            </Stack>
          )
        })}
      </SimpleGrid>
    </Box>
  )
}

function TestimonialsSection() {
  return (
    <Box style={{ background: 'var(--mantine-color-ink-8)', color: 'white' }}>
      <Box px="lg" py={64} style={{ maxWidth: 1400, margin: '0 auto' }}>
        <Text size="xs" fw={700} tt="uppercase" c="ember" mb={4}>
          Loved by writers and readers
        </Text>
        <Title order={2} ff="Fraunces, serif" fw={600} fz={28} c="white" mb="xl">
          A home for dreamers
        </Title>
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg" mb="lg">
          {testimonials.map((t) => (
            <Paper
              key={t.name}
              radius="lg"
              p="lg"
              style={{ background: 'rgba(250,247,242,0.05)', border: '1px solid rgba(250,247,242,0.1)' }}
            >
              <Text fz={28} c="ember" lh={1} mb="xs">
                "
              </Text>
              <Text size="sm" c="var(--mantine-color-parchment-1)" mb="md">
                {t.quote}
              </Text>
              <Group gap={8}>
                <Avatar color="ember" radius="xl" size={32}>
                  {t.name.charAt(0)}
                </Avatar>
                <Box>
                  <Text size="sm" fw={600} c="white">
                    {t.name}
                  </Text>
                  <Text size="xs" c="var(--mantine-color-parchment-3)">
                    {t.role}
                  </Text>
                </Box>
              </Group>
            </Paper>
          ))}
        </SimpleGrid>
        <Group justify="center" gap={6}>
          {[0, 1, 2].map((i) => (
            <Box
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: i === 0 ? 'var(--mantine-color-ember-5)' : 'rgba(250,247,242,0.3)',
              }}
            />
          ))}
        </Group>
      </Box>
    </Box>
  )
}

function CtaSection() {
  return (
    <Box px="lg" py={48} style={{ maxWidth: 1400, margin: '0 auto' }}>
      <Paper
        radius="lg"
        p={{ base: 'lg', sm: 40 }}
        style={{
          background:
            'linear-gradient(120deg, var(--mantine-color-parchment-1), var(--mantine-color-parchment-0))',
        }}
      >
        <Group justify="space-between" align="center" wrap="wrap" gap="lg">
          <Box>
            <Title order={2} ff="Fraunces, serif" fw={600} fz={26}>
              Your story. Their next adventure.
            </Title>
            <Text c="dimmed" mt={4}>
              Join Athenaeum and be part of a world where stories are written,
              read, and remembered.
            </Text>
          </Box>
          <Group>
            <Button component={Link} to="/" color="ember" radius="xl">
              Start reading
            </Button>
            <Button component={Link} to="/" variant="outline" color="dark" radius="xl">
              Start writing
            </Button>
          </Group>
        </Group>
      </Paper>
    </Box>
  )
}
