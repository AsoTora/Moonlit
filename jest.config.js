module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['<rootDir>/setupJest.ts'],
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/tests/', '\\.e2e\\.ts$'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|@reduxjs/toolkit|immer|react-native-adapty|react-native-gesture-handler|react-native-reanimated|react-native-worklets)/)',
  ],
};
