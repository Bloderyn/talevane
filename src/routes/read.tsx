import { Fragment, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Button,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
  UnstyledButton,
} from '@mantine/core'
import {
  ArrowLeft,
  ArrowRight,
  Feather,
  Heart,
  Info,
  List,
  MessageCircle,
  Wand2,
} from 'lucide-react'
import { AppLayout } from '../components/layout/AppLayout'
import { ReaderToolbar } from '../components/layout/ReaderToolbar'
import {
  chapterComments,
  chapterIllustrationCaption,
  chapterMeta,
  chapterParagraphs,
  chapterParagraphsAfterImage,
  currentUser,
  readerChapters,
  readerQuickLinks,
  readerWorldNote,
  writersNote,
} from '../data/mock'

export const Route = createFileRoute('/read')({ component: ReaderPage })

const glossaryTerms = ['void spaces', 'foundry masters', 'silence architecture']

function renderWithGlossary(text: string) {
  const pattern = new RegExp(`(${glossaryTerms.join('|')})`, 'gi')
  const parts = text.split(pattern)
  return parts.map((part, i) => {
    const isTerm = glossaryTerms.some((t) => t.toLowerCase() === part.toLowerCase())
    return (
      <Fragment key={i}>
        {isTerm ? (
          <Text
            component="span"
            c="ember"
            fw={600}
            style={{ textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'default' }}
          >
            {part}
          </Text>
        ) : (
          part
        )}
      </Fragment>
    )
  })
}

function ReaderPage() {
  return (
    <AppLayout header={(props) => <ReaderToolbar {...props} />}>
      <Box p="lg" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Group align="flex-start" gap="xl" wrap="wrap">
          <Box style={{ flex: '3 1 560px', minWidth: 0 }}>
            <ChapterContent />
            <ContinueNav />
            <WritersNoteCard />
            <CommentsSection />
          </Box>
          <Box style={{ flex: '1 1 260px', maxWidth: 300 }}>
            <RightPanel />
          </Box>
        </Group>
      </Box>
    </AppLayout>
  )
}

function ChapterContent() {
  return (
    <Box mb="xl">
      <Text size="xs" fw={700} tt="uppercase" c="ember" ta="center" mb={4}>
        Chapter {chapterMeta.chapterNumber}
      </Text>
      <Title order={1} ff="Fraunces, serif" fw={600} fz={34} ta="center" mb={8}>
        {chapterMeta.chapterTitle}
      </Title>
      <Text ta="center" fs="italic" c="dimmed" mb="lg">
        {chapterMeta.subtitle}
      </Text>
      <Divider mb="xl" w={64} mx="auto" />

      <Stack gap="md">
        {chapterParagraphs.map((p, i) => (
          <Text key={i} size="md" lh={1.75}>
            {renderWithGlossary(p)}
          </Text>
        ))}
      </Stack>

      <Box
        my="xl"
        style={{
          height: 320,
          borderRadius: 'var(--mantine-radius-lg)',
          background: 'linear-gradient(165deg, #211a16 0%, #453a32 55%, #6b5640 100%)',
        }}
      />
      <Text ta="center" size="xs" fs="italic" c="dimmed" mb="xl">
        {chapterIllustrationCaption}
      </Text>

      <Stack gap="md">
        {chapterParagraphsAfterImage.map((p, i) => (
          <Text key={i} size="md" lh={1.75}>
            {renderWithGlossary(p)}
          </Text>
        ))}
      </Stack>
    </Box>
  )
}

function ContinueNav() {
  const prev = readerChapters.find((c) => c.number === chapterMeta.chapterNumber - 1)
  const next = readerChapters.find((c) => c.number === chapterMeta.chapterNumber + 1)

  return (
    <Paper withBorder radius="lg" p="md" mb="xl">
      <Group justify="space-between" wrap="wrap" gap="md">
        <UnstyledButton style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ArrowLeft size={16} />
          <Box>
            <Text size="xs" c="dimmed">
              Chapter {prev?.number}
            </Text>
            <Text size="sm" fw={600}>
              {prev?.title}
            </Text>
          </Box>
        </UnstyledButton>

        <Button color="ember" radius="xl">
          Continue Chapter {next?.number}
        </Button>

        <UnstyledButton style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Box style={{ textAlign: 'right' }}>
            <Text size="xs" c="dimmed">
              Chapter {next?.number}
            </Text>
            <Text size="sm" fw={600}>
              {next?.title}
            </Text>
          </Box>
          <ArrowRight size={16} />
        </UnstyledButton>
      </Group>
    </Paper>
  )
}

function WritersNoteCard() {
  return (
    <Paper withBorder radius="lg" p="lg" mb="xl">
      <Group gap={8} mb="sm">
        <Feather size={15} />
        <Text fw={700} size="sm">
          Writer's Note
        </Text>
      </Group>
      <Text fs="italic" c="dimmed" mb="xs">
        "{writersNote.text}"
      </Text>
      <Text size="sm" fw={600}>
        — {writersNote.author}
      </Text>
    </Paper>
  )
}

