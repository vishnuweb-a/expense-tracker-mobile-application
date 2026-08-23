type SummaryCardProps = {
  title: string;
  amount: number;
  /** Drives the icon and the accent used for the amount. */
  variant?: "income" | "expense";
};

export default SummaryCardProps;
