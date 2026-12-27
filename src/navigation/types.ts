import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';

import type {
  BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

export type TabParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  AppTabs: NavigatorScreenParams<TabParamList> | undefined;

  SessionDetails: {
    sessionId: number;
  };

  BookSession: {
    sessionId: number;
  };
};

export type SessionsProps = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Sessions'>,
  NativeStackScreenProps<RootStackParamList, 'AppTabs'>
>;