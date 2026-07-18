import type { ReactNode } from 'react'
import { AppShell } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

interface HeaderRenderProps {
  burgerOpened: boolean
  onBurgerClick: () => void
}

interface AppLayoutProps {
  children: ReactNode
  header?: (props: HeaderRenderProps) => ReactNode
}

export function AppLayout({ children, header }: AppLayoutProps) {
  const [opened, { toggle }] = useDisclosure()
  const headerProps: HeaderRenderProps = { burgerOpened: opened, onBurgerClick: toggle }

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{
        width: 260,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding={0}
    >
      <AppShell.Header>
        {header ? header(headerProps) : <Topbar {...headerProps} />}
      </AppShell.Header>
      <AppShell.Navbar>
        <Sidebar />
      </AppShell.Navbar>
      <AppShell.Main bg="var(--mantine-color-gray-0)">
        {children}
      </AppShell.Main>
    </AppShell>
  )
}
