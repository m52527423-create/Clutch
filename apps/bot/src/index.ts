import { config } from 'dotenv'
import { Bot, InlineKeyboard } from 'grammy'

config({ path: new URL('../../../.env', import.meta.url).pathname })

const token = process.env.BOT_TOKEN
const appUrl = process.env.MINIAPP_URL

if (!token) {
  console.error('Нет BOT_TOKEN. Скопируй .env.example в .env и впиши токен из @BotFather.')
  process.exit(1)
}

const bot = new Bot(token)

const openApp = () =>
  appUrl ? new InlineKeyboard().webApp('🎮 Открыть Clutch', appUrl) : new InlineKeyboard().text('Мини-апп ещё не задеплоен', 'noop')

bot.command('start', async (ctx) => {
  const name = ctx.from?.first_name ?? 'игрок'
  await ctx.reply(
    [
      `Здарова, ${name}! 👋`,
      '',
      '<b>Clutch</b> — рейтинговые матчи 5×5 по Standoff 2 (WalkerX 0.28.0).',
      '',
      '• Честный баланс команд по ELO',
      '• Драфт капитанов и бан карт',
      '• Пати, лиги, голда и призы',
      '',
      'Жми кнопку ниже 👇',
    ].join('\n'),
    { parse_mode: 'HTML', reply_markup: openApp() },
  )
})

bot.command('help', (ctx) =>
  ctx.reply(
    [
      '<b>Как это работает</b>',
      '1. Находишь матч в мини-аппе',
      '2. Играешь на сервере WalkerX',
      '3. Капитаны загружают скрин итогов',
      '4. Модератор проверяет — тебе начисляются ELO и голда',
    ].join('\n'),
    { parse_mode: 'HTML' },
  ),
)

bot.callbackQuery('noop', (ctx) => ctx.answerCallbackQuery({ text: 'Скоро будет 🔧' }))

bot.catch((err) => console.error('Ошибка бота:', err.error))

await bot.api.setMyCommands([
  { command: 'start', description: 'Открыть Clutch' },
  { command: 'help', description: 'Как это работает' },
])

console.log('Бот запущен')
bot.start()
