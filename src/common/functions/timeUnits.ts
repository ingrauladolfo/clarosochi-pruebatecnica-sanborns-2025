export const getTimeUnits = (
  timerDays: string,
  timerHours: string,
  timerMinutes: string,
  timerSeconds: string
) => [
  { label: "días", value: timerDays },
  { label: "horas", value: timerHours },
  { label: "minutos", value: timerMinutes },
  { label: "segundos", value: timerSeconds },
];
