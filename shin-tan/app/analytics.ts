// Only the public Pages layout installs a reporter. These controls are also used
// in the local editor, where interactions must never be sent to analytics.
type Reporter = (event: string, properties?: Record<string, string>) => void;
let reporter: Reporter | undefined;

export function installReporter(report: Reporter) {
  reporter = report;
  return () => {
    if (reporter === report) reporter = undefined;
  };
}

export const track: Reporter = (event, properties) => reporter?.(event, properties);
