import { setupManifest } from '@start9labs/start-sdk'
export const manifest = setupManifest({
  id: 'prusa-connect',
  title: 'Prusa Connect Local',
  license: 'OCL v1.1 + Micro v1 + NoSaaS v1 + SWAtt v1',
  packageRepo: 'https://github.com/PizzAndy/prusa-connect-startos',
  upstreamRepo: 'https://github.com/prusa3d/prusa-connect',
  marketingUrl: 'https://github.com/prusa3d/prusa-connect',
  donationUrl: null,
  description: {
    short: {
      es_ES: 'Gestiona impresoras Prusa en tu red local.',
      fr_FR: 'Gérez vos imprimantes Prusa sur votre réseau local.',
      de_DE: 'Prusa-Drucker im lokalen Netzwerk verwalten.',
      pl_PL: 'Zarządzaj drukarkami Prusa w sieci lokalnej.',
      en_US:
        'Manage local Prusa printers. Built on Prusa Connect by Prusa Research a.s.',
    },
    long: {
      es_ES:
        'Paquete comunitario gratuito y no comercial basado en Prusa Connect de Prusa Research a.s. Gestiona impresoras y archivos en tu red local. Hay restricciones de uso comercial y alojamiento.',
      fr_FR:
        'Paquet communautaire gratuit et non commercial basé sur Prusa Connect de Prusa Research a.s. Gérez vos imprimantes et fichiers sur votre réseau local. Des restrictions s’appliquent à l’usage commercial et à l’hébergement.',
      de_DE:
        'Kostenloses, nicht kommerzielles Community-Paket auf Basis von Prusa Connect von Prusa Research a.s. Verwalte Drucker und Dateien im LAN. Für kommerzielle Nutzung und Hosting gelten Einschränkungen.',
      pl_PL:
        'Bezpłatny, niekomercyjny pakiet społeczności oparty na Prusa Connect firmy Prusa Research a.s. Zarządzaj drukarkami i plikami w sieci lokalnej. Obowiązują ograniczenia dotyczące użycia komercyjnego i hostingu.',
      en_US:
        'Free, noncommercial community package built on Prusa Connect by Prusa Research a.s. Manage printers and print files on your LAN. Commercial use and hosting restrictions apply.',
    },
  },
  volumes: ['main'],
  images: {
    connect: {
      source: {
        dockerTag:
          'ghcr.io/prusa3d/prusa-connect:0.1.0-beta.4@sha256:aa5304de0ead76ab868da2639a42b877f7080cc9e70274ed98e26df9fef079f0',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
