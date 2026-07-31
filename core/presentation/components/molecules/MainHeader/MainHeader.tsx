import { Image } from "expo-image";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { Image as ReactNativeImage, View } from "react-native";
import SWAPI_IMG from "@/assets/images/sw_header.png";

export const MainHeader = () => {
  const { width, height } = ReactNativeImage.resolveAssetSource(SWAPI_IMG);
  const styles = useStyles({ aspectRatio: width / height });

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={SWAPI_IMG} contentFit="contain" />
    </View>
  );
};

const useStyles = makeStyle(
  (theme, { aspectRatio }: { aspectRatio: number }) => ({
    container: {
      width: "100%",
      backgroundColor: theme.colors.primary,
    },
    image: {
      width: "100%",
      aspectRatio,
    },
  }),
);
