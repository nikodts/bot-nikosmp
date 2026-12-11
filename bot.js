const mineflayer = require('mineflayer')

function buatBot() {
  const bot = mineflayer.createBot({
    host: 'nikodts.playserver.pro',
    port: 19132,
    username: 'nikoSMP_BOT',
    version: false,
    auth: 'offline'
  })

  bot.on('spawn', () => {
    console.log('Bot udah masuk ke nikosmp.mcsh.gg!')
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
      bot.look(Math.random() * Math.PI * 2, 0)
    }, 20000)
  })

  bot.on('end', () => {
    console.log('Bot ke-disconnect, join lagi 10 detik...')
    setTimeout(buatBot, 10000)
  })

  bot.on('error', (err) => console.log(err))
}

buatBot()
