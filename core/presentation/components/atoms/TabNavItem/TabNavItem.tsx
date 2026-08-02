import React from "react";
import { View } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import Ionicons from "@react-native-vector-icons/ionicons";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

interface TabNavItemProps {
  size: number;
  focused: boolean;
  color: string;
  iconName: IoniconName;
}

export const TabNavItem = ({
  size,
  iconName,
  color,
  focused,
}: TabNavItemProps) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <Ionicons
        name={iconName}
        size={size}
        color={color}
        style={!focused ? styles.dimmed : undefined}
      />
    </View>
  );
};

const useStyles = makeStyle(() => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  dimmed: {
    opacity: 0.85,
  },
}));
