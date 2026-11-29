
import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    const keyboard = new InlineKeyboard()
      .text("🛒 خرید اشتراک", "buy").row()
      .text("🔄 تمدید اشتراک", "renew").row()
      .text("👤 حساب کاربری", "account").row()
      .text("💰 کیف پول", "wallet").row()
      .text("📚 راهنما", "guide").row()
      .text("🎧 پشتیبانی", "support")

    await ctx.reply(
      `سلام ${ctx.from?.first_name ?? "دوست من"} 👋

به Nexora VPN خوش اومدی 🌐

برای استفاده از خدمات، یکی از گزینه‌های زیر رو انتخاب کن.`,
      { reply_markup: keyboard }
    )
  })

  bot.command("help", (ctx) =>
    ctx.reply("برای شروع از دستور /start استفاده کن.")
  )

  bot.callbackQuery("buy", (ctx) =>
    ctx.answerCallbackQuery({ text: "بخش خرید به‌زودی فعال می‌شود." })
  )

  bot.callbackQuery("renew", (ctx) =>
    ctx.answerCallbackQuery({ text: "بخش تمدید به‌زودی فعال می‌شود." })
  )

  bot.callbackQuery("account", (ctx) =>
    ctx.answerCallbackQuery({ text: "بخش حساب کاربری به‌زودی فعال می‌شود." })
  )

  bot.callbackQuery("wallet", (ctx) =>
    ctx.answerCallbackQuery({ text: "بخش کیف پول به‌زودی فعال می‌شود." })
  )

  bot.callbackQuery("guide", (ctx) =>
    ctx.answerCallbackQuery({ text: "برای راهنما با پشتیبانی تماس بگیر." })
  )

  bot.callbackQuery("support", (ctx) =>
    ctx.answerCallbackQuery({ text: "آیدی پشتیبانی را بعداً تنظیم می‌کنیم." })
  )
}
