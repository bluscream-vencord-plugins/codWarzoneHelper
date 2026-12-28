/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** Everything this plugin matches in V3NOM's messages, buttons and forms. */
export const PATTERNS = {
    /** Discord's permission overwrite type for a single member (0 is a role). */
    memberOverwrite: 1,
    /** How long to wait for the bot to make a channel public before giving up. */
    publicTimeoutMs: 5000,
    /** How long to wait for the bot to block someone after pressing their ban button in the logs. */
    banTimeoutMs: 10_000,
    /** The same for a remembered button, which may no longer work; then the logs are opened as usual. */
    rememberedBanTimeoutMs: 3000,
    /** Where the ban buttons from the voice logs are stored, and for how many channels. */
    banButtonsKey: "CodWarzoneHelper_banButtons",
    maxBanButtonChannels: 20,
    /** Discord's component type for a button. */
    buttonType: 2,
    /** Defaults for the hidden settings and the example preset. */
    defaults: {
        /** ⭐ Call of Duty: Warzone & MW4 | Deutschland */
        guildId: "500074231544152074",
        /** V3NOM */
        botId: "1515388147759059015",
        /** ⚡ REBIRTH VOICE › 「➕」Kanal erstellen! */
        creatorId: "1075199439704170516"
    },

    /** "🎮 Kanal erstellt von: @owner", posted in every new channel. */
    createdNotice: "Kanal erstellt von",

    buttons: {
        rename: "rename_button",
        limit: "limit_button",
        private: "private_button",
        public: "public_button",
        /** "Sperren", bans someone from the channel. */
        ban: "block_button",
        /** "Freigeben", answers with a list of the people banned from the channel. */
        unban: "unblock_button",
        logs: "logs_button",
        /** "Sperren" next to someone in the voice logs reply: "log_ban_<userId>_<row>". Bans them right away, even after they left. */
        logBan: /^log_ban_(\d+)_/,
        activision: "activision_button",
        /** Only present in the bot's Activision IDs reply. */
        editGamertag: "editgamertag_button"
    },

    modals: {
        rename: { id: "rename_modal", name: "channel_name", status: "channel_status" },
        limit: { id: "limit_modal", limit: "channel_limit" }
    },

    logs: {
        header: "VOICE CHANNEL LOGS",
        /** "**`🟢` name 🔥103**\n-# `14:09:50` `userId`", 🟢 for a join and 🔴 for a leave. */
        entry: /\*\*`(🟢|🔴)` (.+?)\*\*\n-# `([\d:]+)` `(\d+)`/g,
        joined: "🟢",
        /** " 🔥103" at the end of a name: the user's level on the server. */
        level: / 🔥(\d+)$/
    },

    /**
     * Splits one user's code block into separate IDs ("Yami#7128746 Yami2#7128345"): at whitespace right after a
     * "#number". Names with spaces stay whole, since their spaces don't follow a number.
     */
    activisionBlockSplit: /(?<=#\d+)\s+/,

    /** "**… von <@userId>** ```cs\nName#1234567```" */
    activisionEntry: /von <@!?(\d+)>\*\*\s*```(?:\w+)?\n([^`]+?)\n?```/g
};
