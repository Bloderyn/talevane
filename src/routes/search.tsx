import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Accordion,
  Badge,
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  Group,
  Paper,
  Select,
  Slider,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core'
import {
  ArrowRight,
  Bookmark,
  Eye,
  Lightbulb,
  List,
  Search,
  Star,
  X,
} from 'lucide-react'
import { AppLayout } from '../components/layout/AppLayout'
import {
  filterTips,
  genreFilters,
  popularTags,
  searchResults,
  statusFilters,
  suggestedSearches,
  tagFilters,
} from '../data/mock'

export const Route = createFileRoute('/search')({
  validateSearch: (search: Record<string, unknown>): { q: string } => ({
    q:
      typeof search.q === 'string' && search.q.length > 0
        ? search.q
        : 'dark fantasy',
  }),
  component: SearchPage,
})

function SearchPage() {
  const { q } = Route.useSearch()

  return (
    <AppLayout>
      <Box p="lg" style={{ maxWidth: 1440, margin: '0 auto' }}>
        <Group align="flex-start" gap="lg" wrap="wrap">
          <Box style={{ flex: '1 1 260px', maxWidth: 300 }}>
            <FilterSidebar query={q} />
          </Box>
          <Box style={{ flex: '3 1 520px', minWidth: 0 }}>
            <ResultsPanel query={q} />
          </Box>
          <Box style={{ flex: '1 1 260px', maxWidth: 320 }}>
            <SuggestionsSidebar />
          </Box>
        </Group>
      </Box>
    </AppLayout>
  )
}

function FilterSidebar({ query }: { query: string }) {
  return (
    <Paper withBorder radius="lg" p="md">
      <Group justify="space-between" mb="sm">
        <Text fw={700} size="sm">
          Refine your search
        </Text>
        <UnstyledButton c="ember" fz="xs" fw={600}>
          Clear all
        </UnstyledButton>
      </Group>
      <Badge
        variant="light"
        color="ember"
        radius="sm"
        rightSection={<X size={12} style={{ cursor: 'pointer' }} />}
        mb="md"
      >
        {query}
      </Badge>

      <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
        Genres
      </Text>
      <Stack gap={8} mb="md">
        {genreFilters.map((genre) => (
          <Group key={genre.name} justify="space-between">
            <Checkbox
              label={genre.name}
              defaultChecked={genre.checked}
              size="sm"
              color="ember"
            />
            <Text size="xs" c="dimmed">
              {genre.count}
            </Text>
          </Group>
        ))}
        <UnstyledButton c="ember" fz="xs" fw={600}>
          Show more
        </UnstyledButton>
      </Stack>

      <Divider mb="md" />

      <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
        Tags
      </Text>
      <Chip.Group multiple defaultValue={['magic', 'vampires']}>
        <Group gap={6} mb="xs">
          {tagFilters.map((tag) => (
            <Chip key={tag} value={tag} size="xs" color="ember" radius="sm">
              {tag}
            </Chip>
          ))}
        </Group>
      </Chip.Group>
      <UnstyledButton c="ember" fz="xs" fw={600} mb="md" display="block">
        More tags
      </UnstyledButton>

      <Divider mb="md" />

      <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
        Status
      </Text>
      <Stack gap={8} mb="md">
        {statusFilters.map((status) => (
          <Group key={status.name} justify="space-between">
            <Checkbox
              label={status.name}
              defaultChecked={status.checked}
              size="sm"
              color="ember"
            />
            <Text size="xs" c="dimmed">
              {status.count}
            </Text>
          </Group>
        ))}
      </Stack>

      <Divider mb="md" />

      <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="sm">
        Length
      </Text>
      <Slider
        defaultValue={12}
        color="ember"
        label={null}
        mb={4}
        styles={{ markLabel: { display: 'none' } }}
      />
      <Group justify="space-between" mb="md">
        <Text size="xs" c="dimmed">
          0
        </Text>
        <Text size="xs" c="dimmed">
          500K+ words
        </Text>
      </Group>

      <Divider mb="md" />

      <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
        Language
      </Text>
      <Select
        data={['English', 'French', 'Spanish', 'German']}
        defaultValue="English"
        mb="md"
        radius="md"
      />

      <Accordion multiple chevronPosition="right" variant="separated" mb="md">
        <Accordion.Item value="popularity">
          <Accordion.Control>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed">
              Popularity
            </Text>
          </Accordion.Control>
        </Accordion.Item>
        <Accordion.Item value="updated">
          <Accordion.Control>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed">
              Updated
            </Text>
          </Accordion.Control>
        </Accordion.Item>
        <Accordion.Item value="maturity">
          <Accordion.Control>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed">
              Maturity
            </Text>
          </Accordion.Control>
        </Accordion.Item>
      </Accordion>

      <Button color="ember" fullWidth radius="xl">
        Apply filters · 18,243 results
      </Button>
    </Paper>
  )
}

