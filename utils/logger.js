import RNLogs from 'react-native-logs';

const config = {
  severity: 'debug',
  transportOptions: {
    colors: {
      info: 'blueBright',
      warn: 'yellowBright',
      error: 'redBright',
      debug: 'greenBright',
    },
  },
};

const log = RNLogs.createLogger(config);

export default log;