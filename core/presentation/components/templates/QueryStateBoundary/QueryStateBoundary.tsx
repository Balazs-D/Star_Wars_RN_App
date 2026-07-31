import { ReactNode } from "react";
import { ErrorView } from "@/core/presentation/components/atoms/ErrorView/ErrorView";
import { LoadingView } from "@/core/presentation/components/atoms/LoadingView/LoadingView";

type QueryStateBoundaryProps<TData> = {
  data: TData | null | undefined;
  isLoading: boolean;
  isError: boolean;
  children: ReactNode | ((data: NonNullable<TData>) => ReactNode);
  isEmpty?: (data: TData | null | undefined) => boolean;
  loadingFallback?: ReactNode;
  errorFallback?: ReactNode;
  emptyFallback?: ReactNode;
  loadingAccessibilityLabel?: string;
  errorAccessibilityLabel?: string;
  errorMessage?: string;
  errorButtonLabel?: string;
};

export const QueryStateBoundary = <TData,>({
  data,
  isLoading,
  isError,
  children,
  isEmpty,
  loadingFallback,
  errorFallback,
  emptyFallback = null,
  loadingAccessibilityLabel,
  errorAccessibilityLabel,
  errorMessage,
  errorButtonLabel,
}: QueryStateBoundaryProps<TData>) => {
  if (isLoading) {
    return (
      loadingFallback ?? (
        <LoadingView accessibilityLabel={loadingAccessibilityLabel} />
      )
    );
  }

  if (isError) {
    return (
      errorFallback ?? (
        <ErrorView
          accessibilityLabel={errorAccessibilityLabel}
          message={errorMessage}
          buttonLabel={errorButtonLabel}
        />
      )
    );
  }

  const resolvedIsEmpty = isEmpty
    ? isEmpty(data)
    : Array.isArray(data)
      ? data.length === 0
      : false;

  if (resolvedIsEmpty) {
    return <>{emptyFallback}</>;
  }

  if (typeof children === "function") {
    if (data == null) {
      return null;
    }

    return <>{children(data as NonNullable<TData>)}</>;
  }

  return <>{children}</>;
};
