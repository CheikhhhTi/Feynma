const { withAndroidManifest, withProjectBuildGradle } = require('@expo/config-plugins');

function withManifestFix(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults.manifest;
    if (!manifest.$['xmlns:tools']) {
      manifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';
    }
    const application = manifest.application[0];
    if (application) {
      application.$['tools:replace'] = 'android:appComponentFactory';
      application.$['android:appComponentFactory'] = 'androidx.core.app.CoreComponentFactory';
    }
    return config;
  });
}

function withExcludeSupportLib(config) {
  return withProjectBuildGradle(config, (config) => {
    if (config.modResults.contents.includes("exclude group: 'com.android.support'")) {
      return config;
    }
    config.modResults.contents += `
// Exclude legacy support library to prevent duplicate class conflicts with AndroidX (Jetifier handles bytecode rewriting)
subprojects {
    configurations.all {
        exclude group: 'com.android.support'
    }
}
`;
    return config;
  });
}

module.exports = function withAndroidFixes(config) {
  config = withManifestFix(config);
  config = withExcludeSupportLib(config);
  return config;
};
