// src/shared/utils/formatters/date.ts
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import localizedFormat from "dayjs/plugin/localizedFormat";

dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);

export const formatDate = (date: Date | string): string => {
  return dayjs(date).format("MMM D, YYYY");
};

export const formatDateTime = (date: Date | string): string => {
  return dayjs(date).format("MMM D, YYYY h:mm A");
};

export const formatRelativeTime = (date: Date | string): string => {
  return dayjs(date).fromNow();
};

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  } else {
    return `${remainingSeconds}s`;
  }
};

export const isToday = (date: Date | string): boolean => {
  return dayjs(date).isSame(dayjs(), "day");
};

export const isYesterday = (date: Date | string): boolean => {
  return dayjs(date).isSame(dayjs().subtract(1, "day"), "day");
};
