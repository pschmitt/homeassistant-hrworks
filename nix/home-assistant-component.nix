{
  lib,
  buildHomeAssistantComponent,
  browser-daemon-client,
}:
let
  manifest = lib.importJSON ../custom_components/hrworks/manifest.json;
in
buildHomeAssistantComponent {
  owner = "pschmitt";
  domain = "hrworks";
  inherit (manifest) version;

  src = lib.fileset.toSource {
    root = ../.;
    fileset = ../custom_components;
  };

  dependencies = [
    browser-daemon-client
  ];
  ignoreVersionRequirement = [ "browser-daemon-client" ];

  meta = {
    description = "Home Assistant custom component: HR WORKS";
    homepage = "https://github.com/pschmitt/homeassistant-hrworks";
    changelog = "https://github.com/pschmitt/homeassistant-hrworks/releases";
    license = lib.licenses.mit;
    platforms = lib.platforms.linux;
  };
}
