const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'chondri.falix.pro', // chondri.falix.pro
  port: 570808,              // 57080
  username: 'AFK_BOT_GURU', 
  version: '1.21.5'          // 1.21.5
})

bot.on('spawn', () => {
  console.log('Бот зашел! Начинаю прыгать каждые 20 секунд.')
  
  // Цикл прыжков, чтобы не кикнуло
  setInterval(() => {
    bot.setControlState('jump', true)
    setTimeout(() => bot.setControlState('jump', false), 500)
    console.log('Прыгнул!')
  }, 20000)
})

bot.on('error', (err) => console.log('Ошибка подключения:', err))
bot.on('end', () => console.log('Бот отключился. Перезапустите консоль.'))
