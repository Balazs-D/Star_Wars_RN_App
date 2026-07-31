import { SafeAreaView } from 'react-native-safe-area-context';
import { makeStyle } from '@/core/presentation/style/makeStyle';

interface PageProps {
  children: React.ReactNode;
  backgroundColor?: string;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const BasePage = ({
  children,
  backgroundColor,
  edges = [],
}: PageProps) => {
  const styles = useStyles();

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.page, backgroundColor && { backgroundColor }]}
    >
      {children}
    </SafeAreaView>
  );
};

const useStyles = makeStyle((theme) => ({
  page: {
    flex: 1,
    backgroundColor: theme.colors.tertiary,
  },
}));
