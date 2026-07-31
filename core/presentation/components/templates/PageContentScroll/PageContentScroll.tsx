import { ReactNode, Ref } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ScrollViewProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { makeStyle } from '@/core/presentation/style/makeStyle';

interface ScrollPageProps extends ScrollViewProps {
  children: ReactNode;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<ScrollView>;
}

export const PageContentScroll = ({
  children,
  padded = false,
  style,
  ref,
  ...rest
}: ScrollPageProps) => {
  const styles = useStyles();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <ScrollView
        {...rest}
        ref={ref}
        contentContainerStyle={[
          styles.scrollContent,
          padded && styles.padded,
          style,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

PageContentScroll.displayName = 'PageContentScroll';

const useStyles = makeStyle((theme) => ({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  padded: {
    paddingHorizontal: theme.spacing.m,
  },
}));
