import { Link } from '@tanstack/react-router'
import {
  ActionIcon,
  Box,
  Burger,
  Group,
  Progress,
  Text,
  UnstyledButton,
} from '@mantine/core'
import {
  ArrowLeft,
  Bookmark,
  Maximize2,
  MoreHorizontal,
  SlidersHorizontal,
} from 'lucide-react'
import { chapterMeta } from '../../data/mock'

interface ReaderToolbarProps {
  burgerOpened: boolean
  onBurgerClick: () => void
}

export function ReaderToolbar({ burgerOpened, onBurgerClick }: ReaderToolbarProps) {
  return (
    <Group h="100%" px="md" justify="space-between" wrap="nowrap">
      <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
        <Burger opened={burgerOpened} onClick={onBurgerClick} hiddenFrom="sm" size="sm" />
        <ActionIcon component={Link} to="/" variant="subtle" color="gray" radius="xl">
          <ArrowLeft size={17} />
        </ActionIcon>
        <Box style={{ minWidth: 0 }} visibleFrom="xs">
          <Text size="sm" fw={600} truncate>
            {chapterMeta.storyTitle}
          </Text>
          <Text size="xs" c="dimmed" truncate>
            by {chapterMeta.author}
          </Text>
        </Box>
      </Group>

      <Group gap={8} wrap="nowrap" visibleFrom="sm">
        <Progress value={chapterMeta.percentComplete} w={120} size={6} color="ember" />
        <Text size="xs" c="dimmed">
          {chapterMeta.percentComplete}%
        </Text>
        <Text size="xs" c="dimmed">
          · {chapterMeta.minutesLeft} min left
        </Text>
      </Group>

      <Group gap={4} wrap="nowrap">
        <UnstyledButton
          fw={700}
          fz="sm"
          px={8}
          style={{ height: 34, display: 'flex', alignItems: 'center', borderRadius: 999 }}
        >
          Aa
        </UnstyledButton>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
          <Bookmark size={16} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" visibleFrom="xs">
          <SlidersHorizontal size={16} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" visibleFrom="xs">
          <Maximize2 size={16} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
          <MoreHorizontal size={16} />
        </ActionIcon>
      </Group>
    </Group>
  )
}
