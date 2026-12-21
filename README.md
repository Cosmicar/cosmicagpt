# Cósmica | Web pública

Este repositorio contiene exclusivamente la web institucional y comercial de Cósmica.

## Arquitectura canónica

| Dominio | Función | Repositorio | Rama de producción |
| --- | --- | --- | --- |
| `www.cosmica.ar` (canónico; `cosmica.ar` redirige) | Servicios, asistencia remota, marketing y cobertura nacional | `Cosmicar/cosmicagpt` | `main` |
| `app.cosmica.ar` | Cósmica.app para talleres y comercios | `Cosmicar/cosmica-app` | `main` |

## Reglas de separación

1. Este repositorio no sirve, compila ni conserva una copia local de Cósmica.app.
2. Las rutas históricas `/app`, `/staff`, `/login`, `/panel` y `/estado`, incluidas sus variantes `.html`, redirigen al dominio oficial `app.cosmica.ar`.
3. La única rama autorizada como fuente de producción para la web es `main`.
4. Las ramas experimentales no representan producción y no deben conectarse a dominios.
5. El legado eliminado permanece recuperable en el historial de Git, pero no forma parte del árbol vigente.

## Contenido vigente

- Home de servicios técnicos.
- Flujo de asistencia remota. AnyDesk como herramienta principal y RustDesk como alternativa coordinada. El historial de la prueba de Remotto se conserva en `ASISTENCIA_REMOTTO.md`.
- Servicios por intervención **Mercurio**, **Venus** y **Planeta X** en `/planes`.
- Cósmica.app mantiene Free accesible sin cotización; PRO se presenta comercialmente como **CONSULTAR PRECIO PRO**, con propuesta según negocio y adaptaciones especiales cotizadas aparte. El precio operativo y las suscripciones existentes del SaaS no se modifican desde esta web. Cósmica+ queda retirada; `/plus` redirige a Cósmica.app.
- Cósmica Web: diseño de sitios informativos para comercios y profesionales en `/web`, con demos ficticias no indexables. Las rutas públicas de Cósmica BOX se retiran y redirigen a `/web`.
- Contacto por WhatsApp.
- Directorio nacional y páginas provinciales.
- SEO, sitemap y datos estructurados: las direcciones absolutas públicas, canonical y sitemap usan `https://www.cosmica.ar/`. Las redirecciones históricas de la aplicación permanecen en `vercel.json`.

## Validación

GitHub Actions y Vercel ejecutan el mismo comando:

```bash
npm run build
```

No requiere paquetes externos. Valida separación, contactos, marketing y marca, y genera `dist` con las páginas y activos públicos permitidos. Comprueba referencias locales y sitemap. La documentación, los scripts, las plantillas y las dependencias no se publican. Los originales de marca permanecen sin cambios.

## Contactos oficiales

- Correo: `hola@cosmica.ar`
- Facebook: `@somoscosmica`
- Instagram: `@somoscosmica.ar`
- X: `@somoscosmica`
- Threads: `@somoscosmica.ar`

## Fuente de verdad

Toda decisión nueva debe partir de `main` en `Cosmicar/cosmicagpt` para la web y de `main` en `Cosmicar/cosmica-app` para el sistema. Ningún archivo, snapshot o rama histórica reemplaza esa regla.
