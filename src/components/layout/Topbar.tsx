import { useEffect, useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { Bell, MessageSquare, Search } from 'lucide-react'
import {
  ActionIcon,
  Burger,
  Group,
  Indicator,
  TextInput,
} from '@mantine/core'

interface TopbarProps {
  burgerOpened: boolean
  onBurgerClick: () => void
}

export function Topbar({ burgerOpened, onBurgerClick }: TopbarProps) {
  const navigate = useNavigate()
  const routeSearch = useSearch({ strict: false }) as { q?: string }
  const [value, setValue] = useState(routeSearch.q ?? '')

  useEffect(() => {
    setValue(routeSearch.q ?? '')
  }, [routeSearch.q])

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && value.trim().length > 0) {
      navigate({ to: '/search', search: { q: value.trim() } })
    }
  }

  return (
    <Group h="100%" px="md" justify="space-between" wrap="nowrap">
      <Group gap="sm" wrap="nowrap">
        <Burger
          opened={burgerOpened}
          onClick={onBurgerClick}
          hiddenFrom="sm"
          size="sm"
        />
        <TextInput
          placeholder="Search stories, worlds, people…"
          leftSection={<Search size={15} />}
          radius="xl"
          w={{ base: 160, sm: 320 }}
          visibleFrom="xs"
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
          onKeyDown={handleKeyDown}
        />
      </Group>

      <Group gap="xs" wrap="nowrap">
        <Indicator color="ember" size={7} offset={5}>
          <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
            <Bell size={18} />
          </ActionIcon>
        </Indicator>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
          <MessageSquare size={18} />
        </ActionIcon>
      </Group>
    </Group>
  )
}
