import { createContext, ReactNode, useContext, useState , useEffect} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
export type Transaction = {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};

const initialTransactions: Transaction[] = [
  {
    id: "1",
    title: "Lunch",
    category: "Food",
    amount: 250,
    type: "expense",
  },
  {
    id: "2",
    title: "Uber",
    category: "Travel",
    amount: 120,
    type: "expense",
  },
  {
    id: "3",
    title: "Salary",
    category: "Income",
    amount: 20000,
    type: "income",
  },
];

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  isLoading: boolean;
};
const TRANSACTIONS_STORAGE_KEY = "@expense_tracker_transactions";

// Reading from AsyncStorage is usually near-instant, so without a floor the
// loader would flash for a few frames and read as a glitch.
const MINIMUM_LOADING_MS = 600;
const TransactionContext =
  createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [isLoading, setIsLoading] = useState(true);

  // Load the saved transactions once, when the app starts.
  useEffect(() => {
    const loadTransactions = async () => {
      const startedAt = Date.now();

      try {
        const stored = await AsyncStorage.getItem(
          TRANSACTIONS_STORAGE_KEY
        );

        if (stored !== null) {
          setTransactions(JSON.parse(stored) as Transaction[]);
        }
      } catch (error) {
        console.error("Failed to load transactions:", error);
      } finally {
        const elapsed = Date.now() - startedAt;
        const remaining = MINIMUM_LOADING_MS - elapsed;

        if (remaining > 0) {
          await new Promise((resolve) =>
            setTimeout(resolve, remaining)
          );
        }

        setIsLoading(false);
      }
    };

    loadTransactions();
  }, []);

  // Save on every change, but not before the first load has finished,
  // otherwise the seed data would overwrite what is already stored.
  useEffect(() => {
    if (isLoading) {
      return;
    }

    const saveTransactions = async () => {
      try {
        await AsyncStorage.setItem(
          TRANSACTIONS_STORAGE_KEY,
          JSON.stringify(transactions)
        );
      } catch (error) {
        console.error("Failed to save transactions:", error);
      }
    };

    saveTransactions();
  }, [transactions, isLoading]);

  const addTransaction = (transaction: Transaction) => {
    setTransactions((currentTransactions) => [
      ...currentTransactions,
      transaction,
    ]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions((currentTransactions) =>
      currentTransactions.filter(
        (transaction) => transaction.id !== id
      )
    );
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        isLoading,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      "useTransactions must be used inside TransactionProvider"
    );
  }

  return context;
};
