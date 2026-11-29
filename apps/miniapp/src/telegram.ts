// Тонкая обёртка над Telegram WebApp API. Вне Telegram (в браузере) всё безопасно ничего не делает.

type HapticStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'

interface TgWebApp {
  ready(): void
  expand(): void
  setHeaderColor?(color: string): void
  setBackgroundColor?(color: string): void
  initDataUnsafe?: { user?: { id: number; first_name: string; username?: string; photo_url?: string } }
  HapticFeedback?: {
    impactOccurred(style: HapticStyle): void
    notificationOccurred(type: 'error' | 'success' | 'warning'): void
    selectionChanged(): void
  }
}

const tg: TgWebApp | undefined = (window as unknown as { Telegram?: { WebApp?: TgWebApp } }).Telegram?.WebApp

export function initTelegram() {
  if (!tg) return
  tg.ready()
  tg.expand()
  tg.setHeaderColor?.('#0a0a0d')
  tg.setBackgroundColor?.('#0a0a0d')
}

export const tgUser = tg?.initDataUnsafe?.user

export const haptic = {
  tap: () => tg?.HapticFeedback?.impactOccurred('light'),
  press: () => tg?.HapticFeedback?.impactOccurred('medium'),
  select: () => tg?.HapticFeedback?.selectionChanged(),
  success: () => tg?.HapticFeedback?.notificationOccurred('success'),
}
