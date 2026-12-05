export default {
  locales: ['ru'],
  extract: {
    input: 'src/**/*.{js,jsx,mjs,ts,tsx}',
    output: 'src/locales/{{language}}/{{namespace}}.json',
  },
};
