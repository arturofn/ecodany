# Ecodany S.A.C. — Sitio Web Corporativo

Sitio web multipágina corporativo desarrollado con **Astro** y **Tailwind CSS v4** para **Ecodany S.A.C.**, empresa peruana especializada en Gestión Integral de Residuos sólidos y líquidos.

## Páginas incluidas

- `/` — Inicio (hero corporativo, marquee de clientes, servicios numerados, metodología en 4 etapas, acordeón de valores, destacado SUNAT, flota con fichas técnicas y preguntas frecuentes)
- `/nosotros` — Quiénes somos, valores e identidad corporativa
- `/servicios` — Catálogo de los 6 servicios
- `/servicios/[slug]` — Páginas individuales para cada servicio:
  - `/servicios/gestion-integral-de-residuos`
  - `/servicios/capacitacion-y-sensibilizacion`
  - `/servicios/recoleccion-y-transporte-residuos-solidos`
  - `/servicios/succion-y-transporte-residuos-liquidos`
  - `/servicios/destruccion-notarial-de-activos`
  - `/servicios/comercializacion-de-residuos-reaprovechables`
- `/flota` — Furgones cerrados, camiones compactadores, camiones cisterna y remolques
- `/contacto` — Formulario de cotización estructurado hacia WhatsApp, datos de contacto y mapa

## Dónde actualizar los datos

- `src/data/company.ts` — Datos de contacto, textos institucionales y valores
- `src/data/services.ts` — Los 6 servicios y su alcance
- `src/data/fleet.ts` — Unidades de la flota y especificaciones rápidas
- `src/data/clients.ts` — Logos y sectores de clientes (`public/images/clients/`)
- `src/data/faq.ts` — Preguntas frecuentes

## Comandos locales

```bash
npm install
npm run dev
npm run build
npm run preview
```

> En Windows PowerShell, si la ejecución de scripts está restringida, usa `npm.cmd` en lugar de `npm`.