function CommentsSection() {
  return (
    <Box>
      <Text fw={700} size="lg" mb="md">
        Comments (12)
      </Text>
      <Group align="flex-start" gap="sm" mb="lg">
        <Avatar color="ember" radius="xl" size={36}>
          {currentUser.initials}
        </Avatar>
        <TextInput
          placeholder="Share your thoughts on this chapter..."
          radius="xl"
          style={{ flex: 1 }}
        />
      </Group>

      <Stack gap="lg">
        {chapterComments.map((comment) => (
          <Group key={comment.name} align="flex-start" gap="sm" wrap="nowrap">
            <Avatar color="dark" radius="xl" size={36}>
              {comment.name.charAt(0)}
            </Avatar>
            <Box style={{ flex: 1 }}>
              <Group gap={6}>
                <Text size="sm" fw={700}>
                  {comment.name}
                </Text>
                <Text size="xs" c="dimmed">
                  {comment.timeAgo}
                </Text>
              </Group>
              <Text size="sm" mb={6}>
                {comment.text}
              </Text>
              <Group gap="md">
                <UnstyledButton fz="xs" fw={600} c="dimmed">
                  Reply
                </UnstyledButton>
                <Group gap={4}>
                  <Heart size={13} />
                  <Text size="xs" c="dimmed">
                    {comment.likes}
                  </Text>
                </Group>
              </Group>
            </Box>
          </Group>
        ))}
      </Stack>

      <UnstyledButton c="ember" fw={600} fz="sm" mt="md">
        View all comments →
      </UnstyledButton>
    </Box>
  )
}

type PanelTab = 'contents' | 'comments' | 'info'

function RightPanel() {
  const [tab, setTab] = useState<PanelTab>('contents')

  return (
    <Stack gap="lg" style={{ position: 'sticky', top: 80 }}>
      <Paper withBorder radius="lg" p="md">
        <Group gap={4} mb="sm">
          {(
            [
              { key: 'contents', icon: List },
              { key: 'comments', icon: MessageCircle },
              { key: 'info', icon: Info },
            ] as const
          ).map(({ key, icon: Icon }) => (
            <ActionIcon
              key={key}
              variant={tab === key ? 'light' : 'subtle'}
              color={tab === key ? 'ember' : 'gray'}
              onClick={() => setTab(key)}
              radius="md"
            >
              <Icon size={15} />
            </ActionIcon>
          ))}
        </Group>

        {tab === 'contents' && (
          <>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
              Contents
            </Text>
            <Stack gap={2}>
              {readerChapters.map((chapter) => (
                <UnstyledButton
                  key={chapter.number}
                  p={8}
                  style={{
                    borderRadius: 'var(--mantine-radius-sm)',
                    borderLeft: chapter.active
                      ? '2px solid var(--mantine-color-ember-6)'
                      : '2px solid transparent',
                    background: chapter.active ? 'var(--mantine-color-ember-0)' : undefined,
                  }}
                >
                  <Text
                    size="sm"
                    fw={chapter.active ? 700 : 500}
                    c={chapter.active ? 'ember' : undefined}
                  >
                    {chapter.title}
                  </Text>
                </UnstyledButton>
              ))}
            </Stack>
          </>
        )}

        {tab === 'comments' && (
          <>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
              Recent comments
            </Text>
            <Stack gap="sm">
              {chapterComments.map((comment) => (
                <Box key={comment.name}>
                  <Text size="sm" fw={700}>
                    {comment.name}
                  </Text>
                  <Text size="xs" c="dimmed" lineClamp={2}>
                    {comment.text}
                  </Text>
                </Box>
              ))}
            </Stack>
          </>
        )}

        {tab === 'info' && (
          <>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
              About this story
            </Text>
            <Text size="sm" fw={700}>
              {chapterMeta.storyTitle}
            </Text>
            <Text size="xs" c="dimmed" mb="xs">
              by {chapterMeta.author}
            </Text>
            <Group gap={6}>
              <Badge variant="light" color="gray" size="xs">
                Dark Fantasy
              </Badge>
              <Badge variant="light" color="gray" size="xs">
                Mystery
              </Badge>
            </Group>
          </>
        )}
      </Paper>

      <Paper withBorder radius="lg" p="md">
        <Group gap={8} mb="xs">
          <Wand2 size={15} />
          <Text fw={700} size="sm">
            {readerWorldNote.title}
          </Text>
        </Group>
        <Text size="sm" c="dimmed" mb="sm">
          {readerWorldNote.text}
        </Text>
        <UnstyledButton c="ember" fw={600} fz="sm">
          {readerWorldNote.linkLabel} →
        </UnstyledButton>
      </Paper>

      <Paper withBorder radius="lg" p="md">
        <Text size="xs" fw={700} tt="uppercase" c="dimmed" mb="xs">
          Quick Links
        </Text>
        <Stack gap={6}>
          {readerQuickLinks.map((link) => (
            <UnstyledButton key={link} fz="sm" fw={500}>
              {link}
            </UnstyledButton>
          ))}
        </Stack>
      </Paper>
    </Stack>
  )
}
