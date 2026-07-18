import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Badge,
  Box,
  Button,
  Card,
  Group,
  Paper,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core'
import {
  ArrowRight,
  Eye,
  Feather,
  MessageCircle,
  Star,
  X,
} from 'lucide-react'
import { AppLayout } from '../components/layout/AppLayout'
import {
  collections,
  continueReading,
  currentUser,
  exploreWorlds,
  featuredStories,
  libraryItems,
  quoteOfTheDay,
  readingStreak,
} from '../data/mock'

export const Route = createFileRoute('/')({ component: HomeDashboard })

function HomeDashboard() {
  return (
    <AppLayout>
      <Box p="lg" pb={64} style={{ maxWidth: 1320, margin: '0 auto' }}>
        <Stack gap={4} mb="xl">
          <Title order={1} ff="Fraunces, serif" fw={600} fz={{ base: 28, sm: 34 }}>
            Good evening, {currentUser.name}.
          </Title>
          <Text c="dimmed" fz={{ base: 'sm', sm: 'md' }}>
            Every story is a doorway. Where will you go tonight?
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg" mb="xl">
          <ContinueReadingCard />
          <Stack gap="lg">
            <StreakCard />
            <CollectionsCard />
          </Stack>
        </SimpleGrid>

        <Group justify="space-between" mb="md">
          <Box>
            <Title order={3} fz="lg">
              Featured Stories
            </Title>
            <Text size="sm" c="dimmed">
              Handpicked stories from our community
            </Text>
          </Box>
          <UnstyledButton c="ember" fw={600} fz="sm">
            <Group gap={4}>
              View all stories <ArrowRight size={14} />
            </Group>
          </UnstyledButton>
        </Group>
        <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg" mb="xl">
          {featuredStories.map((story) => (
            <FeaturedStoryCard key={story.title} story={story} />
          ))}
        </SimpleGrid>

        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg" mb="xl">
          <Paper withBorder radius="lg" p="lg">
            <Group justify="space-between" mb="md">
              <Title order={3} fz="lg">
                From your library
              </Title>
              <UnstyledButton c="ember" fw={600} fz="sm">
                <Group gap={4}>
                  Go to library <ArrowRight size={14} />
                </Group>
              </UnstyledButton>
            </Group>
            <Stack gap="sm">
              {libraryItems.map((item) => (
                <Group key={item.title} wrap="nowrap" gap="sm">
                  <Box
                    style={{
                      width: 40,
                      height: 54,
                      borderRadius: 6,
                      flexShrink: 0,
                      background: item.gradient,
                    }}
                  />
                  <Box style={{ flex: 1, minWidth: 0 }}>
                    <Text size="sm" fw={600} truncate>
                      {item.title}
                    </Text>
                    <Text size="xs" c="dimmed" mb={4}>
                      {item.author}
                    </Text>
                    <Progress value={item.percentComplete} size={4} color="ember" />
                  </Box>
                  <Text size="xs" c="dimmed">
                    {item.percentComplete}%
                  </Text>
                </Group>
              ))}
            </Stack>
          </Paper>

          <Paper withBorder radius="lg" p="lg">
            <Title order={3} fz="lg" mb={4}>
              Explore worlds
            </Title>
            <Text size="sm" c="dimmed" mb="md">
              Dive deeper into the universes you love
            </Text>
            <SimpleGrid cols={2} spacing="sm">
              {exploreWorlds.map((world) => (
                <UnstyledButton
                  key={world.name}
                  p="sm"
                  style={{
                    border: '1px solid var(--mantine-color-default-border)',
                    borderRadius: 'var(--mantine-radius-md)',
                  }}
                >
                  <Text fz={20} mb={4}>
                    {world.icon}
                  </Text>
                  <Text size="sm" fw={600}>
                    {world.name}
                  </Text>
                </UnstyledButton>
              ))}
            </SimpleGrid>
          </Paper>
        </SimpleGrid>

        <CtaBanner />

        <Text ta="center" fs="italic" c="dimmed" size="sm" mt="xl">
          "{quoteOfTheDay.text}"
          <br />
          <Text component="span" size="sm" fw={600}>
            — {quoteOfTheDay.author}
          </Text>
        </Text>
      </Box>
    </AppLayout>
  )
}