function ResultsPanel({ query }: { query: string }) {
  return (
    <Box>
      <Group justify="space-between" align="flex-start" mb="lg" wrap="wrap">
        <Box>
          <Title order={2} fz={26} ff="Fraunces, serif" fw={600}>
            Search results for "{query}"
          </Title>
          <Text size="sm" c="dimmed">
            18,243 stories found
          </Text>
        </Box>
        <Group gap={6} align="center">
          <Text size="sm" c="dimmed">
            Sort by:
          </Text>
          <Select
            data={['Relevance', 'Most Popular', 'Newest', 'Recently Updated']}
            defaultValue="Relevance"
            radius="md"
            w={170}
          />
        </Group>
      </Group>

      <Stack gap="md">
        {searchResults.map((story) => (
          <SearchResultCard key={story.title} story={story} />
        ))}
      </Stack>
    </Box>
  )
}

function SearchResultCard({ story }: { story: (typeof searchResults)[number] }) {
  return (
    <Paper withBorder radius="lg" p="md">
      <Group align="flex-start" wrap="nowrap" gap="md">
        <Box
          style={{
            width: 92,
            height: 122,
            borderRadius: 10,
            flexShrink: 0,
            background: story.gradient,
            position: 'relative',
          }}
        >
          {story.badge && (
            <Badge
              color="ember"
              variant="filled"
              size="xs"
              style={{ position: 'absolute', top: 8, left: 8 }}
            >
              {story.badge}
            </Badge>
          )}
        </Box>

        <Box style={{ flex: 1, minWidth: 0 }}>
          <Group justify="space-between" align="flex-start" wrap="nowrap">
            <Box style={{ minWidth: 0 }}>
              <Group gap={6}>
                <Text fw={700} size="lg" truncate>
                  {story.title}
                </Text>
              </Group>
              <Text size="sm" c="dimmed" mb={6}>
                by {story.author}
                {story.verified ? ' ✓' : ''}
              </Text>
            </Box>
            <Stack gap={2} align="flex-end" style={{ flexShrink: 0 }}>
              <Badge
                color={story.status === 'ONGOING' ? 'green' : 'gray'}
                variant="light"
                size="sm"
              >
                {story.status}
              </Badge>
              <Text size="xs" c="dimmed">
                {story.updated}
              </Text>
            </Stack>
          </Group>

          <Text size="sm" c="dimmed" lineClamp={2} mb="xs">
            {story.description}
          </Text>

          <Group gap={6} mb="sm">
            {story.tags.map((tag) => (
              <Badge key={tag} variant="light" color="gray" size="xs" radius="sm">
                {tag}
              </Badge>
            ))}
          </Group>

          <Group justify="space-between" align="center">
            <Group gap="md">
              <Group gap={4}>
                <Star size={13} />
                <Text size="xs" c="dimmed">
                  {story.rating}
                </Text>
              </Group>
              <Group gap={4}>
                <Eye size={13} />
                <Text size="xs" c="dimmed">
                  {story.views}
                </Text>
              </Group>
              <Group gap={4}>
                <List size={13} />
                <Text size="xs" c="dimmed">
                  {story.chapters}
                </Text>
              </Group>
              <Group gap={4}>
                <Bookmark size={13} />
                <Text size="xs" c="dimmed">
                  {story.lists}
                </Text>
              </Group>
            </Group>
            <Group gap="xs">
              <UnstyledButton
                aria-label="Bookmark"
                style={{
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--mantine-radius-md)',
                  border: '1px solid var(--mantine-color-default-border)',
                }}
              >
                <Bookmark size={15} />
              </UnstyledButton>
              <Button component={Link} to="/read" color="ember" radius="xl" size="sm">
                Read now
              </Button>
            </Group>
          </Group>
        </Box>
      </Group>
    </Paper>
  )
}

function SuggestionsSidebar() {
  return (
    <Stack gap="lg">
      <Paper withBorder radius="lg" p="md">
        <Text fw={700} size="sm" mb="sm">
          Suggested searches
        </Text>
        <Stack gap={6}>
          {suggestedSearches.map((s) => (
            <UnstyledButton key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Search size={13} />
              <Text size="sm">{s}</Text>
            </UnstyledButton>
          ))}
        </Stack>
      </Paper>

      <Paper withBorder radius="lg" p="md">
        <Text fw={700} size="sm" mb="sm">
          Popular tags
        </Text>
        <Group gap={6}>
          {popularTags.map((tag) => (
            <Badge key={tag.name} variant="light" color="gray" radius="sm">
              {tag.name} {tag.count}
            </Badge>
          ))}
        </Group>
      </Paper>

      <Paper withBorder radius="lg" p="md">
        <Text fw={700} size="sm" mb="sm">
          Filter tips
        </Text>
        <Stack gap="sm">
          {filterTips.map((tip) => (
            <Group key={tip} gap={8} align="flex-start" wrap="nowrap">
              <Lightbulb size={14} style={{ flexShrink: 0, marginTop: 2 }} />
              <Text size="xs" c="dimmed">
                {tip}
              </Text>
            </Group>
          ))}
        </Stack>
      </Paper>

      <Paper
        radius="lg"
        p="md"
        style={{
          background: 'linear-gradient(150deg, #211a16, #453a32)',
          color: 'white',
        }}
      >
        <Text fw={700} size="sm" mb={4} c="white">
          Can't find what you're looking for?
        </Text>
        <Text size="xs" c="var(--mantine-color-parchment-2)" mb="sm">
          Create a story request and our community might write it for you.
        </Text>
        <Button
          color="ember"
          radius="xl"
          size="sm"
          rightSection={<ArrowRight size={14} />}
        >
          Request a story
        </Button>
      </Paper>
    </Stack>
  )
}
