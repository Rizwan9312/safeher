export type AuthStackParamList = {
  PhoneInput: undefined;
  OTPVerification: { phone: string };
  Onboarding: undefined;
  EmergencyContactSetup: undefined;
};

export type AppTabParamList = {
  Home: undefined;
  Map: undefined;
  Journey: undefined;
  Community: undefined;
  Profile: undefined;
};

export type DrawerParamList = {
  MainTabs: undefined; // Contains BottomTabNavigator
  SupportHub: undefined;
  EvidenceVault: undefined;
  IncidentReport: undefined;
  FakeCall: undefined;
  SafeRoute: undefined;
  TrustedCircle: undefined;
  Settings: undefined;
  PremiumUpgrade: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
  SOSActive: undefined;
};
