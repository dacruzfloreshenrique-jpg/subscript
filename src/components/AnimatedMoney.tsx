import { useAnimatedNumber } from "../hooks/useAnimatedNumber";
import { formatMoney } from "../lib/format";

interface AnimatedMoneyProps {
  /** Amount in cents. */
  cents: number;
  format?: (cents: number) => string;
  className?: string;
}

/** Money figure that eases to its new value whenever it changes. */
export default function AnimatedMoney({
  cents,
  format = formatMoney,
  className = "",
}: AnimatedMoneyProps) {
  const animated = useAnimatedNumber(cents);
  return <span className={`tabular ${className}`}>{format(animated)}</span>;
}