function ContinueReadingCard() {
  return (
    <Card withBorder radius="lg" p="lg" style={{ gridColumn: 'span 2' }}>
      <Group wrap="nowrap" align="flex-start" gap="lg">
        <Box
          style={{
            width: 90,
            height: 130,
            borderRadius: 10,
            flexShrink: 0,
            background: continueReading.coverGradient,
          }}
        />
        <Stack gap={6} style={{ flex: 1, minWidth: 0 }}>
          <Badge variant="light" color="ember" size="sm" w="fit-content">
            Continue reading
          </Badge>
          <Title order={3} fz="xl" lh={1.1}>
            {continueReading.title}
          </Title>
          <Text size="sm" c="dimmed">
            {continueReading.chapterLabel}
          </Text>
          <Text size="sm" fs="italic" c="dimmed" lineClamp={2}>
            "{continueReading.quote}"
          </Text>
          <Group justify="space-between" mt={4}>
            <Text size="xs" c="dimmed">
              {continueReading.percentComplete}% completed
            </Text>
            <Text size="xs" c="dimmed">
              ~{continueReading.minutesLeft} mins left
            </Text>
          </Group>
          <Progress value={continueReading.percentComplete} size={6} color="ember" />
          <Group mt="xs">
            <Button component={Link} to="/read" color="ember" radius="xl">
              Continue Reading
            </Button>
            <Button component={Link} to="/read" variant="subtle" color="gray" radius="xl">
              View Chapter
            </Button>
          </Group>
        </Stack>
      </Group>
    </Card>
  )
}

function StreakCard() {
  return (
    <Paper withBorder radius="lg" p="lg">
      <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
        Reading Streak
      </Text>
      <Group gap={6} align="baseline" mb="sm">
        <Text fz={30}>🔥</Text>
        <Title order={2} fz={28}>
          {readingStreak.days}
        </Title>
        <Text size="sm" c="dimmed">
          days in a row
        </Text>
      </Group>
      <Group gap={6} justify="space-between">
        {readingStreak.week.map((day, i) => (
          <Stack key={i} gap={4} align="center">
            <Text size="10px" c="dimmed">
              {day.label}
            </Text>
            <Box
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: day.active
                  ? 'var(--mantine-color-ember-6)'
                  : 'var(--mantine-color-default-border)',
                border: day.isToday
                  ? '2px solid var(--mantine-color-ember-9)'
                  : 'none',
              }}
            />
          </Stack>
        ))}
      </Group>
    </Paper>
  )
}

function CollectionsCard() {
  return (
    <Paper withBorder radius="lg" p="lg">
      <Group justify="space-between" mb="sm">
        <Text size="xs" fw={700} tt="uppercase" c="dimmed">
          Your Collections
        </Text>
        <UnstyledButton c="ember" fz="xs" fw={600}>
          View all
        </UnstyledButton>
      </Group>
      <Group gap={6}>
        {collections.map((c) => (
          <Badge key={c.name} variant="light" color="gray" radius="sm">
            {c.name} ({c.count})
          </Badge>
        ))}
      </Group>
    </Paper>
  )
}

function FeaturedStoryCard({ story }: { story: (typeof featuredStories)[number] }) {
  return (
    <Card withBorder radius="lg" padding={0} style={{ overflow: 'hidden' }}>
      <Box style={{ height: 150, background: story.gradient, position: 'relative' }}>
        {story.badge && (
          <Badge
            color="ember"
            variant="filled"
            size="xs"
            style={{ position: 'absolute', top: 10, left: 10 }}
          >
            {story.badge}
          </Badge>
        )}
      </Box>
      <Box p="sm">
        <Text size="xs" c="dimmed" mb={2}>
          {story.genre}
        </Text>
        <Text fw={600} size="sm" lineClamp={1} mb={2}>
          {story.title}
        </Text>
        <Text size="xs" c="dimmed" mb="xs">
          by {story.author}
        </Text>
        <Group gap="sm">
          <Group gap={4}>
            <Eye size={12} />
            <Text size="xs" c="dimmed">
              {story.views}
            </Text>
          </Group>
          <Group gap={4}>
            <Star size={12} />
            <Text size="xs" c="dimmed">
              {story.rating}
            </Text>
          </Group>
          <Group gap={4}>
            <MessageCircle size={12} />
            <Text size="xs" c="dimmed">
              {story.comments}
            </Text>
          </Group>
        </Group>
      </Box>
    </Card>
  )
}

function CtaBanner() {
  return (
    <Paper
      radius="lg"
      p="lg"
      mb="xl"
      style={{
        background: 'linear-gradient(120deg, #211a16, #453a32)',
        color: 'var(--mantine-color-parchment-0)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <UnstyledButton
        aria-label="Dismiss"
        style={{ position: 'absolute', top: 14, right: 14, color: 'inherit', opacity: 0.6 }}
      >
        <X size={16} />
      </UnstyledButton>
      <Group justify="space-between" wrap="wrap" gap="md">
        <Box>
          <Title order={3} fz="lg" c="white">
            Bring your stories to life
          </Title>
          <Text size="sm" c="var(--mantine-color-parchment-2)">
            Create, write, and build your world.
          </Text>
        </Box>
        <Button
          color="ember"
          radius="xl"
          leftSection={<Feather size={15} />}
        >
          Start Writing
        </Button>
      </Group>
    </Paper>
  )
}
