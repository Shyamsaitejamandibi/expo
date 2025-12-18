import { Text, View } from "react-native";

import { registerRootComponent } from "expo";
import {
  registerWidgetConfigurationScreen,
  registerWidgetTaskHandler,
} from "react-native-android-widget";

import { widgetTaskHandler } from "./widget/widget-task-handler";
import { WidgetConfigurationScreen } from "./widget/WidgetConfigurationScreen";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-white">
        Edit app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(Index);
registerWidgetTaskHandler(widgetTaskHandler);
registerWidgetConfigurationScreen(WidgetConfigurationScreen);
