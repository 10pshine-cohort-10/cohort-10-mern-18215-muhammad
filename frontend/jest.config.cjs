module.exports = {
  testEnvironment: 'jsdom',

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest'
  },

  setupFilesAfterEnv: ['<rootDir>/src/tests/setupTests.js'],

  moduleNameMapper: {
    '\\.(css|less|scss)$': '<rootDir>/src/tests/styleMock.cjs'
  },

  testMatch: ['**/?(*.)+(test).[jt]s?(x)']
};