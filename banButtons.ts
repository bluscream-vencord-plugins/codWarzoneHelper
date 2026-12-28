/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as DataStore from "@api/DataStore";
import { Logger } from "@utils/Logger";

import type { ClickTarget } from "../tempVoiceChannels";
import { walkComponents } from "../tempVoiceChannels/components";
import { PATTERNS } from "./patterns";

const logger = new Logger("CodWarzoneHelper");

/** Someone's ban button in one of the bot's voice logs replies. It only works in the channel that reply was sent in. */
interface BanButton {
    messageId: string;
    flags?: number;
    customId: string;
}

/** Ban buttons by channel, then user. Mirrors the database, so they survive a restart or crash. */
const channels = new Map<string, Record<string, BanButton>>();

const save = () => DataStore.set(PATTERNS.banButtonsKey, channels).catch(err => logger.error("Couldn't save the ban buttons", err));

export async function loadBanButtons() {
    try {
        const stored = await DataStore.get<typeof channels>(PATTERNS.banButtonsKey);
        for (const [channelId, buttons] of stored ?? []) channels.set(channelId, { ...buttons, ...channels.get(channelId) });
    } catch (err) {
        logger.error("Couldn't load the ban buttons", err);
    }
}

/** Remembers every ban button in a voice logs reply. Older ones stay for people who no longer show in the logs. */
export function rememberBanButtons(reply: ClickTarget) {
    const buttons: Record<string, BanButton> = {};
    for (const c of walkComponents(reply.components)) {
        const customId = c.customId ?? c.custom_id ?? "";
        const userId = customId.match(PATTERNS.buttons.logBan)?.[1];
        if (userId) buttons[userId] = { messageId: reply.id, flags: reply.flags, customId };
    }
    if (!Object.keys(buttons).length) return;
    const known = channels.get(reply.channel_id);
    // Set again at the end, so the channels dropped first are the ones not used for longest.
    channels.delete(reply.channel_id);
    channels.set(reply.channel_id, { ...known, ...buttons });
    for (const channelId of [...channels.keys()].slice(0, -PATTERNS.maxBanButtonChannels)) channels.delete(channelId);
    save();
}

/** Someone's remembered ban button in this channel, ready to click. */
export function banButton(channelId: string, userId: string) {
    const button = channels.get(channelId)?.[userId];
    if (!button) return null;
    const { messageId, flags, customId } = button;
    const target: ClickTarget = { id: messageId, channel_id: channelId, flags, components: [{ type: PATTERNS.buttonType, customId }] };
    return { target, customId };
}

export function forgetBanButton(channelId: string, userId: string) {
    delete channels.get(channelId)?.[userId];
    save();
}
