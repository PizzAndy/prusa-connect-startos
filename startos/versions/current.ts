import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
export const current = VersionInfo.of({
  version: '0.1.0-beta.4:2',
  releaseNotes: {
    en_US:
      'Update StartOS SDK, localize the interface and limit printer traffic to TCP.',
    es_ES:
      'Actualiza el SDK de StartOS, traduce la interfaz y limita la conexión de impresoras a TCP.',
    de_DE:
      'StartOS-SDK aktualisiert, Oberfläche übersetzt und Druckerverkehr auf TCP beschränkt.',
    fr_FR:
      'Mise à jour du SDK StartOS, traduction de l’interface et connexion des imprimantes limitée à TCP.',
    pl_PL:
      'Aktualizacja SDK StartOS, tłumaczenie interfejsu i ograniczenie połączeń drukarek do TCP.',
  },
  migrations: { up: async () => {}, down: IMPOSSIBLE },
})
