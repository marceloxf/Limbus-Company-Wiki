import { Platform } from 'react-native';

const LIMBUS_STEAM_APP_ID = '1973530';
const STEAM_PLAYERS_URL =
  'https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=' +
  LIMBUS_STEAM_APP_ID;

// isto depois maybe remove-se se nao for preciso browser
// é so para eu experimentar eu nao quero ir ao telemovel para ver isto 🫩
const WEB_PROXY_URL = 'https://proxy.cors.dev/' + STEAM_PLAYERS_URL;
const url = Platform.OS === 'web' ? WEB_PROXY_URL : STEAM_PLAYERS_URL;

export async function fetchSteamPlayerCount(): Promise<number | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as {
      response?: { player_count?: number };
    };
    return typeof data.response?.player_count === 'number'
      ? data.response.player_count
      : null;
  } catch {
    return null;
  }
}

// manutenção de limbus, tive a ver e normalmente é sempre 
// quinta-feira a 1 da manhã (tempo de portugal)

export function getNextMaintenanceDate(now: Date = new Date()): Date {
  const target = new Date(now);
  const currentDay = now.getUTCDay(); // 0 = domingo, 1 = segunda
  let daysUntilThu = (4 - currentDay + 7) % 7;

  target.setUTCHours(1, 0, 0, 0);
  if (daysUntilThu === 0 && now.getTime() >= target.getTime()) {
    daysUntilThu = 7;
  }
  target.setUTCDate(now.getUTCDate() + daysUntilThu);
  return target;
}

export function formatCountdown(targetDate: Date, now: Date = new Date()): string {
  const diffMs = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  const clock = pad(hours) + ':' + pad(minutes) + ':' + pad(seconds);
  return days > 0 ? days + 'd ' + clock : clock;
}
