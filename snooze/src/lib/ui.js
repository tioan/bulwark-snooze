// The dialog that asks when a message should come back. It runs in the
// plugin's own frame, drawn with the app's UI kit; the host adds the title and
// the footer. It hands the time back through onResult({ at }) or onResult(null).
import { createElement as h, useState } from 'react';
import { Alert, DialogButtons, Field, Input, Button, Row, Stack, Text } from '@plugin-host/ui';
import { formatWhen, fromInputs, quickChoices, toInputs } from './time.js';

/** The dialog component, for the 'plugin-dialog' slot. */
export function makeDialog(api) {
  const t = (key, vars) => api.i18n.t(key, vars);

  return function SnoozeDialog({
    onResult, count = 1, current = null, zone = 'UTC', morningHour = 8, eveningHour = 18, now = Date.now(), change = false,
  }) {
    const locale = api.i18n.dateLocale ?? api.i18n.locale;
    const choices = quickChoices(now, zone, { morningHour, eveningHour });
    const start = current && current > now ? current : choices.find((c) => c.id === 'tomorrow').at;
    const initial = toInputs(start, zone);
    const [date, setDate] = useState(initial.date);
    const [time, setTime] = useState(initial.time);
    const at = fromInputs(date, time, zone);
    const valid = at !== null && at > now;

    const pick = (result) => onResult(result);

    return h(Stack, null,
      h(Text, null, t(count === 1 ? 'dialog.intro.one' : 'dialog.intro.many', { count })),
      h(Stack, null,
        choices.map((c) => h(Button, {
          key: c.id,
          variant: 'secondary',
          onClick: () => pick({ at: c.at }),
        }, `${t(`dialog.quick.${c.id}`)} · ${formatWhen(c.at, zone, locale)}`))),
      h(Text, null, t('dialog.custom')),
      h(Row, null,
        h(Field, { label: t('dialog.date') },
          h(Input, { type: 'date', value: date, onChange: (e) => setDate(e.target.value) })),
        h(Field, { label: t('dialog.time') },
          h(Input, { type: 'time', value: time, onChange: (e) => setTime(e.target.value) }))),
      valid
        ? h(Text, { tone: 'muted' }, t('dialog.preview', { when: formatWhen(at, zone, locale, { long: true }) }))
        : h(Alert, { tone: 'warning' }, t('dialog.past')),
      h(DialogButtons, {
        buttons: [
          { id: 'cancel', label: t('dialog.cancel'), variant: 'secondary' },
          { id: 'ok', label: t(change ? 'dialog.confirmChange' : 'dialog.confirm'), disabled: !valid },
        ],
        onClick: (id) => pick(id === 'ok' && valid ? { at } : null),
      }));
  };
}
