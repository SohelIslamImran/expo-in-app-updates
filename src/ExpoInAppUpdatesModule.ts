import { NativeModule, requireNativeModule } from "expo";

import type {
  ExpoInAppUpdatesEvents,
  UpdateInfo,
} from "./ExpoInAppUpdates.types";

declare class ExpoInAppUpdatesModule extends NativeModule<ExpoInAppUpdatesEvents> {
  checkForUpdate(): Promise<UpdateInfo>;
  /** Arguments are only read on Android. */
  startUpdate(
    updateType?: number | null,
    autoComplete?: boolean | null
  ): Promise<boolean>;
  /** Android only. */
  completeUpdate(): Promise<boolean>;
}

export default requireNativeModule<ExpoInAppUpdatesModule>("ExpoInAppUpdates");
